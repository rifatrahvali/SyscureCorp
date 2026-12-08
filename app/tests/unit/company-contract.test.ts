import { describe, expect, it } from 'vitest';
import {
  MODULE_NAMES, applyModuleAction, createInitialSimulation, validateCompanyReference,
  summarizeEvaluation, isEvaluationCurrent, createModuleEvaluation,
  type CompanyReference, type ModuleEvaluation, type ModuleName, type CompanyAction,
} from '../../src/core/company-contract';
import { companyReference, companyReferenceRevision } from '../../src/core/company-reference';

const reference: CompanyReference = {
  people: [{ id: 'sample-person', name: 'Örnek kişi', unitCode: 'sample-unit' }],
  units: [{ code: 'sample-unit', name: 'Örnek birim' }],
  rooms: [{ id: 'sample-room', name: 'Örnek oda', unitCodes: ['sample-unit'] }],
  desks: [{ id: 'sample-desk', roomId: 'sample-room', personId: 'sample-person' }],
  fixtures: [{ id: 'sample-fixture', kind: 'table', roomId: 'sample-room' }],
};

describe('ortak şirket sözleşmesi', () => {
  it('gerçek kaynaktan üretilmiş referans sözleşmeye uyar', () => {
    expect(validateCompanyReference(companyReference)).toEqual([]);
    expect(createInitialSimulation(companyReferenceRevision).referenceRevision).toBe(companyReferenceRevision);
  });
  it('eksik ilişkileri, boş kimliği ve yinelenen birim/masa kimliğini reddeder', () => {
    expect(validateCompanyReference(reference)).toEqual([]);
    expect(validateCompanyReference({ ...reference, desks: [{ ...reference.desks[0], roomId: 'missing' }, reference.desks[0]] }).length).toBeGreaterThan(0);
    expect(validateCompanyReference({ ...reference, units: [...reference.units, ...reference.units] }).length).toBeGreaterThan(0);
    expect(validateCompanyReference({ ...reference, rooms: [{ ...reference.rooms[0], id: ' ' }] }).length).toBeGreaterThan(0);
    expect(validateCompanyReference({ ...reference, desks: [] }).length).toBeGreaterThan(0);
  });
  it.each(MODULE_NAMES)('%s değişikliği diğer altı modülün durumunu korur', module => {
    let state = createInitialSimulation('sample-reference');
    for (const name of MODULE_NAMES) state = applyModuleAction(state, { type: `${name}.merge`, module: name, payload: { retained: name } }).state;
    const before = structuredClone(state);
    const updated = applyModuleAction(state, { type: `${module}.merge`, module, payload: { changed: true } });
    expect(updated.result.ok).toBe(true);
    expect(state).toEqual(before);
    expect(updated.state.modules[module].revision).toBe(2);
    for (const other of MODULE_NAMES.filter(name => name !== module)) expect(updated.state.modules[other]).toBe(state.modules[other]);
  });
  it('dış payload sonradan değişirse uygulanmış durum değişmez', () => {
    const payload = { device: { label: 'örnek' } };
    const state = applyModuleAction(createInitialSimulation('sample'), { type: 'network.merge', module: 'network', payload }).state;
    payload.device.label = 'değişti';
    expect(state.modules.network.values.device).toEqual({ label: 'örnek' });
  });
  it.each([null, [], 3, new Map(), { bad: () => true }])('geçersiz payload durumu bozmaz: %s', payload => {
    const state = createInitialSimulation('sample');
    const outcome = applyModuleAction(state, { type: 'network.merge', module: 'network', payload });
    expect(outcome.result.ok).toBe(false);
    expect(outcome.state).toBe(state);
  });
  it('desteklenmeyen işlem veya modül ve başka modülün işlemi reddedilir', () => {
    const state = createInitialSimulation('sample');
    const actions = [
      { type: 'systems.merge', module: 'network', payload: {} },
      { type: 'network.unknown', module: 'network', payload: {} },
      { type: 'unknown.merge', module: 'unknown', payload: {} },
    ] as unknown as CompanyAction[];
    for (const action of actions) {
      const result = applyModuleAction(state, action);
      expect(result.result.ok).toBe(false);
      expect(result.state).toBe(state);
    }
  });
  it('boş, eski veya yanlış modüle ait değerlendirme başarı sayılmaz', () => {
    const initial = createInitialSimulation('sample');
    expect(summarizeEvaluation(initial, {}).completed).toBe(false);
    const results = Object.fromEntries(MODULE_NAMES.map(module => [module, createModuleEvaluation(initial, module, 'passed')])) as Record<ModuleName, ModuleEvaluation>;
    expect(summarizeEvaluation(initial, results).completed).toBe(true);
    expect(summarizeEvaluation(initial, { ...results, network: { ...results.network, module: 'systems' } }).completed).toBe(false);
    const changed = applyModuleAction(initial, { type: 'network.merge', module: 'network', payload: {} }).state;
    expect(summarizeEvaluation(changed, results).completed).toBe(false);
    const onlyNetworkRefreshed = { ...results, network: createModuleEvaluation(changed, 'network', 'passed') };
    expect(summarizeEvaluation(changed, onlyNetworkRefreshed).completed).toBe(false);
    const allRefreshed = Object.fromEntries(MODULE_NAMES.map(module => [module, createModuleEvaluation(changed, module, 'passed')]));
    expect(summarizeEvaluation(changed, allRefreshed).completed).toBe(true);
  });
  it('en yüksek revizyon değişmese bile bağımlı değerlendirme eskir', () => {
    let state = createInitialSimulation('sample');
    for (let i = 0; i < 3; i++) state = applyModuleAction(state, { type: 'network.merge', module: 'network', payload: {} }).state;
    const evaluation = summarizeEvaluation(state, {});
    expect(isEvaluationCurrent(state, evaluation)).toBe(true);
    state = applyModuleAction(state, { type: 'systems.merge', module: 'systems', payload: {} }).state;
    expect(isEvaluationCurrent(state, evaluation)).toBe(false);
    expect(isEvaluationCurrent({ ...state, referenceRevision: 'different' }, summarizeEvaluation(state, {}))).toBe(false);
  });
});
