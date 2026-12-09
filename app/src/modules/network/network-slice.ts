import { applyModuleAction, createCheckEvaluation, type CompanySimulationState } from '../../core/company-contract';
import { completeGuideStep, type GuideCatalog, type GuideProgress, type GuideStep } from '../../guide/guide-contract';
import type { OfficeSceneData } from '../../scene/office-geometry';
import { createInitialStudioState, validateLinkCandidate } from '../../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js';

/**
 * APP-06.3 sınırlı ağ dilimi adaptörü.
 *
 * Mevcut prototip ağ motorunun bağlantı doğrulamasını (`validateLinkCandidate`)
 * tek cihaz + tek erişim anahtarı diliminde kullanır; tam topoloji ayrıştırması
 * ve BT tasarım değerleri APP-07'dedir. Cihazlar ve bağlantı şirket durumunun
 * `network` modül değerlerinde (`sliceDevices`/`sliceLinks`) tutulur ve kayıtla
 * birlikte taşınır.
 */
export const SLICE_SWITCH_UID = 'access-switch-1';
export const SLICE_SWITCH_MODEL_ID = 'sw-c9200l-48p';
export const SLICE_SWITCH_LABEL = 'Access-SW-01';
export const SLICE_DEVICE_MODEL_ID = 'ep-desktop';
export const SLICE_CABLE_TYPE = 'cat6';

export interface SliceDevice {
  readonly uid: string;
  readonly modelId: string;
  readonly deskId: string;
  readonly personId: string;
  readonly personName: string;
  readonly roomId: string;
  readonly x: number;
  readonly y: number;
}

export interface SliceLink {
  readonly id: string;
  readonly fromUid: string;
  readonly toUid: string;
  readonly cableType: string;
}

export type SliceAttemptAction = 'place-device' | 'connect-switch' | null;

