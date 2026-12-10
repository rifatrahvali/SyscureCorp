import { useEffect, useMemo, useRef, useState } from 'react';
import { companyReference, companyReferenceRevision } from '../core/company-reference';
import { createInitialSimulation } from '../core/company-contract';
import { OfficeScene } from '../scene/OfficeScene';
import { buildOfficeSearchIndex, searchOfficeItems, type OfficeSearchItem } from '../scene/office-search';
import type { OfficePickEntry } from '../scene/office-geometry';
import sceneData from '../scene/generated/office-scene.json';
import { createGuideProgress, type GuidePhase, type GuideProgress } from '../guide/guide-contract';
import { guideCatalog } from '../guide/guide-catalog';
import { connectSliceDevice, evaluateNetworkSliceAttempt, placeSliceDevice, readSliceState, SLICE_SWITCH_LABEL, type SliceAttemptAction } from '../modules/network/network-slice';
import {
  addCoreUplink,
  addRoomSwitches,
  assignVlans,
  connectEndpointsToRoomSwitches,
  evaluateNetworkGuideAttempt,
  expectedAddressingForVlan,
  expectedVlanForDesk,
  placeAccessPoints,
  placeAllEndpoints,
  placeEndpointOnDesk,
  placePhoneOnDesk,
  readGuideStudio,
  type NetworkGuideAction,
} from '../modules/network/network-guide';
import { evaluateTopology, buildStudioState } from '../modules/network/topology';
import { findPacketPath } from '../modules/network/network-contract';
import { evaluateOrientationAttempt, type OrientationAttemptAction } from '../guide/orientation-evidence';
import { loadPreviousSave, loadSave, storeSave } from '../storage/indexeddb-save';
import { convertLegacyStudio, readLegacyLocalSave, LEGACY_STORAGE_KEY, type LegacySummary } from '../storage/legacy-migration';
import { parseImportedSaveText, serializeSaveRecord, SAVE_EXPORT_FILENAME } from '../storage/save-transfer';
import { createSaveRecord, type SaveContext, type SaveRecord } from '../storage/save-contract';
import { GuidePanel, type GuideAttemptOutcome } from './GuidePanel';

type SceneStatus = 'loading' | 'ready' | 'error' | 'closed';

const statusText: Record<SceneStatus, string> = {
  loading: 'Sahne yükleniyor…',
  ready: 'Sahne hazır',
  error: 'Sahne yüklenemedi',
  closed: 'Sahne kapalı',
};

const phaseLabel: Record<GuidePhase, string> = { learn: 'Öğren', apply: 'Uygula' };

const SAVE_CONTEXT: SaveContext = {
  reference: companyReference,
  referenceRevision: companyReferenceRevision,
  catalog: guideCatalog,
};

type SaveStatus = 'loading' | 'none' | 'idle' | 'saving' | 'saved' | 'error' | 'conflict';

const saveStatusText: Partial<Record<SaveStatus, string>> = {
  saving: 'Kaydediliyor…',
  saved: 'Kayıt güncel',
  error: 'Kaydedilemedi',
  conflict: 'Kayıt çakışması',
};
interface BackupControlsProps {
  idPrefix: string;
  canExport: boolean;
  hasPreviousBackup: boolean;
  message: { kind: 'success' | 'error'; text: string } | null;
  onExport: () => void;
  onImportFile: (file: File) => void;
  onRestore: () => void;
}

function BackupControls({ idPrefix, canExport, hasPreviousBackup, message, onExport, onImportFile, onRestore }: BackupControlsProps) {
  return (
    <div className="backup-controls">
      <h3>Kayıt yedeği</h3>
      <p className="backup-note">
        Kayıt bu tarayıcı ve bu adresle sınırlıdır; tarayıcı verisi silinirse kaybolur. Başka cihaza veya profile taşıma JSON yedekle yapılır.
      </p>
      <div className="backup-actions">
        <button type="button" disabled={!canExport} onClick={onExport}>JSON yedek indir</button>
        <label htmlFor={`${idPrefix}-import`}>JSON yedek yükle</label>
        <input
          id={`${idPrefix}-import`}
          type="file"
          accept="application/json,.json"
          className="hidden-input"
          onChange={event => {
            const file = event.target.files?.[0];
            event.target.value = '';
            if (file) onImportFile(file);
          }}
        />
        {hasPreviousBackup && (
          <button type="button" onClick={onRestore}>Son yedeği geri yükle</button>
        )}
      </div>
      {message?.kind === 'error' && <p className="backup-message-error" role="alert">{message.text}</p>}
      {message?.kind === 'success' && <output className="backup-message-success">{message.text}</output>}
    </div>
  );
}

const officeSearchIndex = buildOfficeSearchIndex(sceneData);
const roomNameById = new Map(
  officeSearchIndex.filter(item => item.entry.kind === 'room').map(item => [item.entry.id, item.entry.name]),
);

