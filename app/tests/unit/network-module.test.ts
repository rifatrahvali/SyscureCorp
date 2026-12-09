import { describe, expect, it } from 'vitest';
import { buildReferenceStarterState, evaluateNetworkState, HARDWARE_CATALOG, simulatePacket, validateLinkCandidate } from '../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js';
import { fitsPoeBudget, getDeviceModel, listDeviceModels, poeDrawFor, totalPoeDraw } from '../../src/modules/network/hardware';
import { allocateAddress, findPacketPath, isGatewayReachable, summarizeConnections } from '../../src/modules/network/network-contract';
import { buildStudioState, evaluateTopology, validateLink } from '../../src/modules/network/topology';
import sceneData from '../../src/scene/generated/office-scene.json';

const ep = { uid: 'ep-1', modelId: 'ep-desktop', roomId: 'room-11', x: 1070, y: 400, label: 'PC' };
const laptop = { uid: 'ep-2', modelId: 'ep-laptop', roomId: 'room-11', x: 1100, y: 400, label: 'Laptop' };
const accessSwitch = { uid: 'sw-access-1', modelId: 'sw-c9200l-48p', roomId: 'room-06', x: 1874, y: 154, label: 'Access-SW-01' };

describe('donanım kataloğu ayrımı (APP-07.1.1)', () => {
  it('tüm motor modelleri yapısal alanlarıyla birebir eşlenir; ders metni taşınmaz', () => {
    const models = listDeviceModels();
    expect(models).toHaveLength(Object.keys(HARDWARE_CATALOG).length);
    const catalog = HARDWARE_CATALOG as unknown as Record<string, { category: string; ports?: number; uplinkPorts?: number; poeBudgetW?: number; poeDrawW?: number }>;
    for (const model of models) {
      const raw = catalog[model.id]!;
      expect(model.category).toBe(raw.category);
      expect(model.totalPorts).toBe((raw.ports ?? 0) + (raw.uplinkPorts ?? 0));
      expect(model.poeBudgetW).toBe(raw.poeBudgetW ?? 0);
      expect(model.poeDrawW).toBe(raw.poeDrawW ?? 0);
      expect(Object.keys(model).some(key => key.endsWith('Tr'))).toBe(false);
    }
  });

  it('PoE bütçe hesabı katalog değerleriyle uyumludur', () => {
    const apModel = getDeviceModel('ap-c9120')!;
    expect(poeDrawFor('ap-c9120')).toBe(apModel.poeDrawW);
    expect(totalPoeDraw(['ap-c9120', 'ep-desktop'])).toBe(apModel.poeDrawW + poeDrawFor('ep-desktop'));
    const poeSwitch = listDeviceModels().find(model => model.poeBudgetW > 0)!;
    expect(fitsPoeBudget(poeSwitch.id, ['ap-c9120'])).toBe(apModel.poeDrawW <= poeSwitch.poeBudgetW);
    expect(fitsPoeBudget(poeSwitch.id, Array(100).fill('ap-c9120'))).toBe(false);
  });
});

describe('topoloji kuralları karşılaştırması (APP-07.1.1)', () => {
  it('bağlantı doğrulama sonuçları motordaki karşılıklarıyla aynıdır', () => {
    const studio = buildStudioState([ep, laptop, accessSwitch], []);
    const cases: Array<[string, string, string]> = [
      ['ep-1', 'sw-access-1', 'cat6'],
      ['ep-1', 'ep-2', 'cat6'],
      ['ep-1', 'ep-1', 'cat6'],
      ['ep-1', 'sw-access-1', 'om4'],
      ['ep-1', 'sw-access-1', 'fiber-koaksiyel'],
    ];
    for (const [from, to, cable] of cases) {
      const viaModule = validateLink(studio, sceneData, from, to, cable);
      const viaEngine = validateLinkCandidate(studio, sceneData, from, to, cable) as { ok: boolean; reasonTr?: string };
      expect(viaModule.ok, `${from}->${to} ${cable}`).toBe(viaEngine.ok);
      expect(viaModule.reasonTr).toBe(viaEngine.reasonTr);
    }
  });

  it('topoloji değerlendirmesi referans durumda motor metriğinin özetini korur', () => {
    const reference = buildReferenceStarterState(sceneData, 'guided-demo') as Parameters<typeof evaluateNetworkState>[0];
    const engineResult = evaluateNetworkState(reference, sceneData) as unknown as { metrics: Record<string, unknown>; nodeEval: Record<string, { ip: string | null }> };
    const summary = evaluateTopology(reference as never, sceneData);
    expect(summary.metrics.totalNodes).toBe(engineResult.metrics.totalNodes);
    expect(summary.metrics.endpointCount).toBe(engineResult.metrics.endpointCount);
    expect(summary.metrics.activeIpCount).toBe(engineResult.metrics.activeIpCount);
    const firstEndpoint = Object.values(engineResult.nodeEval).find(node => node.ip);
    if (firstEndpoint) {
      const uid = Object.keys(engineResult.nodeEval).find(key => engineResult.nodeEval[key] === firstEndpoint)!;
      expect(summary.nodes[uid]?.ip).toBe(firstEndpoint.ip);
    }
  });
});

