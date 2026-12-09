import { useEffect, useMemo, useRef, useState } from 'react';
import { companyReference, companyReferenceRevision } from '../core/company-reference';
import { createInitialSimulation } from '../core/company-contract';
import { OfficeScene } from '../scene/OfficeScene';
import { buildOfficeSearchIndex, searchOfficeItems, type OfficeSearchItem } from '../scene/office-search';
import type { OfficePickEntry } from '../scene/office-geometry';
import sceneData from '../scene/generated/office-scene.json';
import { createGuideProgress, type GuidePhase, type GuideProgress } from '../guide/guide-contract';
import { orientationCatalog } from '../guide/orientation-catalog';
import { evaluateOrientationAttempt, type OrientationAttemptAction } from '../guide/orientation-evidence';
import { loadSave, storeSave } from '../storage/indexeddb-save';
import { createSaveRecord, type SaveContext } from '../storage/save-contract';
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
  catalog: orientationCatalog,
};

type SaveStatus = 'loading' | 'none' | 'idle' | 'saving' | 'saved' | 'error' | 'conflict';

const saveStatusText: Partial<Record<SaveStatus, string>> = {
  saving: 'Kaydediliyor…',
  saved: 'Kayıt güncel',
  error: 'Kaydedilemedi',
  conflict: 'Kayıt çakışması',
};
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
  const lastSequenceRef = useRef(0);
  const hydratedRef = useRef(false);
  const skipNextSaveRef = useRef(false);
  const [selection, setSelection] = useState<OfficePickEntry | null>(null);
  const [cardOpen, setCardOpen] = useState(false);
  const [sceneOpen, setSceneOpen] = useState(true);
  const [sceneStatus, setSceneStatus] = useState<SceneStatus>('loading');
  const [sceneError, setSceneError] = useState<string | null>(null);
  const [sceneKey, setSceneKey] = useState(0);
  const [query, setQuery] = useState('');
  const [focusRequest, setFocusRequest] = useState<{ entryId: string; nonce: number } | null>(null);
  const [attempt, setAttempt] = useState<(GuideAttemptOutcome & { action: OrientationAttemptAction }) | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const sceneWrapRef = useRef<HTMLElement>(null);
  const guidePanelRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const searchResults = useMemo(() => searchOfficeItems(officeSearchIndex, query), [query]);
  const activeStep = guideProgress
    ? orientationCatalog.steps.find(step => step.id === guideProgress.activeStepId) ?? orientationCatalog.steps[0]
    : null;
  const activeStepPosition = activeStep
    ? `Adım ${orientationCatalog.steps.findIndex(step => step.id === activeStep.id) + 1} / ${orientationCatalog.steps.length}`
    : '';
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
      } else {
        if (loaded.status === 'invalid' && typeof loaded.sequence === 'number') lastSequenceRef.current = loaded.sequence;
        setSaveStatus('error');
        setSaveMessage(loaded.status === 'invalid' ? `Kayıtlı ilerleme okunamadı: ${loaded.message}` : loaded.message);
      }
      hydratedRef.current = true;
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!hydratedRef.current || !guideProgress) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    let cancelled = false;
    const recordResult = createSaveRecord(simulationState, guideProgress, SAVE_CONTEXT);
    (async () => {
      await Promise.resolve();
      if (cancelled) return;
      if (!recordResult.ok) {
        setSaveStatus('error');
        setSaveMessage(recordResult.message);
        return;
      }
      setSaveStatus('saving');
      const stored = await storeSave(recordResult.record, lastSequenceRef.current);
      if (cancelled) return;
      if (stored.ok) {
        lastSequenceRef.current = stored.sequence;
        setSaveStatus('saved');
        setSaveMessage('');
      } else {
        setSaveStatus(stored.conflict ? 'conflict' : 'error');
        setSaveMessage(stored.message);
      }
    })();
    return () => { cancelled = true; };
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
    const stored = await storeSave(recordResult.record, lastSequenceRef.current, true);
    if (stored.ok) {
      lastSequenceRef.current = stored.sequence;
      setSaveStatus('saved');
      setSaveMessage('');
    } else {
      setSaveStatus('error');
      setSaveMessage(stored.message);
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
    setGuideProgress(createGuideProgress(orientationCatalog));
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

  const testResult = () => {
    if (!guideProgress || !activeStep) return;
    const result = evaluateOrientationAttempt(
      orientationCatalog,
      guideProgress,
      activeStep,
      simulationState,
      selection?.kind ?? null,
      cardOpen,
    );
    setGuideProgress(result.progress);
    setAttempt({
      status: result.ok ? 'success' : 'failure',
      reason: result.reason,
      action: result.action,
      firstActionLabel: result.action === 'apply-phase' ? 'Uygula fazına geç' : result.action === 'focus-search' ? 'Arama kutusuna odaklan' : result.action === 'open-card' ? 'Seçim kartını aç' : undefined,
    });
  };

  const attemptAction = () => {
    if (attempt?.action === 'apply-phase') changePhase('apply');
    else if (attempt?.action === 'open-card') setCardOpen(true);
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
                  veya tarayıcıyı kapatıp açsanız bile kaldığınız yerden devam edebilirsiniz. JSON yedekleme APP-06.2'de bağlanacak.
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
                  kaldığınız yerden devam edebilirsiniz. JSON yedekleme APP-06.2'de bağlanacak.
                </p>
              </>
            )}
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
                {saveStatus === 'conflict' && (
                  <button type="button" onClick={forceSave}>Bu sekmenin ilerlemesini kaydet</button>
                )}
              </div>
            )}

            <div className="workspace-layout">
              <GuidePanel
                step={activeStep}
                progress={guideProgress}
                sectionTitle="Başlangıç oryantasyonu"
                stepPosition={activeStepPosition}
                completed={stepCompleted}
                attempt={attempt}
                onPhaseChange={changePhase}
                onConfigure={focusSearchTool}
                onTestResult={testResult}
                onAttemptAction={attemptAction}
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