export function App() {
  const [entered, setEntered] = useState(false);
  const [guideProgress, setGuideProgress] = useState<GuideProgress | null>(null);
  const [simulationState, setSimulationState] = useState(() => createInitialSimulation(companyReferenceRevision));
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('loading');
  const [saveMessage, setSaveMessage] = useState('');
  const [transferMessage, setTransferMessage] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);
  const [legacyOffer, setLegacyOffer] = useState<{ studio: Record<string, unknown>; summary: LegacySummary } | null>(null);
  const [hasPreviousBackup, setHasPreviousBackup] = useState(false);
  const [corruptRecord, setCorruptRecord] = useState(false);
  const lastSequenceRef = useRef(0);
  const hydratedRef = useRef(false);
  const skipNextSaveRef = useRef(false);
  const corruptRecordRef = useRef(false);
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve());
  const [selection, setSelection] = useState<OfficePickEntry | null>(null);
  const [cardOpen, setCardOpen] = useState(false);
  const [sceneOpen, setSceneOpen] = useState(true);
  const [sceneStatus, setSceneStatus] = useState<SceneStatus>('loading');
  const [sceneError, setSceneError] = useState<string | null>(null);
  const [sceneKey, setSceneKey] = useState(0);
  const [query, setQuery] = useState('');
  const [focusRequest, setFocusRequest] = useState<{ entryId: string; nonce: number } | null>(null);
  const [attempt, setAttempt] = useState<(GuideAttemptOutcome & { action: OrientationAttemptAction | SliceAttemptAction | NetworkGuideAction }) | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const sceneWrapRef = useRef<HTMLElement>(null);
  const guidePanelRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const searchResults = useMemo(() => searchOfficeItems(officeSearchIndex, query), [query]);
  const activeStep = guideProgress
    ? guideCatalog.steps.find(step => step.id === guideProgress.activeStepId) ?? guideCatalog.steps[0]
    : null;
  const activeStepPosition = activeStep
    ? `Adım ${guideCatalog.steps.findIndex(step => step.id === activeStep.id) + 1} / ${guideCatalog.steps.length}`
    : '';
  const sliceState = useMemo(() => readSliceState(simulationState), [simulationState]);
  const guideStudio = useMemo(() => readGuideStudio(simulationState), [simulationState]);
  const guideTopology = useMemo(
    () => evaluateTopology(buildStudioState(guideStudio.nodes, guideStudio.links), sceneData),
    [guideStudio],
  );
  const stepCompleted = Boolean(activeStep && guideProgress?.completedStepIds.includes(activeStep.id));
  const highlightSearchTool = guideProgress?.phase === 'apply' && !stepCompleted;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const loaded = await loadSave(SAVE_CONTEXT);
      if (cancelled) return;
      if (loaded.status === 'ok') {
        skipNextSaveRef.current = true;
        lastSequenceRef.current = loaded.sequence;
        setSimulationState(loaded.record.company);
        setGuideProgress(loaded.record.guide);
        setSaveStatus('idle');
      } else if (loaded.status === 'none') {
        setSaveStatus('none');
        try {
          const legacy = readLegacyLocalSave(window.localStorage);
          if (legacy) setLegacyOffer(legacy);
        } catch {
          // Eski kayıt okunamazsa göç önerilmez; mevcut kayıt akışı sürer.
        }
      } else {
        if (loaded.status === 'invalid') {
          // Bozuk kayıt otomatik yazmayla ezilmez; onarım ayrı açık eylem ister (APP-06.1.3).
          corruptRecordRef.current = true;
          setCorruptRecord(true);
          if (typeof loaded.sequence === 'number') lastSequenceRef.current = loaded.sequence;
        }
        setSaveStatus('error');
        setSaveMessage(loaded.status === 'invalid' ? `Kayıtlı ilerleme okunamadı: ${loaded.message}` : loaded.message);
      }
      // Önce hidratasyonu aç: kayıt yükleme render'ı ilk kaydetme atlamasını tüketebilsin.
      hydratedRef.current = true;
      const previous = await loadPreviousSave(SAVE_CONTEXT);
      if (!cancelled && previous.status === 'ok') setHasPreviousBackup(true);
    })();
    return () => { cancelled = true; };
  }, []);

  // Yazmalar tek kuyrukta sıraya girer; tamamlanan yazmanın sırası iptal edilmiş
  // effect'lerde kaybolmaz, tek sekmede yanlış çakışma üretilmez (APP-06.1.3).
  const enqueueSave = (record: SaveRecord, force = false) => {
    const task = saveQueueRef.current.then(async () => {
      const stored = await storeSave(record, lastSequenceRef.current, force);
      if (stored.ok) lastSequenceRef.current = stored.sequence;
      return stored;
    });
    saveQueueRef.current = task.then(() => undefined, () => undefined);
    return task;
  };

  useEffect(() => {
    if (!hydratedRef.current || !guideProgress) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    if (corruptRecordRef.current) return;
    const recordResult = createSaveRecord(simulationState, guideProgress, SAVE_CONTEXT);
    (async () => {
      await Promise.resolve();
      if (!recordResult.ok) {
        setSaveStatus('error');
        setSaveMessage(recordResult.message);
        return;
      }
      setSaveStatus('saving');
      const stored = await enqueueSave(recordResult.record);
      if (stored.ok) {
        setSaveStatus('saved');
        setSaveMessage('');
      } else {
        setSaveStatus(stored.conflict ? 'conflict' : 'error');
        setSaveMessage(stored.message);
      }
    })();
  }, [guideProgress, simulationState]);

  const forceSave = async () => {
    if (!guideProgress) return;
    const recordResult = createSaveRecord(simulationState, guideProgress, SAVE_CONTEXT);
    if (!recordResult.ok) {
      setSaveStatus('error');
      setSaveMessage(recordResult.message);
      return;
    }
    setSaveStatus('saving');
    const stored = await enqueueSave(recordResult.record, true);
    if (stored.ok) {
      corruptRecordRef.current = false;
      setCorruptRecord(false);
      setSaveStatus('saved');
      setSaveMessage('');
    } else {
      setSaveStatus('error');
      setSaveMessage(stored.message);
    }
  };

  const repairCorruptRecord = () => {
    corruptRecordRef.current = false;
    setCorruptRecord(false);
    if (guideProgress) {
      void forceSave();
      return;
    }
    // Girişte ilerleme yok: taze ilerlemeyi force ile yaz (bozuk sıra varyantlarında da onarım çalışsın).
    const fresh = createGuideProgress(guideCatalog);
    skipNextSaveRef.current = true;
    setGuideProgress(fresh);
    setEntered(true);
    void (async () => {
      const recordResult = createSaveRecord(simulationState, fresh, SAVE_CONTEXT);
      if (!recordResult.ok) {
        setSaveStatus('error');
        setSaveMessage(recordResult.message);
        return;
      }
      const stored = await enqueueSave(recordResult.record, true);
      if (stored.ok) {
        setSaveStatus('saved');
        setSaveMessage('');
      } else {
        setSaveStatus('error');
        setSaveMessage(stored.message);
      }
    })();
  };

  const applyImportedRecord = async (record: SaveRecord, keepBackup: boolean): Promise<boolean> => {
    await saveQueueRef.current;
    const stored = await storeSave(record, lastSequenceRef.current, true, keepBackup);
    if (!stored.ok) {
      setTransferMessage({ kind: 'error', text: stored.message });
      return false;
    }
    const verify = await loadSave(SAVE_CONTEXT);
    if (verify.status !== 'ok' || verify.sequence !== stored.sequence) {
      setTransferMessage({ kind: 'error', text: 'Kayıt yazıldı ancak doğrulanamadı; sayfayı yenileyip kontrol edin.' });
      return false;
    }
    skipNextSaveRef.current = true;
    lastSequenceRef.current = stored.sequence;
    corruptRecordRef.current = false;
    setCorruptRecord(false);
    setSimulationState(verify.record.company);
    setGuideProgress(verify.record.guide);
    setSaveStatus('saved');
    setSaveMessage('');
    setAttempt(null);
    const previous = await loadPreviousSave(SAVE_CONTEXT);
    setHasPreviousBackup(previous.status === 'ok');
    return true;
  };

  const exportBackup = () => {
    if (!guideProgress) return;
    const recordResult = createSaveRecord(simulationState, guideProgress, SAVE_CONTEXT);
    if (!recordResult.ok) {
      setTransferMessage({ kind: 'error', text: recordResult.message });
      return;
    }
    const blob = new Blob([serializeSaveRecord(recordResult.record)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = SAVE_EXPORT_FILENAME;
    anchor.click();
    URL.revokeObjectURL(url);
    setTransferMessage({ kind: 'success', text: 'Yedek dosyası indirildi.' });
  };

  const importBackupFile = async (file: File) => {
    setTransferMessage(null);
    const text = await file.text();
    const parsed = parseImportedSaveText(text, file.size, SAVE_CONTEXT);
    if (parsed.kind === 'error') {
      setTransferMessage({ kind: 'error', text: parsed.message });
      return;
    }
    if (parsed.kind === 'legacy') {
      const converted = convertLegacyStudio(parsed.studio, SAVE_CONTEXT);
      if (!converted.ok) {
        setTransferMessage({ kind: 'error', text: converted.message });
        return;
      }
      if (await applyImportedRecord(converted.record, true)) {
        setTransferMessage({ kind: 'success', text: `Eski kayıt aktarıldı: ${converted.summary.nodeCount} cihaz, ${converted.summary.linkCount} bağlantı, ${converted.summary.vlanCount} VLAN.` });
      }
      return;
    }
    if (await applyImportedRecord(parsed.record, true)) {
      setTransferMessage({ kind: 'success', text: 'Yedek yüklendi; ilerleme güncellendi.' });
    }
  };

  const migrateLegacyOffer = async () => {
    if (!legacyOffer) return;
    const converted = convertLegacyStudio(legacyOffer.studio, SAVE_CONTEXT);
    if (!converted.ok) {
      setTransferMessage({ kind: 'error', text: converted.message });
      return;
    }
    if (!(await applyImportedRecord(converted.record, false))) return;
    // Eski kayıt yalnız yeni kayıt yazılıp geri okunarak doğrulandıktan sonra silinir.
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // Silme başarısız olsa da yeni kayıt geçerlidir; eski kayıt bir sonraki açılışta yeniden önerilebilir.
    }
    setLegacyOffer(null);
    setTransferMessage({ kind: 'success', text: `Eski kayıt aktarıldı: ${converted.summary.nodeCount} cihaz, ${converted.summary.linkCount} bağlantı, ${converted.summary.vlanCount} VLAN.` });
  };

  const restorePrevious = async () => {
    const previous = await loadPreviousSave(SAVE_CONTEXT);
    if (previous.status !== 'ok') {
      setHasPreviousBackup(false);
      setTransferMessage({ kind: 'error', text: 'Geri yüklenecek yedek bulunamadı.' });
      return;
    }
    if (await applyImportedRecord(previous.record, false)) {
      setHasPreviousBackup(false);
      setTransferMessage({ kind: 'success', text: 'Önceki kayıt geri yüklendi.' });
    }
  };

  const clearSelection = () => {
    setSelection(null);
    setCardOpen(false);
  };

  const toggleScene = () => {
    const nextOpen = !sceneOpen;
    setSceneOpen(nextOpen);
    setSceneStatus(nextOpen ? 'loading' : 'closed');
    setSceneError(null);
    clearSelection();
    setQuery('');
    setFocusRequest(null);
  };

  const retryScene = () => {
    setSceneKey(key => key + 1);
    setSceneStatus('loading');
    setSceneError(null);
    clearSelection();
    setFocusRequest(null);
  };

  const startFresh = () => {
    // Yeni başlangıç kayıtlı ilerlemeyi açıkça sıfırlar; yeni ilerleme IndexedDB'ye yazılır.
    setAttempt(null);
    setGuideProgress(createGuideProgress(guideCatalog));
    clearSelection();
    setQuery('');
    setFocusRequest(null);
    setEntered(true);
  };

  const continueLearning = () => {
    setEntered(true);
  };

  const exitToEntry = () => {
    setEntered(false);
    setSceneStatus(sceneOpen ? 'loading' : 'closed');
    clearSelection();
    setQuery('');
    setFocusRequest(null);
    mainRef.current?.focus();
  };

  const changePhase = (phase: GuidePhase) => {
    setAttempt(null);
    setGuideProgress(progress => (progress ? { ...progress, phase } : progress));
  };

  const focusSearchTool = () => {
    if (!sceneOpen) {
      setSceneOpen(true);
      setSceneStatus('loading');
    }
    requestAnimationFrame(() => searchInputRef.current?.focus());
  };

  const placeDevice = () => {
    if (selection?.kind !== 'desk') return;
    const placed = placeSliceDevice(simulationState, sceneData, selection.id);
    if (!placed.ok) {
      setAttempt({ status: 'failure', reason: placed.message, action: 'focus-search', firstActionLabel: 'Arama kutusuna odaklan' });
      return;
    }
    setSimulationState(placed.state);
    setAttempt(null);
  };

  const connectDevice = () => {
    const connected = connectSliceDevice(simulationState, sceneData);
    if (!connected.ok) {
      setAttempt({ status: 'failure', reason: connected.message, action: 'place-device', firstActionLabel: 'Önce cihazı yerleştirin' });
      return;
    }
    setSimulationState(connected.state);
    setAttempt(null);
  };

  const applyGuideAction = (result: { ok: boolean; state: typeof simulationState; message: string }, action: NetworkGuideAction, label: string) => {
    if (!result.ok) {
      setAttempt({ status: 'failure', reason: result.message, action, firstActionLabel: label });
      return;
    }
    setSimulationState(result.state);
    setAttempt(null);
  };

  const placeAllEndpointsAction = () => applyGuideAction(placeAllEndpoints(simulationState, sceneData), 'place-endpoints', 'Tüm masalara yerleştir');
  const placeSelectedEndpoint = () => {
    if (selection?.kind === 'desk') applyGuideAction(placeEndpointOnDesk(simulationState, sceneData, selection.id), 'place-endpoints', 'Seçili masaya yerleştir');
  };
  const runCabling = () => {
    const added = addRoomSwitches(simulationState, sceneData);
    const base = added.ok ? added.state : simulationState;
    applyGuideAction(connectEndpointsToRoomSwitches(base, sceneData), 'connect-cabling', 'Oda anahtarlarını ekle ve bağla');
  };
  const runPoeWifiAttempt = () => {
    const aps = placeAccessPoints(simulationState, sceneData);
    const base = aps.ok ? aps.state : simulationState;
    if (selection?.kind === 'desk') {
      applyGuideAction(placePhoneOnDesk(base, sceneData, selection.id), 'place-poe-wifi', 'AP ekle ve telefon yerleştir');
    } else {
      applyGuideAction(aps, 'place-poe-wifi', 'AP\'leri yerleştir ve bağla');
    }
  };
  const placePhoneAction = () => {
    if (selection?.kind === 'desk') applyGuideAction(placePhoneOnDesk(simulationState, sceneData, selection.id), 'place-poe-wifi', 'Telefonu yerleştir ve bağla');
  };
  const runUplink = () => applyGuideAction(addCoreUplink(simulationState, sceneData), 'build-uplink', 'Çekirdek ve uplinkleri kur');
  const assignVlanAction = () => applyGuideAction(assignVlans(simulationState, sceneData), 'assign-vlans', 'VLAN\'ları ata');

  const testResult = () => {
    if (!guideProgress || !activeStep) return;
    const result = activeStep.id === 'network-slice-1'
      ? evaluateNetworkSliceAttempt(guideCatalog, guideProgress, activeStep, simulationState, sceneData)
      : activeStep.id.startsWith('network-')
        ? evaluateNetworkGuideAttempt(guideCatalog, guideProgress, activeStep, simulationState, sceneData)
        : evaluateOrientationAttempt(
          guideCatalog,
          guideProgress,
          activeStep,
          simulationState,
          selection?.kind ?? null,
          cardOpen,
        );
    let nextProgress = result.progress;
    let advanced = false;
    if (result.ok) {
      const nextStep = guideCatalog.steps.find(step =>
        !nextProgress.completedStepIds.includes(step.id)
        && step.prerequisites.every(prerequisite => nextProgress.completedStepIds.includes(prerequisite)));
      if (nextStep && nextStep.id !== activeStep.id) {
        nextProgress = { ...nextProgress, activeStepId: nextStep.id, phase: 'learn' };
        advanced = true;
      }
    }
    setGuideProgress(nextProgress);
    setAttempt(advanced ? null : {
      status: result.ok ? 'success' : 'failure',
      reason: result.reason,
      action: result.action,
      firstActionLabel: result.action === 'apply-phase' ? 'Uygula fazına geç' : result.action === 'focus-search' ? 'Arama kutusuna odaklan' : result.action === 'open-card' ? 'Seçim kartını aç' : result.action === 'place-device' ? 'Cihazı yerleştir' : result.action === 'connect-switch' ? 'Anahtara bağla' : result.action === 'place-endpoints' ? 'Tüm masalara yerleştir' : result.action === 'connect-cabling' ? 'Oda anahtarlarını ekle ve bağla' : result.action === 'place-poe-wifi' ? 'AP ekle ve telefon yerleştir' : result.action === 'build-uplink' ? 'Çekirdek ve uplinkleri kur' : result.action === 'assign-vlans' ? 'VLAN\'ları ata' : undefined,
    });
  };

  const attemptAction = () => {
    if (attempt?.action === 'apply-phase') changePhase('apply');
    else if (attempt?.action === 'open-card') setCardOpen(true);
    else if (attempt?.action === 'place-device') placeDevice();
    else if (attempt?.action === 'connect-switch') connectDevice();
    else if (attempt?.action === 'place-endpoints') placeAllEndpointsAction();
    else if (attempt?.action === 'connect-cabling') runCabling();
    else if (attempt?.action === 'place-poe-wifi') runPoeWifiAttempt();
    else if (attempt?.action === 'build-uplink') runUplink();
    else if (attempt?.action === 'assign-vlans') assignVlanAction();
    else focusSearchTool();
  };

  const handleSceneSelect = (entry: OfficePickEntry) => {
    setAttempt(null);
    setSelection(entry);
    setCardOpen(true);
  };

  const selectFromSearch = (searchItem: OfficeSearchItem) => {
    // Yalnız sahne odağı/seçimi değişir; aktif rehber adımı ve faz korunur, kayıt yazılmaz.
    setAttempt(null);
    setSelection(searchItem.entry);
    setCardOpen(true);
    setFocusRequest({ entryId: searchItem.entry.id, nonce: Date.now() });
  };

  const closeCard = () => {
    // Kartı kapatmak vurguyu da temizler; rehber ilerlemesi ve kayıt değişmez.
    clearSelection();
  };

  const returnToTask = () => {
    // Göreve dön: kart kapanır, vurgu ve aktif rehber adımı korunur; odak rehber paneline döner.
    setCardOpen(false);
    guidePanelRef.current?.focus();
  };

  const isGuideNetworkStep = Boolean(activeStep?.id.startsWith('network-') && activeStep.id !== 'network-slice-1');
  const placedDeskCount = new Set(guideStudio.nodes.filter(node => node.modelId === 'ep-desktop').map(node => node.deskId)).size;
  const linkedEndpointCount = guideStudio.nodes.filter(node => node.modelId === 'ep-desktop' && guideStudio.links.some(link => link.fromUid === node.uid && link.toUid === `sw-${node.roomId}`)).length;
  const accessPointCount = guideStudio.nodes.filter(node => node.modelId === 'ap-c9120').length;
  const phoneNode = guideStudio.nodes.find(node => node.modelId === 'ep-voip');
  const uplinkCount = guideStudio.links.filter(link => link.toUid === 'core-1').length;
  const firstEndpoint = [...guideStudio.nodes].filter(node => node.modelId === 'ep-desktop').sort((a, b) => a.uid.localeCompare(b.uid))[0];
  const ipTargetNode = selection?.kind === 'desk'
    ? guideStudio.nodes.find(node => node.modelId === 'ep-desktop' && node.deskId === selection.id) ?? firstEndpoint
    : firstEndpoint;
  const ipTargetDesk = sceneData.desks.find(desk => desk.id === ipTargetNode?.deskId);
  const ipExpected = ipTargetDesk ? expectedAddressingForVlan(expectedVlanForDesk(ipTargetDesk)) : null;
  const ipActual = ipTargetNode ? guideTopology.nodes[ipTargetNode.uid] : undefined;
  const packetPath = firstEndpoint ? findPacketPath(guideTopology, guideStudio.links, firstEndpoint.uid, 'core-1') : null;

  const showCard = cardOpen && selection !== null;
  const roomName = selection?.roomId ? roomNameById.get(selection.roomId) : undefined;

  return (
    <>
      <a className="skip-link" href="#main">İçeriğe geç</a>
      <header className="site-header"><span>SyscureCorp</span></header>
      <main id="main" ref={mainRef} tabIndex={-1}>
        {!entered ? (
          <section className="entry-panel" aria-label="Giriş">
            <h1>Öğren ve Uygula</h1>
            <p className="intro">{companyReference.people.length} kişilik şirketin 3B ofisinde öğren, uygula ve sonucu gör.</p>
            {(saveStatus === 'error' || saveStatus === 'conflict') && (
              <div className="save-banner" role="alert">
                <p>{saveMessage}</p>
                {corruptRecord && (
                  <button type="button" onClick={repairCorruptRecord}>Bozuk kaydı yenisiyle değiştir</button>
                )}
                {saveStatus === 'conflict' && guideProgress && (
                  <button type="button" onClick={forceSave}>Bu sekmenin ilerlemesini kaydet</button>
                )}
              </div>
            )}
            {guideProgress && activeStep ? (
              <>
                <p className="entry-progress">
                  Aktif adım: <strong>{activeStep.title}</strong> · Faz: {phaseLabel[guideProgress.phase]} · Tamamlanan adım: {guideProgress.completedStepIds.length}
                </p>
                <div className="entry-actions">
                  <button type="button" className="entry-primary" onClick={continueLearning}>Kaldığım yerden devam et</button>
                  <button type="button" onClick={startFresh}>İlerlemeyi sıfırlayıp yeniden başla</button>
                </div>
                <p className="entry-note">
                  Yeniden başlama, kayıtlı ilerlemeyi sıfırlar. İlerleme bu tarayıcıda saklanır; sayfayı yenileseniz
                  veya tarayıcıyı kapatıp açsanız bile kaldığınız yerden devam edebilirsiniz. JSON yedeğini aşağıdan indirebilirsiniz.
                </p>
              </>
            ) : (
              <>
                <div className="entry-actions">
                  <button type="button" className="entry-primary" onClick={startFresh}>Başla</button>
                  <button type="button" disabled>Kaldığım yerden devam et</button>
                </div>
                <p className="entry-note">
                  Henüz kayıtlı ilerleme yok. Başladığınızda ilerleme bu tarayıcıda saklanır; sayfayı yenileseniz bile
                  kaldığınız yerden devam edebilirsiniz. Elinizde JSON yedek varsa aşağıdan yükleyebilirsiniz.
                </p>
              </>
            )}
            {legacyOffer && (
              <section className="legacy-panel" aria-label="Eski kayıt aktarımı">
                <h2>Eski kayıt bulundu</h2>
                <p>
                  Eski ağ kaydınızda {legacyOffer.summary.nodeCount} cihaz, {legacyOffer.summary.linkCount} bağlantı ve {legacyOffer.summary.vlanCount} VLAN var.
                  Aktarırsanız yeni kayda taşınır; eski kayıt, aktarım doğrulanana kadar silinmez.
                </p>
                <div className="backup-actions">
                  <button type="button" className="entry-primary" onClick={migrateLegacyOffer}>Eski kaydı aktar</button>
                  <button type="button" onClick={() => setLegacyOffer(null)}>Vazgeç</button>
                </div>
              </section>
            )}
            <BackupControls
              idPrefix="entry"
              canExport={guideProgress !== null}
              hasPreviousBackup={hasPreviousBackup}
              message={transferMessage}
              onExport={exportBackup}
              onImportFile={file => { void importBackupFile(file); }}
              onRestore={() => { void restorePrevious(); }}
            />
          </section>
        ) : guideProgress && activeStep ? (
          <>
            <div className="app-intro">
              <div>
                <h1>Öğren ve Uygula</h1>
                <p className="intro">{companyReference.people.length} kişilik şirketin 3B ofisinde öğren, uygula ve sonucu gör.</p>
              </div>
              <div className="intro-side">
                <output className="scene-status">{statusText[sceneStatus]}</output>
                {saveStatusText[saveStatus] && <output className="save-status">{saveStatusText[saveStatus]}</output>}
                <button type="button" className="scene-toggle" onClick={exitToEntry}>Başlangıca dön</button>
              </div>
            </div>
            {(saveStatus === 'error' || saveStatus === 'conflict') && (
              <div className="save-banner" role="alert">
                <p>{saveMessage}</p>
                {corruptRecord && (
                  <button type="button" onClick={repairCorruptRecord}>Bozuk kaydı yenisiyle değiştir</button>
                )}
                {saveStatus === 'conflict' && (
                  <button type="button" onClick={forceSave}>Bu sekmenin ilerlemesini kaydet</button>
                )}
              </div>
            )}
            <BackupControls
              idPrefix="workspace"
              canExport={guideProgress !== null}
              hasPreviousBackup={hasPreviousBackup}
              message={transferMessage}
              onExport={exportBackup}
              onImportFile={file => { void importBackupFile(file); }}
              onRestore={() => { void restorePrevious(); }}
            />

            <div className="workspace-layout">
              <GuidePanel
                step={activeStep}
                progress={guideProgress}
                sectionTitle={activeStep.id === 'network-slice-1' ? 'İlk uygulama' : isGuideNetworkStep ? 'Ağ rehberi' : 'Başlangıç oryantasyonu'}
                stepPosition={activeStepPosition}
                completed={stepCompleted}
                attempt={attempt}
                onPhaseChange={changePhase}
                onConfigure={focusSearchTool}
                onTestResult={testResult}
                onAttemptAction={attemptAction}
                slicePanel={activeStep.id === 'network-slice-1' ? (
                  <section className="slice-panel" aria-label="Cihaz yerleştirme ve bağlantı">
                    <h3>İlk uygulama: cihaz ve bağlantı</h3>
                    <p>Tek erişim anahtarı: <strong>{SLICE_SWITCH_LABEL}</strong> (sınırlı dilim)</p>
                    <p>
                      Seçili masa:{' '}
                      <strong>{selection?.kind === 'desk' ? `${selection.personId ?? selection.id} - ${selection.name}` : 'Seçilmedi'}</strong>
                    </p>
                    <div className="backup-actions">
                      <button
                        type="button"
                        disabled={selection?.kind !== 'desk' || sliceState.devices.length > 0}
                        onClick={placeDevice}
                      >
                        Cihazı yerleştir
                      </button>
                      <button
                        type="button"
                        disabled={sliceState.devices.length === 0 || sliceState.links.length > 0}
                        onClick={connectDevice}
                      >
                        Anahtara bağla
                      </button>
                    </div>
                    <p>
                      {sliceState.devices[0]
                        ? `Yerleştirilen cihaz: ${sliceState.devices[0].personName} (${sliceState.devices[0].deskId})`
                        : 'Henüz cihaz yerleştirilmedi.'}
                    </p>
                    <p>
                      {sliceState.links.length > 0 && sliceState.devices[0]
                        ? `Bağlantı: ${sliceState.devices[0].personName} ↔ ${SLICE_SWITCH_LABEL} (${sliceState.links[0].cableType})`
                        : 'Bağlantı yok.'}
                    </p>
                  </section>
                ) : isGuideNetworkStep ? (
                  <section className="slice-panel" aria-label="Ağ adımı eylemleri">
                    <h3>Ağ adımı eylemleri</h3>
                    {activeStep.id === 'network-endpoints-44' && (
                      <>
                        <p>Yerleştirilen masa: <strong>{placedDeskCount}/44</strong></p>
                        <div className="backup-actions">
                          <button type="button" onClick={placeAllEndpointsAction}>Tüm masalara yerleştir</button>
                          <button type="button" disabled={selection?.kind !== 'desk'} onClick={placeSelectedEndpoint}>Seçili masaya yerleştir</button>
                        </div>
                      </>
                    )}
                    {activeStep.id === 'network-cabling' && (
                      <>
                        <p>Bağlı uç: <strong>{linkedEndpointCount}/44</strong> · Oda anahtarı: <strong>{guideStudio.nodes.filter(node => node.modelId === 'sw-c9200l-48p').length} oda</strong></p>
                        <div className="backup-actions">
                          <button type="button" onClick={runCabling}>Oda anahtarlarını ekle ve bağla</button>
                        </div>
                      </>
                    )}
                    {activeStep.id === 'network-poe-wifi' && (
                      <>
                        <p>Erişim noktası: <strong>{accessPointCount} oda</strong> · Telefon: <strong>{phoneNode ? `${phoneNode.label} (enerji: ${guideTopology.nodes[phoneNode.uid]?.powered ? 'var' : 'yok'})` : 'yerleştirilmedi'}</strong></p>
                        <div className="backup-actions">
                          <button type="button" onClick={() => applyGuideAction(placeAccessPoints(simulationState, sceneData), 'place-poe-wifi', 'AP\'leri yerleştir ve bağla')}>AP'leri yerleştir ve bağla</button>
                          <button type="button" disabled={selection?.kind !== 'desk'} onClick={placePhoneAction}>Seçili masaya telefon yerleştir ve bağla</button>
                        </div>
                      </>
                    )}
                    {activeStep.id === 'network-uplink-vlan' && (
                      <>
                        <p>Çekirdek uplinki: <strong>{uplinkCount} oda anahtarı</strong></p>
                        <div className="backup-actions">
                          <button type="button" onClick={runUplink}>Çekirdek ve uplinkleri kur</button>
                          <button type="button" onClick={assignVlanAction}>VLAN'ları ata</button>
                        </div>
                      </>
                    )}
                    {activeStep.id === 'network-ip-dhcp' && (
                      <>
                        <p>
                          Beklenen (VLAN {ipExpected?.vlanId ?? '-'}): aralık <strong>{ipExpected?.network ?? '-'}</strong> · maske <strong>{ipExpected?.mask ?? '-'}</strong> · ağ geçidi <strong>{ipExpected?.gateway ?? '-'}</strong>
                        </p>
                        <p>
                          Aynı uç ({ipTargetNode?.label ?? 'yok'}): IP: <strong>{ipActual?.ip ?? 'yok'}</strong> · Ağ geçidi: <strong>{ipActual?.gateway ?? 'yok'}</strong>
                        </p>
                      </>
                    )}
                    {activeStep.id === 'network-packet' && (
                      <>
                        <p>
                          Yol: <strong>{packetPath?.reachable ? `${packetPath.path.join(' → ')} (${packetPath.hops} atlama)` : 'çalışır yol bulunamadı'}</strong>
                        </p>
                        <p>Kaynak uç: <strong>{firstEndpoint?.label ?? 'yok'}</strong> → hedef: <strong>Çekirdek anahtar</strong></p>
                      </>
                    )}
                  </section>
                ) : undefined}
                panelRef={guidePanelRef}
              />

              <div className="scene-column">
                <div className="scene-tools">
                  <div className={`scene-search${highlightSearchTool ? ' tool-highlight' : ''}`}>
                    <label htmlFor="office-search">Kişi, birim veya oda ara{highlightSearchTool ? ' · görev aracı' : ''}</label>
                    <input
                      ref={searchInputRef}
                      id="office-search"
                      type="search"
                      value={query}
                      disabled={!sceneOpen || sceneStatus === 'error'}
                      onChange={event => setQuery(event.target.value)}
                      placeholder="Örn. Levent, birim kodu veya Sistem odası"
                      autoComplete="off"
                    />
                    {sceneOpen && sceneStatus !== 'error' && query.trim() && (
                      searchResults.length ? (
                        <ul className="search-results" aria-label="Arama sonuçları">
                          {searchResults.map(searchItem => (
                            <li key={`${searchItem.entry.kind}-${searchItem.entry.id}`}>
                              <button type="button" onClick={() => selectFromSearch(searchItem)}>
                                <span className="search-result-kind">{searchItem.kindLabel}</span>
                                <strong>{searchItem.title}</strong>
                                {searchItem.detail && <span>{searchItem.detail}</span>}
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <output className="search-empty">Sonuç bulunamadı. Farklı bir kişi, birim kodu veya oda adı deneyin.</output>
                      )
                    )}
                  </div>
                  <button type="button" className="scene-toggle" onClick={toggleScene}>
                    {sceneOpen ? '3B ofisi kapat' : '3B ofisi aç'}
                  </button>
                </div>

                <section className="scene-wrap" ref={sceneWrapRef} tabIndex={-1} aria-label="3B ofis sahnesi alanı">
                  {sceneOpen && sceneStatus === 'error' && sceneError ? (
                    <div className="scene-error scene-error-overlay" role="alert">
                      <p>{sceneError}</p>
                      <button type="button" onClick={retryScene}>Sahneyi yeniden dene</button>
                    </div>
                  ) : sceneOpen && (
                    <OfficeScene
                      key={sceneKey}
                      selectedEntryId={selection?.id ?? null}
                      focusRequest={focusRequest}
                      sliceDevices={sliceState.devices}
                      onSelect={handleSceneSelect}
                      onReady={() => setSceneStatus('ready')}
                      onError={(message) => {
                        setSceneStatus('error');
                        setSceneError(message);
                      }}
                    />
                  )}
                  {sceneOpen && sceneStatus === 'loading' && (
                    <output className="scene-loading">Sahne yükleniyor…</output>
                  )}
                </section>

                {showCard && (
                  <aside className="selection-panel selection-card" aria-live="polite" aria-label="Seçim kartı">
                    <h2>Seçili öğe</h2>
                    <p className="selection-kind">
                      {selection.kind === 'room' ? 'Oda' : selection.kind === 'desk' ? 'Masa / kişi' : 'Sistem veya ortak donatı'}
                    </p>
                    <strong>{selection.name}</strong>
                    <p>Kimlik: <code>{selection.id}</code></p>
                    {selection.roomId && <p>Oda: <code>{selection.roomId}</code></p>}
                    {roomName && <p>Oda adı: {roomName}</p>}
                    {selection.unitCode && <p>Birim: <code>{selection.unitCode}</code> - {selection.unitName}</p>}
                    <div className="selection-actions">
                      <button type="button" onClick={returnToTask}>Göreve dön</button>
                      <button type="button" onClick={closeCard} aria-label="Seçim kartını kapat">Kapat</button>
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </>
        ) : null}
      </main>
    </>
  );
}