describe('ortak sözleşme çıktıları (APP-07.1.3)', () => {
  it('bağlantı özeti IP/ağ geçidi taşır; paket yolu erişilebilirliği gösterir', () => {
    // Referans topoloji DHCP/VLAN atamasını içerir; sözleşme özeti onu yansıtır.
    const reference = buildReferenceStarterState(sceneData, 'guided-demo') as unknown as { links: Array<Record<string, unknown>> };
    const links = reference.links.map(link => ({
      fromUid: String(link.fromUid),
      toUid: String(link.toUid),
      cableType: String(link.cableType),
    }));
    const topology = evaluateTopology(reference as never, sceneData);
    const summaries = summarizeConnections(topology, links);
    const withIp = summaries.find(summary => summary.ip && summary.gateway);
    expect(withIp).toBeTruthy();
    expect(withIp!.linkUp).toBe(true);
    expect(isGatewayReachable(withIp!)).toBe(true);
    expect(withIp!.peerUid).toBeTruthy();
    const path = findPacketPath(topology, links, withIp!.deviceUid, withIp!.peerUid!);
    expect(path.reachable).toBe(true);
    expect(path.hops).toBe(1);
    expect(findPacketPath(topology, [], withIp!.deviceUid, withIp!.peerUid!).reachable).toBe(false);
    expect(isGatewayReachable({ ...withIp!, gateway: null })).toBe(false);
    expect(isGatewayReachable({ ...withIp!, linkUp: false })).toBe(false);
    expect(findPacketPath(topology, links, 'yok-cihaz', withIp!.peerUid!).reachable).toBe(false);
    expect(findPacketPath(topology, links, withIp!.deviceUid, withIp!.deviceUid)).toEqual({ reachable: true, path: [withIp!.deviceUid], hops: 0 });
  });

  it('enerji alamayan cihaza paket yolu erişilebilir demez (APP-07.1.3 regresyonu)', () => {
    // IP telefon, PoE bütçesi olmayan anahtara Cat6 ile bağlı: kablo var, enerji yok.
    const phone = { uid: 'phone-1', modelId: 'ep-voip', roomId: 'room-11', x: 1070, y: 400, label: 'IP Telefon' };
    const drySwitch = { uid: 'sw-nonpoe', modelId: 'sw-c1200-24t', roomId: 'room-06', x: 1874, y: 154, label: 'Anahtar (PoE yok)' };
    const links = [{ fromUid: 'phone-1', toUid: 'sw-nonpoe', cableType: 'cat6' }];
    const studio = buildStudioState([phone, drySwitch], links);
    const topology = evaluateTopology(studio, sceneData);
    expect(topology.nodes['phone-1']?.powered).toBe(false);

    const enginePacket = simulatePacket(studio, sceneData, evaluateNetworkState(studio, sceneData), { srcUid: 'phone-1', dstTarget: 'sw-nonpoe' }) as { ok: boolean };
    expect(enginePacket.ok).toBe(false);
    const contractPath = findPacketPath(topology, links, 'phone-1', 'sw-nonpoe');
    expect(contractPath.reachable).toBe(false);
    expect(contractPath.path).toEqual(['phone-1', 'sw-nonpoe']);
  });

  it('IP atama ağ geçidini ve alınmış adresleri atlar; havuz bitince durur', () => {
    expect(allocateAddress('192.168.10.0/24', []).ip).toBe('192.168.10.2');
    expect(allocateAddress('192.168.10.0/24', ['192.168.10.2']).ip).toBe('192.168.10.3');
    expect(allocateAddress('192.168.10.0/24', []).gateway).toBe('192.168.10.1');
    expect(allocateAddress('192.168.10.0/30', ['192.168.10.2']).ok).toBe(false);
    expect(allocateAddress('bozuk', []).ok).toBe(false);
  });
});
