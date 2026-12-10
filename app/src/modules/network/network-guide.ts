import { applyModuleAction, createCheckEvaluation, type CompanySimulationState } from '../../core/company-contract';
import { completeGuideStep, type GuideCatalog, type GuideProgress, type GuideStep } from '../../guide/guide-contract';
import type { OfficeSceneData } from '../../scene/office-geometry';
import { DEFAULT_VLANS, parseEngineCidr } from './engine-adapter';
import { findPacketPath } from './network-contract';
import { buildStudioState, evaluateTopology, validateLink } from './topology';

/**
 * APP-07.2 ağ rehberi adımları için toplu eylemler ve kanıt denetimi.
 * Senaryo değerleri (VLAN/IP/ACL) [BT belgesinden](<../../../../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>)
 * gelir; bu modül onları gömmez, motor değerlendirmesini ve ortak sözleşmeyi kullanır.
 */
export interface GuideStudioNode {
  readonly uid: string;
  readonly modelId: string;
  readonly roomId: string;
  readonly x: number;
  readonly y: number;
  readonly label: string;
  readonly deskId?: string;
  readonly vlanId?: number;
}

export interface GuideStudioLink {
  readonly id: string;
  readonly fromUid: string;
  readonly toUid: string;
  readonly cableType: string;
  readonly mode: string;
  readonly vlanId: number;
  readonly allowedVlans?: readonly number[];
}

export interface GuideStudio {
  readonly nodes: GuideStudioNode[];
  readonly links: GuideStudioLink[];
}

export type NetworkGuideAction =
  | 'place-endpoints'
  | 'connect-cabling'
  | 'place-poe-wifi'
  | 'build-uplink'
  | 'assign-vlans'
  | 'focus-search'
  | 'apply-phase';

export interface NetworkGuideAttemptResult {
  readonly ok: boolean;
  readonly progress: GuideProgress;
  readonly reason: string;
  readonly action: NetworkGuideAction | null;
}

const DESKTOP_MODEL = 'ep-desktop';
const PHONE_MODEL = 'ep-voip';
const ROOM_SWITCH_MODEL = 'sw-c9200l-48p';
const AP_MODEL = 'ap-c9120';
const CORE_MODEL = 'core-c9500-16x';
const CORE_UID = 'core-1';
const ACCESS_CABLE = 'cat6';
const TRUNK_CABLE = 'cat6a';

// Onaylı BT planı kategorilerinin birim kodlarına uygulanması (yeni değer seçmez).
const VLAN_10_UNITS = new Set(['DIR-007', 'ORG-001', 'DEP-011', 'DEP-012', 'DEP-013', 'DEP-014', 'DEP-015', 'DEP-016']);
const VLAN_20_UNITS = new Set(['DIR-001', 'DEP-001', 'DEP-002', 'DEP-003']);
const VLAN_30_UNITS = new Set(['DIR-004', 'DIR-006', 'DEP-007', 'DEP-009']);

export function expectedVlanForDesk(desk: { unitCode?: string }): number {
  const code = desk.unitCode ?? '';
  if (VLAN_10_UNITS.has(code)) return 10;
  if (VLAN_20_UNITS.has(code)) return 20;
  if (VLAN_30_UNITS.has(code)) return 30;
  return 40;
}

export interface ExpectedAddressing {
  readonly vlanId: number;
  readonly name: string;
  readonly subnet: string;
  readonly mask: string;
  readonly gateway: string;
  readonly network: string;
}

