import { describe, expect, it } from 'vitest';
import { createInitialSimulation } from '../../src/core/company-contract';
import { createGuideProgress } from '../../src/guide/guide-contract';
import { guideCatalog } from '../../src/guide/guide-catalog';
import {
  addCoreUplink,
  addRoomSwitches,
  assignVlans,
  connectEndpointsToRoomSwitches,
  evaluateNetworkGuideAttempt,
  expectedAddressingForVlan,
  placeAllEndpoints,
  placeAccessPoints,
  placePhoneOnDesk,
  readGuideStudio,
} from '../../src/modules/network/network-guide';
import sceneData from '../../src/scene/generated/office-scene.json';

function progressAt(stepId: string, completed: string[]) {
  return { ...createGuideProgress(guideCatalog), activeStepId: stepId, phase: 'apply' as const, completedStepIds: completed };
}

describe('ağ rehberi adımları (APP-07.2)', () => {
  it('boş topoloji, eksik kablo ve eksik trunk tamamlamaz; toplu akış sona kadar ilerler', () => {
    const orientationDone = ['workspace-orientation-1', 'network-slice-1'];
    let state = createInitialSimulation('test-ref');

    // Boş topoloji: endpoints denemesi neden + ilk eylemle reddedilir.
    const endpointsStep = guideCatalog.steps.find(step => step.id === 'network-endpoints-44')!;
    const emptyAttempt = evaluateNetworkGuideAttempt(guideCatalog, progressAt('network-endpoints-44', orientationDone), endpointsStep, state, sceneData);
    expect(emptyAttempt.ok).toBe(false);
    expect(emptyAttempt.action).toBe('place-endpoints');

    const placed = placeAllEndpoints(state, sceneData);
    expect(placed.ok).toBe(true);
    state = placed.state;
    expect(readGuideStudio(state).nodes.filter(node => node.modelId === 'ep-desktop')).toHaveLength(44);
    expect(evaluateNetworkGuideAttempt(guideCatalog, progressAt('network-endpoints-44', orientationDone), endpointsStep, state, sceneData).ok).toBe(true);

    const cablingStep = guideCatalog.steps.find(step => step.id === 'network-cabling')!;
    const unlinked = evaluateNetworkGuideAttempt(guideCatalog, progressAt('network-cabling', [...orientationDone, 'network-endpoints-44']), cablingStep, state, sceneData);
    expect(unlinked.ok).toBe(false);
    expect(unlinked.action).toBe('connect-cabling');

    const switches = addRoomSwitches(state, sceneData);
    expect(switches.ok).toBe(true);
    state = switches.state;
    const connected = connectEndpointsToRoomSwitches(state, sceneData);
    expect(connected.ok, connected.message).toBe(true);
    state = connected.state;
    expect(evaluateNetworkGuideAttempt(guideCatalog, progressAt('network-cabling', [...orientationDone, 'network-endpoints-44']), cablingStep, state, sceneData).ok).toBe(true);

    const poeStep = guideCatalog.steps.find(step => step.id === 'network-poe-wifi')!;
    const noPoe = progressAt('network-poe-wifi', [...orientationDone, 'network-endpoints-44', 'network-cabling']);
    expect(evaluateNetworkGuideAttempt(guideCatalog, noPoe, poeStep, state, sceneData).ok).toBe(false);
    const aps = placeAccessPoints(state, sceneData);
    expect(aps.ok).toBe(true);
    state = aps.state;
    const phone = placePhoneOnDesk(state, sceneData, 'P029');
    expect(phone.ok, phone.message).toBe(true);
    state = phone.state;
    expect(evaluateNetworkGuideAttempt(guideCatalog, noPoe, poeStep, state, sceneData).ok).toBe(true);

    const uplinkStep = guideCatalog.steps.find(step => step.id === 'network-uplink-vlan')!;
    const noUplink = progressAt('network-uplink-vlan', [...orientationDone, 'network-endpoints-44', 'network-cabling', 'network-poe-wifi']);
    expect(evaluateNetworkGuideAttempt(guideCatalog, noUplink, uplinkStep, state, sceneData).ok).toBe(false);
    const uplink = addCoreUplink(state, sceneData);
    expect(uplink.ok).toBe(true);
    state = uplink.state;
    const vlans = assignVlans(state, sceneData);
    expect(vlans.ok).toBe(true);
    state = vlans.state;
    expect(evaluateNetworkGuideAttempt(guideCatalog, noUplink, uplinkStep, state, sceneData).ok).toBe(true);

    const ipStep = guideCatalog.steps.find(step => step.id === 'network-ip-dhcp')!;
    const ipProgress = progressAt('network-ip-dhcp', [...orientationDone, 'network-endpoints-44', 'network-cabling', 'network-poe-wifi', 'network-uplink-vlan']);
    expect(evaluateNetworkGuideAttempt(guideCatalog, ipProgress, ipStep, state, sceneData).ok).toBe(true);

    const packetStep = guideCatalog.steps.find(step => step.id === 'network-packet')!;
    const packetProgress = progressAt('network-packet', [...orientationDone, 'network-endpoints-44', 'network-cabling', 'network-poe-wifi', 'network-uplink-vlan', 'network-ip-dhcp']);
    expect(evaluateNetworkGuideAttempt(guideCatalog, packetProgress, packetStep, state, sceneData).ok).toBe(true);
  });

  it('beklenen adresleme onaylı plandaki VLAN alt ağını ve geçidi verir', () => {
    expect(expectedAddressingForVlan(40)).toMatchObject({ subnet: '10.10.40.0/27', gateway: '10.10.40.1', mask: '255.255.255.224' });
    expect(expectedAddressingForVlan(99)?.subnet).toBe('10.10.99.0/26');
    expect(expectedAddressingForVlan(1234)).toBeNull();
  });
});