export interface SliceAttemptResult {
  readonly ok: boolean;
  readonly progress: GuideProgress;
  readonly reason: string;
  readonly action: SliceAttemptAction | 'apply-phase';
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

export function readSliceState(state: CompanySimulationState): { devices: SliceDevice[]; links: SliceLink[] } {
  const values = state.modules.network.values;
  const devicesRaw = Array.isArray(values.sliceDevices) ? values.sliceDevices : [];
  const linksRaw = Array.isArray(values.sliceLinks) ? values.sliceLinks : [];
  const devices = devicesRaw.flatMap(item => {
    const record = asRecord(item);
    if (!record || typeof record.uid !== 'string' || typeof record.modelId !== 'string' || typeof record.deskId !== 'string') return [];
    return [{
      uid: record.uid,
      modelId: record.modelId,
      deskId: record.deskId,
      personId: typeof record.personId === 'string' ? record.personId : record.deskId,
      personName: typeof record.personName === 'string' ? record.personName : record.deskId,
      roomId: typeof record.roomId === 'string' ? record.roomId : '',
      x: typeof record.x === 'number' ? record.x : 0,
      y: typeof record.y === 'number' ? record.y : 0,
    }];
  });
  const links = linksRaw.flatMap(item => {
    const record = asRecord(item);
    if (!record || typeof record.fromUid !== 'string' || typeof record.toUid !== 'string') return [];
    return [{
      id: typeof record.id === 'string' ? record.id : `${record.fromUid}-${record.toUid}`,
      fromUid: record.fromUid,
      toUid: record.toUid,
      cableType: typeof record.cableType === 'string' ? record.cableType : SLICE_CABLE_TYPE,
    }];
  });
  return { devices, links };
}

type StudioStateLike = { nodes: Array<Record<string, unknown>>; links: Array<Record<string, unknown>> };

function studioForValidation(devices: SliceDevice[], links: SliceLink[], sceneData: OfficeSceneData): StudioStateLike {
  const studio = createInitialStudioState() as unknown as StudioStateLike;
  studio.nodes = [...devices.map(item => ({ uid: item.uid, modelId: item.modelId, roomId: item.roomId, x: item.x, y: item.y, label: item.personName })), switchNode(sceneData)];
  studio.links = links.map(link => ({ ...link })) as unknown as Array<Record<string, unknown>>;
  return studio;
}

function switchNode(sceneData: OfficeSceneData) {
  const room = sceneData.rooms.find(item => item.id === 'room-06');
  const x = room ? room.rect.x + room.rect.w / 2 : 1874.5;
  const y = room ? room.rect.y + room.rect.h / 2 : 153.82;
  return { uid: SLICE_SWITCH_UID, modelId: SLICE_SWITCH_MODEL_ID, roomId: 'room-06', x, y, label: SLICE_SWITCH_LABEL };
}

export function placeSliceDevice(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
  deskId: string,
): { ok: boolean; state: CompanySimulationState; message: string; device?: SliceDevice } {
  const desk = sceneData.desks.find(item => item.id === deskId);
  if (!desk) return { ok: false, state, message: 'Seçilen masa sahnede bulunamadı.' };
  const { devices, links } = readSliceState(state);
  if (devices.some(device => device.deskId === desk.id)) {
    return { ok: false, state, message: 'Bu masada zaten yerleştirilmiş cihaz var.' };
  }
  const device: SliceDevice = {
    uid: `slice-device-${desk.id.toLowerCase()}`,
    modelId: SLICE_DEVICE_MODEL_ID,
    deskId: desk.id,
    personId: desk.code,
    personName: desk.name,
    roomId: desk.roomId,
    x: desk.rect.x + desk.rect.w / 2,
    y: desk.rect.y + desk.rect.h / 2,
  };
  const applied = applyModuleAction(state, {
    type: 'network.merge',
    module: 'network',
    payload: { sliceDevices: [...devices, device], sliceLinks: links },
  });
  if (!applied.result.ok) return { ok: false, state, message: applied.result.message ?? 'Cihaz yerleştirilemedi.' };
  return { ok: true, state: applied.state, message: 'Cihaz yerleştirildi.', device };
}

export function connectSliceDevice(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string; link?: SliceLink } {
  const { devices, links } = readSliceState(state);
  const device = devices[0];
  if (!device) return { ok: false, state, message: 'Bağlanacak yerleştirilmiş cihaz yok.' };
  if (links.some(link => (link.fromUid === device.uid && link.toUid === SLICE_SWITCH_UID) || (link.toUid === device.uid && link.fromUid === SLICE_SWITCH_UID))) {
    return { ok: false, state, message: 'Cihaz zaten anahtara bağlı.' };
  }
  const validation = validateLinkCandidate(studioForValidation(devices, links, sceneData), sceneData, device.uid, SLICE_SWITCH_UID, SLICE_CABLE_TYPE);
  if (!validation.ok) return { ok: false, state, message: validation.reasonTr ?? 'Bağlantı motor doğrulamasından geçemedi.' };
  const link: SliceLink = { id: `slice-link-${device.uid}`, fromUid: device.uid, toUid: SLICE_SWITCH_UID, cableType: SLICE_CABLE_TYPE };
  const applied = applyModuleAction(state, {
    type: 'network.merge',
    module: 'network',
    payload: { sliceDevices: devices, sliceLinks: [...links, link] },
  });
  if (!applied.result.ok) return { ok: false, state, message: applied.result.message ?? 'Bağlantı kaydedilemedi.' };
  return { ok: true, state: applied.state, message: 'Cihaz anahtara bağlandı.', link };
}

/** Dilim adımının sonuç denemesi: Uygula fazı + yerleştirilmiş cihaz + motor onaylı bağlantı ister. */
export function evaluateNetworkSliceAttempt(
  catalog: GuideCatalog,
  progress: GuideProgress,
  step: GuideStep,
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): SliceAttemptResult {
  if (progress.phase !== 'apply') {
    return { ok: false, progress, reason: 'Sonucu denemek için önce Uygula fazına geçin. Yerleştirme yapmak tek başına tamamlama değildir.', action: 'apply-phase' };
  }
  const { devices, links } = readSliceState(state);
  const device = devices[0];
  if (!device) {
    return { ok: false, progress, reason: 'Henüz cihaz yerleştirilmedi; beklenen sonuç oluşmadı.', action: 'place-device' };
  }
  const linked = links.some(link => (link.fromUid === device.uid && link.toUid === SLICE_SWITCH_UID) || (link.toUid === device.uid && link.fromUid === SLICE_SWITCH_UID));
  if (!linked) {
    return { ok: false, progress, reason: 'Cihaz yerleştirildi ancak henüz anahtara bağlı değil.', action: 'connect-switch' };
  }
  // Mevcut bağlantıyı aday gibi yeniden doğrula: motor yinelenen kabloyu reddettiği
  // için aday, o bağlantı hariç durumla sınanır.
  const otherLinks = links.filter(link => !(link.fromUid === device.uid && link.toUid === SLICE_SWITCH_UID) && !(link.toUid === device.uid && link.fromUid === SLICE_SWITCH_UID));
  const validation = validateLinkCandidate(studioForValidation(devices, otherLinks, sceneData), sceneData, device.uid, SLICE_SWITCH_UID, SLICE_CABLE_TYPE);
  if (!validation.ok) {
    return { ok: false, progress, reason: validation.reasonTr ?? 'Bağlantı doğrulanamadı.', action: 'connect-switch' };
  }
  const evidence = {
    stepId: step.id,
    checkId: step.successCriterion.checkId,
    result: createCheckEvaluation(state, 'network', step.successCriterion.checkId, 'passed'),
  };
  const completion = completeGuideStep(progress, catalog, evidence, state);
  if (completion.ok) {
    return { ok: true, progress: completion.progress, reason: 'Beklenen sonuç gözlendi: cihaz yerleştirildi ve anahtara bağlı. Adım tamamlandı.', action: null };
  }
  return { ok: false, progress: completion.progress, reason: completion.message ?? 'Kanıt doğrulanmadı.', action: 'connect-switch' };
}