export function expectedAddressingForVlan(vlanId: number): ExpectedAddressing | null {
  const plan = DEFAULT_VLANS.find(item => item.id === vlanId);
  if (!plan) return null;
  const parsed = parseEngineCidr(plan.subnet);
  if (!parsed) return null;
  return { vlanId: plan.id, name: plan.name, subnet: plan.subnet, mask: parsed.maskStr, gateway: plan.gateway, network: parsed.networkStr };
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

export function readGuideStudio(state: CompanySimulationState): GuideStudio {
  const raw = asRecord(state.modules.network.values.guideStudio);
  const nodesRaw = Array.isArray(raw?.nodes) ? raw.nodes : [];
  const linksRaw = Array.isArray(raw?.links) ? raw.links : [];
  const nodes = nodesRaw.flatMap(item => {
    const record = asRecord(item);
    if (!record || typeof record.uid !== 'string' || typeof record.modelId !== 'string') return [];
    return [{
      uid: record.uid,
      modelId: record.modelId,
      roomId: typeof record.roomId === 'string' ? record.roomId : '',
      x: typeof record.x === 'number' ? record.x : 0,
      y: typeof record.y === 'number' ? record.y : 0,
      label: typeof record.label === 'string' ? record.label : record.uid,
      ...(typeof record.deskId === 'string' ? { deskId: record.deskId } : {}),
      ...(typeof record.vlanId === 'number' ? { vlanId: record.vlanId } : {}),
    }];
  });
  const links = linksRaw.flatMap(item => {
    const record = asRecord(item);
    if (!record || typeof record.fromUid !== 'string' || typeof record.toUid !== 'string') return [];
    return [{
      id: typeof record.id === 'string' ? record.id : `${record.fromUid}-${record.toUid}`,
      fromUid: record.fromUid,
      toUid: record.toUid,
      cableType: typeof record.cableType === 'string' ? record.cableType : ACCESS_CABLE,
      mode: typeof record.mode === 'string' ? record.mode : 'access',
      vlanId: typeof record.vlanId === 'number' ? record.vlanId : 40,
      ...(Array.isArray(record.allowedVlans) ? { allowedVlans: record.allowedVlans.filter((v): v is number => typeof v === 'number') } : {}),
    }];
  });
  return { nodes, links };
}

function writeGuideStudio(state: CompanySimulationState, studio: GuideStudio): { ok: boolean; state: CompanySimulationState; message: string } {
  const applied = applyModuleAction(state, {
    type: 'network.merge',
    module: 'network',
    payload: { guideStudio: { nodes: studio.nodes, links: studio.links } },
  });
  if (!applied.result.ok) return { ok: false, state, message: applied.result.message ?? 'Ağ durumu kaydedilemedi.' };
  return { ok: true, state: applied.state, message: 'Ağ durumu güncellendi.' };
}

function roomCenter(sceneData: OfficeSceneData, roomId: string): { x: number; y: number } {
  const room = sceneData.rooms.find(item => item.id === roomId);
  return room ? { x: room.rect.x + room.rect.w / 2, y: room.rect.y + room.rect.h / 2 } : { x: 0, y: 0 };
}

export function placeEndpointOnDesk(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
  deskId: string,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const desk = sceneData.desks.find(item => item.id === deskId);
  if (!desk) return { ok: false, state, message: 'Seçilen masa sahnede bulunamadı.' };
  const studio = readGuideStudio(state);
  if (studio.nodes.some(node => node.deskId === desk.id && node.modelId === DESKTOP_MODEL)) {
    return { ok: false, state, message: 'Bu masada zaten masaüstü cihaz var.' };
  }
  const node: GuideStudioNode = {
    uid: `ep-${desk.id.toLowerCase()}`,
    modelId: DESKTOP_MODEL,
    roomId: desk.roomId,
    x: desk.rect.x + desk.rect.w / 2,
    y: desk.rect.y + desk.rect.h / 2,
    label: desk.name,
    deskId: desk.id,
    vlanId: expectedVlanForDesk(desk),
  };
  return writeGuideStudio(state, { nodes: [...studio.nodes, node], links: studio.links });
}

export function placeAllEndpoints(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string } {
  let current = state;
  for (const desk of sceneData.desks) {
    const placed = placeEndpointOnDesk(current, sceneData, desk.id);
    if (!placed.ok && !placed.message.includes('zaten')) return placed;
    current = placed.state;
  }
  return { ok: true, state: current, message: 'Tüm masalara masaüstü cihaz yerleştirildi.' };
}

export function addRoomSwitches(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const studio = readGuideStudio(state);
  const roomIds = [...new Set(sceneData.desks.map(desk => desk.roomId))].sort();
  const additions = roomIds
    .filter(roomId => !studio.nodes.some(node => node.uid === `sw-${roomId}`))
    .map(roomId => ({
      uid: `sw-${roomId}`,
      modelId: ROOM_SWITCH_MODEL,
      roomId,
      ...roomCenter(sceneData, roomId),
      label: `Oda anahtarı ${roomId}`,
    }));
  if (!additions.length) return { ok: false, state, message: 'Oda anahtarları zaten ekli.' };
  return writeGuideStudio(state, { nodes: [...studio.nodes, ...additions], links: studio.links });
}

export function connectEndpointsToRoomSwitches(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const studio = readGuideStudio(state);
  const newLinks: GuideStudioLink[] = [];
  for (const endpoint of studio.nodes.filter(node => node.modelId === DESKTOP_MODEL || node.modelId === PHONE_MODEL)) {
    const switchNode = studio.nodes.find(node => node.uid === `sw-${endpoint.roomId}`);
    if (!switchNode) return { ok: false, state, message: 'Önce oda anahtarlarını ekleyin.' };
    if (studio.links.some(link => link.fromUid === endpoint.uid && link.toUid === switchNode.uid)) continue;
    const candidate = buildStudioState(studio.nodes, [...studio.links, ...newLinks]);
    const validation = validateLink(candidate, sceneData, endpoint.uid, switchNode.uid, ACCESS_CABLE);
    if (!validation.ok) return { ok: false, state, message: validation.reasonTr ?? 'Bağlantı doğrulanamadı.' };
    newLinks.push({
      id: `link-${endpoint.uid}-${switchNode.uid}`,
      fromUid: endpoint.uid,
      toUid: switchNode.uid,
      cableType: ACCESS_CABLE,
      mode: 'access',
      vlanId: endpoint.modelId === PHONE_MODEL ? 50 : (endpoint.vlanId ?? expectedVlanForDesk(sceneData.desks.find(desk => desk.id === endpoint.deskId) ?? {})),
    });
  }
  if (!newLinks.length) return { ok: false, state, message: 'Bağlanacak yeni uç bulunamadı; uçlar zaten bağlı olabilir.' };
  return writeGuideStudio(state, { nodes: studio.nodes, links: [...studio.links, ...newLinks] });
}

export function placeAccessPoints(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const studio = readGuideStudio(state);
  const roomIds = [...new Set(sceneData.desks.map(desk => desk.roomId))].sort();
  const additions = roomIds
    .filter(roomId => !studio.nodes.some(node => node.uid === `ap-${roomId}`))
    .map(roomId => ({
      uid: `ap-${roomId}`,
      modelId: AP_MODEL,
      roomId,
      ...roomCenter(sceneData, roomId),
      label: `Kablosuz erişim noktası ${roomId}`,
    }));
  if (!additions.length) return { ok: false, state, message: 'Erişim noktaları zaten yerleştirildi.' };
  const newLinks: GuideStudioLink[] = [];
  for (const ap of additions) {
    const switchUid = `sw-${ap.roomId}`;
    if (!studio.nodes.some(node => node.uid === switchUid)) return { ok: false, state, message: 'Önce oda anahtarlarını ekleyin.' };
    newLinks.push({ id: `link-${ap.uid}-${switchUid}`, fromUid: ap.uid, toUid: switchUid, cableType: ACCESS_CABLE, mode: 'access', vlanId: 40 });
  }
  return writeGuideStudio(state, { nodes: [...studio.nodes, ...additions], links: [...studio.links, ...newLinks] });
}

export function placePhoneOnDesk(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
  deskId: string,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const desk = sceneData.desks.find(item => item.id === deskId);
  if (!desk) return { ok: false, state, message: 'Seçilen masa sahnede bulunamadı.' };
  const studio = readGuideStudio(state);
  if (studio.nodes.some(node => node.deskId === desk.id && node.modelId === PHONE_MODEL)) {
    return { ok: false, state, message: 'Bu masada zaten telefon var.' };
  }
  const switchUid = `sw-${desk.roomId}`;
  if (!studio.nodes.some(node => node.uid === switchUid)) return { ok: false, state, message: 'Önce oda anahtarını ekleyin.' };
  const phone: GuideStudioNode = {
    uid: `phone-${desk.id.toLowerCase()}`,
    modelId: PHONE_MODEL,
    roomId: desk.roomId,
    x: desk.rect.x + desk.rect.w / 2,
    y: desk.rect.y + desk.rect.h / 2,
    label: `${desk.name} telefonu`,
    deskId: desk.id,
    vlanId: 50,
  };
  const withPhone: GuideStudio = { nodes: [...studio.nodes, phone], links: studio.links };
  const validation = validateLink(buildStudioState(withPhone.nodes, withPhone.links), sceneData, phone.uid, switchUid, ACCESS_CABLE);
  if (!validation.ok) return { ok: false, state, message: validation.reasonTr ?? 'Telefon bağlantısı doğrulanamadı.' };
  return writeGuideStudio(state, {
    nodes: withPhone.nodes,
    links: [...studio.links, { id: `link-${phone.uid}-${switchUid}`, fromUid: phone.uid, toUid: switchUid, cableType: ACCESS_CABLE, mode: 'access', vlanId: 50 }],
  });
}

export function addCoreUplink(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const studio = readGuideStudio(state);
  const center = roomCenter(sceneData, 'room-06');
  const coreNodes: GuideStudioNode[] = [
    { uid: CORE_UID, modelId: CORE_MODEL, roomId: 'room-06', x: center.x, y: center.y, label: 'Çekirdek anahtar' },
    { uid: 'fw-1', modelId: 'fw-secure-3105', roomId: 'room-06', x: center.x, y: center.y, label: 'Güvenlik duvarı' },
    { uid: 'wan-1', modelId: 'wan-isp-ont', roomId: 'room-06', x: center.x, y: center.y, label: 'WAN çıkışı' },
  ];
  const nodes = [...studio.nodes, ...coreNodes.filter(node => !studio.nodes.some(item => item.uid === node.uid))];
  const allVlanIds = DEFAULT_VLANS.map(vlan => vlan.id);
  const links = [...studio.links];
  for (const node of nodes.filter(item => item.modelId === ROOM_SWITCH_MODEL)) {
    if (!links.some(link => link.fromUid === node.uid && link.toUid === CORE_UID)) {
      links.push({ id: `uplink-${node.uid}-${CORE_UID}`, fromUid: node.uid, toUid: CORE_UID, cableType: TRUNK_CABLE, mode: 'trunk', vlanId: 40, allowedVlans: [...allVlanIds] });
    }
  }
  if (!links.some(link => link.fromUid === CORE_UID && link.toUid === 'fw-1')) {
    links.push({ id: 'uplink-core-fw', fromUid: CORE_UID, toUid: 'fw-1', cableType: TRUNK_CABLE, mode: 'trunk', vlanId: 40, allowedVlans: [...allVlanIds] });
  }
  if (!links.some(link => link.fromUid === 'fw-1' && link.toUid === 'wan-1')) {
    links.push({ id: 'uplink-fw-wan', fromUid: 'fw-1', toUid: 'wan-1', cableType: ACCESS_CABLE, mode: 'access', vlanId: 40 });
  }
  if (nodes.length === studio.nodes.length && links.length === studio.links.length) {
    return { ok: false, state, message: 'Çekirdek ve uplinkler zaten kurulu.' };
  }
  return writeGuideStudio(state, { nodes, links });
}

export function assignVlans(
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): { ok: boolean; state: CompanySimulationState; message: string } {
  const studio = readGuideStudio(state);
  const deskById = new Map(sceneData.desks.map(desk => [desk.id, desk]));
  const nodes = studio.nodes.map(node => {
    if (node.modelId === PHONE_MODEL) return { ...node, vlanId: 50 };
    if (node.modelId === DESKTOP_MODEL && node.deskId && deskById.has(node.deskId)) {
      return { ...node, vlanId: expectedVlanForDesk(deskById.get(node.deskId)!) };
    }
    return node;
  });
  const vlanByEndpoint = new Map(nodes.filter(node => node.vlanId !== undefined).map(node => [node.uid, node.vlanId!]));
  const links = studio.links.map(link => {
    if (link.mode === 'trunk') return link;
    const endpointVlan = vlanByEndpoint.get(link.fromUid) ?? vlanByEndpoint.get(link.toUid);
    return endpointVlan !== undefined ? { ...link, vlanId: endpointVlan } : link;
  });
  return writeGuideStudio(state, { nodes, links });
}

function fail(progress: GuideProgress, reason: string, action: NetworkGuideAttemptResult['action']): NetworkGuideAttemptResult {
  return { ok: false, progress, reason, action };
}

export function evaluateNetworkGuideAttempt(
  catalog: GuideCatalog,
  progress: GuideProgress,
  step: GuideStep,
  state: CompanySimulationState,
  sceneData: OfficeSceneData,
): NetworkGuideAttemptResult {
  if (progress.phase !== 'apply') {
    return fail(progress, 'Sonucu denemek için önce Uygula fazına geçin. Yerleştirme yapmak tek başına tamamlama değildir.', 'apply-phase');
  }
  const studio = readGuideStudio(state);
  const endpoints = studio.nodes.filter(node => node.modelId === DESKTOP_MODEL);
  const phones = studio.nodes.filter(node => node.modelId === PHONE_MODEL);
  const roomSwitches = studio.nodes.filter(node => node.modelId === ROOM_SWITCH_MODEL);
  const deskRooms = [...new Set(sceneData.desks.map(desk => desk.roomId))];

  if (step.id === 'network-endpoints-44') {
    const placed = new Set(endpoints.map(node => node.deskId));
    const missing = sceneData.desks.filter(desk => !placed.has(desk.id));
    if (missing.length) return fail(progress, `${missing.length} masada henüz masaüstü cihaz yok; tüm masalara yerleştirildiğinde adım tamamlanır.`, 'place-endpoints');
  } else if (step.id === 'network-cabling') {
    if (deskRooms.some(roomId => !roomSwitches.some(node => node.roomId === roomId))) {
      return fail(progress, 'Bazı odaların anahtarı yok; önce oda anahtarlarını ekleyin.', 'connect-cabling');
    }
    const unlinked = endpoints.filter(endpoint => !studio.links.some(link => (link.fromUid === endpoint.uid && link.toUid === `sw-${endpoint.roomId}`) || (link.toUid === endpoint.uid && link.fromUid === `sw-${endpoint.roomId}`)));
    if (unlinked.length) return fail(progress, `${unlinked.length} uç cihaz oda anahtarına bağlı değil.`, 'connect-cabling');
    const topology = evaluateTopology(buildStudioState(studio.nodes, studio.links), sceneData);
    const down = endpoints.filter(endpoint => topology.nodes[endpoint.uid]?.linkUp !== true);
    if (down.length) return fail(progress, `${down.length} ucun bağlantı durumu çalışmıyor; kablolamayı kontrol edin.`, 'connect-cabling');
  } else if (step.id === 'network-poe-wifi') {
    const aps = studio.nodes.filter(node => node.modelId === AP_MODEL);
    if (deskRooms.some(roomId => !aps.some(node => node.roomId === roomId))) {
      return fail(progress, 'Bazı odalarda erişim noktası yok; önce AP\'leri yerleştirin.', 'place-poe-wifi');
    }
    if (!phones.length) return fail(progress, 'Henüz IP telefon yerleştirilmedi; seçili masaya telefon yerleştirin.', 'place-poe-wifi');
    const topology = evaluateTopology(buildStudioState(studio.nodes, studio.links), sceneData);
    const downAp = aps.find(ap => topology.nodes[ap.uid]?.linkUp !== true || topology.nodes[ap.uid]?.powered !== true);
    if (downAp) return fail(progress, `${downAp.label} çalışmıyor; AP bağlantı ve PoE beslemesini kontrol edin.`, 'place-poe-wifi');
    const unpoweredPhone = phones.find(phone => topology.nodes[phone.uid]?.powered !== true);
    if (unpoweredPhone) return fail(progress, `${unpoweredPhone.label} enerjisiz görünüyor; PoE destekli oda anahtarına bağlı olduğundan emin olun.`, 'place-poe-wifi');
  } else if (step.id === 'network-uplink-vlan') {
    if (!studio.nodes.some(node => node.uid === CORE_UID)) {
      return fail(progress, 'Çekirdek anahtarı henüz kurulu değil.', 'build-uplink');
    }
    const unlinkedSwitches = roomSwitches.filter(switchNode => !studio.links.some(link => link.fromUid === switchNode.uid && link.toUid === CORE_UID));
    if (unlinkedSwitches.length) return fail(progress, `${unlinkedSwitches.length} oda anahtarının çekirdeğe uplinki yok.`, 'build-uplink');
    const deskById = new Map(sceneData.desks.map(desk => [desk.id, desk]));
    const wrongVlan = endpoints.filter(endpoint => endpoint.deskId && endpoint.vlanId !== expectedVlanForDesk(deskById.get(endpoint.deskId) ?? {}));
    if (wrongVlan.length) return fail(progress, `${wrongVlan.length} ucun VLAN ataması onaylı plana uymuyor; VLAN'ları atayın.`, 'assign-vlans');
  } else if (step.id === 'network-ip-dhcp') {
    const topology = buildStudioState(studio.nodes, studio.links);
    const evaluated = evaluateTopology(topology, sceneData);
    // Kanıt, her ucun ATANDIĞI VLAN'ın alt ağından adres ve o VLAN'ın geçidini
    // aldığını motor sonucuyla doğrular (buildStudioState VLAN alanlarını taşır).
    const deskById = new Map(sceneData.desks.map(desk => [desk.id, desk]));
    const bad = endpoints.filter(endpoint => {
      const summary = evaluated.nodes[endpoint.uid];
      const expected = expectedAddressingForVlan(expectedVlanForDesk(deskById.get(endpoint.deskId ?? '') ?? {}));
      return !summary?.ip || !expected || summary.subnet !== expected.subnet || summary.gateway !== expected.gateway;
    });
    if (bad.length) {
      const missingIp = endpoints.some(endpoint => !evaluated.nodes[endpoint.uid]?.ip);
      return fail(
        progress,
        `${bad.length} ucun IP/maske/ağ geçidi onaylı plana uymuyor; ${missingIp ? 'uplinkleri kontrol edin.' : 'VLAN atamalarını kontrol edin.'}`,
        missingIp ? 'build-uplink' : 'assign-vlans',
      );
    }
  } else if (step.id === 'network-packet') {
    const topology = evaluateTopology(buildStudioState(studio.nodes, studio.links), sceneData);
    const first = [...endpoints].sort((a, b) => a.uid.localeCompare(b.uid))[0];
    if (!first) return fail(progress, 'Paket denemesi için yerleştirilmiş uç cihaz yok.', 'place-endpoints');
    const path = findPacketPath(topology, studio.links, first.uid, CORE_UID);
    if (!path.reachable) return fail(progress, `${first.label} ucundan çekirdeğe çalışır yol bulunamadı; bağlantı ve enerjiyi kontrol edin.`, 'connect-cabling');
  }

  const evidence = {
    stepId: step.id,
    checkId: step.successCriterion.checkId,
    result: createCheckEvaluation(state, 'network', step.successCriterion.checkId, 'passed'),
  };
  const completion = completeGuideStep(progress, catalog, evidence, state);
  if (completion.ok) {
    return { ok: true, progress: completion.progress, reason: 'Beklenen sonuç gözlendi. Adım tamamlandı.', action: null };
  }
  return { ok: false, progress: completion.progress, reason: completion.message ?? 'Kanıt doğrulanmadı.', action: 'focus-search' };
}
