import { describe, expect, it } from 'vitest';
import { createInitialSimulation, createCheckEvaluation, applyModuleAction, MODULE_NAMES } from '../../src/core/company-contract';
import { createGuideProgress, completeGuideStep, evaluateGuideStep, validateGuideCatalog, validateGuideProgress, type GuideCatalog } from '../../src/guide/guide-contract';

const step = (id: string, prerequisites: string[] = []) => ({ id, title: `Ders ${id}`, module: 'network' as const, goal: 'sentetik cihaz öğrenimi', prerequisites, explanation: 'Açıklama', instruction: 'Uygula', expectedResult: 'Sonuç', help: 'Yardım', successCriterion: { checkId: `check-${id}` } });
const catalog: GuideCatalog = { revision: 'guide-1', steps: [step('network-1'), step('network-2', ['network-1'])] };

describe('guide contract', () => {
  it('creates first-step learn progress and validates a catalog', () => {
    expect(validateGuideCatalog(catalog)).toEqual([]);
    expect(createGuideProgress(catalog)).toEqual({ activeStepId: 'network-1', phase: 'learn', completedStepIds: [] });
  });
  it('rejects duplicate, broken and cyclic dependencies', () => {
    expect(validateGuideCatalog({ revision: 'x', steps: [step('a', ['missing']), step('a')] })).toEqual(expect.arrayContaining(['Adım kimliği yineleniyor: a', 'Önkoşul bulunamadı: a/missing']));
    expect(validateGuideCatalog({ revision: 'x', steps: [step('a', ['b']), step('b', ['a'])] })).toEqual(expect.arrayContaining(['Önkoşul bağımlılık döngüsü: a']));
  });
  it('requires known unique completed prerequisites', () => {
    expect(validateGuideProgress({ activeStepId: 'network-2', phase: 'learn', completedStepIds: [] }, catalog)).toContain('Aktif adımın önkoşulu tamamlanmamış: network-1');
    expect(validateGuideProgress({ activeStepId: 'network-1', phase: 'learn', completedStepIds: ['network-1', 'network-1', 'unknown'] }, catalog)).toEqual(expect.arrayContaining(['Tamamlanan adım yineleniyor: network-1', 'Tamamlanan adım bulunamadı: unknown']));
  });
  it('rejects empty learning fields and incomplete completion history', () => {
    expect(validateGuideCatalog({ revision: '', steps: [] }).length).toBeGreaterThan(0);
    for (const key of ['goal', 'explanation', 'instruction', 'expectedResult', 'help'] as const) {
      expect(validateGuideCatalog({ ...catalog, steps: [{ ...catalog.steps[0], [key]: ' ' }] }).length).toBeGreaterThan(0);
    }
    expect(validateGuideProgress({ activeStepId: 'network-1', phase: 'learn', completedStepIds: ['network-2'] }, catalog)).toContain('Tamamlanan adımın önkoşulu eksik: network-2/network-1');
    expect(() => createGuideProgress({ revision: 'empty', steps: [] })).toThrow();
  });
  it('selects a prerequisite-free start and does not equate browsing with evidence', () => {
    const reversed = { ...catalog, steps: [...catalog.steps].reverse() };
    const progress = createGuideProgress(reversed);
    expect(progress.activeStepId).toBe('network-1');
    expect(validateGuideProgress({ ...progress, phase: 'apply' }, reversed)).toEqual([]);
    expect(evaluateGuideStep(catalog.steps[0], undefined, createInitialSimulation('sample'))).toBe(false);
  });
  it.each(MODULE_NAMES)('%s: işlem uygulamak ders başarısı değildir', module => {
    const state = createInitialSimulation('sample');
    const target = { ...step('sample'), module };
    const action = applyModuleAction(state, { type: `${module}.merge`, module, payload: {} });
    expect(action.result.ok).toBe(true);
    expect(evaluateGuideStep(target, { stepId: target.id, checkId: target.successCriterion.checkId, result: action.result as never }, action.state)).toBe(false);
  });
  it('başarılı ağ kanıtı servis/DNS adımını tamamlamaz', () => {
    const state = createInitialSimulation('sample');
    const serviceStep = { ...step('service-check'), module: 'systems' as const };
    const evidence = { stepId: serviceStep.id, checkId: serviceStep.successCriterion.checkId, result: createCheckEvaluation(state, 'network', serviceStep.successCriterion.checkId, 'passed') };
    expect(evaluateGuideStep(serviceStep, evidence, state)).toBe(false);
    expect(evaluateGuideStep(serviceStep, { ...evidence, result: createCheckEvaluation(state, 'systems', 'check-service-check', 'failed') }, state)).toBe(false);
  });
  it('yalnız güncel ölçüt kanıtı aktif Uygula adımını tamamlar', () => {
    const state = createInitialSimulation('company-1');
    const learn = createGuideProgress(catalog);
    const progress = { ...learn, phase: 'apply' as const };
    const evidence = { stepId: 'network-1', checkId: 'check-network-1', result: createCheckEvaluation(state, 'network', 'check-network-1', 'passed') };
    expect(completeGuideStep(learn, catalog, evidence, state).ok).toBe(false);
    expect(completeGuideStep(progress, catalog, null, state).progress).toBe(progress);
    const completed = completeGuideStep(progress, catalog, evidence, state);
    expect(completed.ok).toBe(true);
    expect(completed.progress.completedStepIds).toEqual(['network-1']);
    expect(progress.completedStepIds).toEqual([]);
  });
  it('accepts only current matching module evidence', () => {
    const state = createInitialSimulation('company-1');
    const result = createCheckEvaluation(state, 'network', 'check-network-1', 'passed');
    const evidence = { stepId: 'network-1', checkId: 'check-network-1', result };
    expect(evaluateGuideStep(catalog.steps[0], evidence, state)).toBe(true);
    expect(evaluateGuideStep(catalog.steps[0], { ...evidence, result: { ...result, checkId: 'other-check' } }, state)).toBe(false);
    const changed = applyModuleAction(state, { type: 'systems.merge', module: 'systems', payload: {} }).state;
    expect(evaluateGuideStep(catalog.steps[0], evidence, changed)).toBe(false);
    expect(evaluateGuideStep(catalog.steps[0], { ...evidence, result: createCheckEvaluation(state, 'systems', 'check-network-1', 'passed') }, state)).toBe(false);
    expect(evaluateGuideStep(catalog.steps[0], null, state)).toBe(false);
    expect(evaluateGuideStep(catalog.steps[0], { ...evidence, checkId: 'wrong' }, state)).toBe(false);
    expect(evaluateGuideStep(catalog.steps[0], { ...evidence, result: { ...result, status: 'failed' } }, state)).toBe(false);
    expect(evaluateGuideStep(catalog.steps[0], { ...evidence, result: { ...result, referenceRevision: 'old' } }, state)).toBe(false);
  });
});
