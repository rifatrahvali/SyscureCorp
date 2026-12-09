import { describe, expect, it } from 'vitest';
import { createInitialSimulation } from '../../src/core/company-contract';
import { createGuideProgress } from '../../src/guide/guide-contract';
import { guideCatalog } from '../../src/guide/guide-catalog';
import {
  connectSliceDevice,
  evaluateNetworkSliceAttempt,
  placeSliceDevice,
  readSliceState,
  SLICE_SWITCH_UID,
} from '../../src/modules/network/network-slice';
import sceneData from '../../src/scene/generated/office-scene.json';

const step = guideCatalog.steps[1];
const baseProgress = { ...createGuideProgress(guideCatalog), completedStepIds: [guideCatalog.steps[0].id] };
const applyProgress = { ...baseProgress, phase: 'apply' as const, activeStepId: step.id };

describe('sınırlı ağ dilimi adaptörü (APP-06.3)', () => {
  it('cihazı seçili masaya yerleştirir ve ortak durumda tutar', () => {
    const initial = createInitialSimulation('test-ref');
    const placed = placeSliceDevice(initial, sceneData, 'P029');
    expect(placed.ok).toBe(true);
    expect(placed.device?.deskId).toBe('P029');
    expect(readSliceState(placed.state).devices).toHaveLength(1);
    expect(readSliceState(placed.state).devices[0].personName).toBe('Levent Özer');
    // Aynı masaya ikinci cihaz reddedilir.
    expect(placeSliceDevice(placed.state, sceneData, 'P029').ok).toBe(false);
  });

  it('motor doğrulamasıyla anahtara bağlar; bağlantısız deneme tamamlamaz', () => {
    const placed = placeSliceDevice(createInitialSimulation('test-ref'), sceneData, 'P029');
    expect(placed.ok).toBe(true);
    const unlinked = evaluateNetworkSliceAttempt(guideCatalog, applyProgress, step, placed.state, sceneData);
    expect(unlinked.ok).toBe(false);
    expect(unlinked.action).toBe('connect-switch');
    expect(unlinked.progress).toEqual(applyProgress);

    const connected = connectSliceDevice(placed.state, sceneData);
    expect(connected.ok).toBe(true);
    expect(connected.link?.toUid).toBe(SLICE_SWITCH_UID);
    const done = evaluateNetworkSliceAttempt(guideCatalog, applyProgress, step, connected.state, sceneData);
    expect(done.ok).toBe(true);
    expect(done.progress.completedStepIds).toContain(step.id);
  });

  it('Öğren fazı ve cihazsız durum tamamlamaz; ilk eylemler ayrıdır', () => {
    const initial = createInitialSimulation('test-ref');
    const learnPlaced = placeSliceDevice(initial, sceneData, 'P001');
    expect(learnPlaced.ok).toBe(true);
    const learnConnected = connectSliceDevice(learnPlaced.state, sceneData);
    expect(learnConnected.ok).toBe(true);
    const learnResult = evaluateNetworkSliceAttempt(guideCatalog, baseProgress, step, learnConnected.state, sceneData);
    expect(learnResult.ok).toBe(false);
    expect(learnResult.action).toBe('apply-phase');

    const noDevice = evaluateNetworkSliceAttempt(guideCatalog, applyProgress, step, initial, sceneData);
    expect(noDevice.ok).toBe(false);
    expect(noDevice.action).toBe('place-device');
  });
});
