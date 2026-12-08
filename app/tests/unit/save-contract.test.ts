import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { applyModuleAction, createInitialSimulation, MODULE_NAMES } from '../../src/core/company-contract';
import { companyReference, companyReferenceRevision } from '../../src/core/company-reference';
import { createGuideProgress, type GuideCatalog } from '../../src/guide/guide-contract';
import { createSaveRecord, readSaveRecord, type SaveContext, type SaveRecord } from '../../src/storage/save-contract';

const catalog: GuideCatalog = { revision: 'sample-guide-v1', steps: [{
  id: 'sample-step', title: 'Örnek görev', module: 'network', goal: 'İşlem sonucunu gözle', prerequisites: [],
  explanation: 'Örnek şirket nesnesiyle kavramı incele.', instruction: 'Örnek işlemi uygula.',
  expectedResult: 'Değişikliği gözle.', help: 'İşlemin sonucunu tekrar kontrol et.', successCriterion: { checkId: 'sample-check' },
}] };
const context: SaveContext = { reference: companyReference, referenceRevision: companyReferenceRevision, catalog };
function sampleRecord(): SaveRecord {
  let company = createInitialSimulation(companyReferenceRevision);
  company = applyModuleAction(company, { type: 'network.merge', module: 'network', payload: { nodes: [{ uid: 'example-device', roomId: companyReference.rooms[0].id }], links: ['example-link'] } }).state;
  company = applyModuleAction(company, { type: 'systems.merge', module: 'systems', payload: { service: { name: 'örnek', enabled: true } } }).state;
  const outcome = createSaveRecord(company, { ...createGuideProgress(catalog), phase: 'apply' }, context);
  if (!outcome.ok) throw new Error(outcome.message);
  return outcome.record;
}

describe('birleşik şirket/rehber kayıt sözleşmesi', () => {
  it.each([new Date(), new Map(), undefined, NaN, Infinity])('kayıt dışı değer işlemi başarılı gösterilmeden reddedilir: %s', data => {
    const company = createInitialSimulation(companyReferenceRevision);
    const outcome = applyModuleAction(company, { type: 'network.merge', module: 'network', payload: { data } });
    expect(outcome.result.ok).toBe(false);
    expect(outcome.state).toBe(company);
    expect(createSaveRecord(outcome.state, createGuideProgress(catalog), context).ok).toBe(true);
  });
  it('derinlik sınırında kabul edilen her işlemden sonra kayıt da üretilebilir', () => {
    const company = createInitialSimulation(companyReferenceRevision);
    let payload: Record<string, unknown> = { value: 'leaf' };
    let accepted = 0;
    let rejected = 0;
    for (let depth = 0; depth < 70; depth++) {
      payload = { nested: payload };
      const action = applyModuleAction(company, { type: 'network.merge', module: 'network', payload });
      if (action.result.ok) {
        accepted++;
        expect(createSaveRecord(action.state, createGuideProgress(catalog), context).ok).toBe(true);
      } else rejected++;
    }
    expect(accepted).toBeGreaterThan(0);
    expect(rejected).toBeGreaterThan(0);
  });
  it('yedi modülün başarılı JSON işlemlerinden sonra birleşik kayıt üretilebilir', () => {
    let company = createInitialSimulation(companyReferenceRevision);
    for (const module of MODULE_NAMES) {
      const outcome = applyModuleAction(company, { type: `${module}.merge`, module, payload: { nested: { items: ['örnek', 2, true, null] } } });
      expect(outcome.result.ok).toBe(true);
      company = outcome.state;
    }
    expect(createSaveRecord(company, createGuideProgress(catalog), context).ok).toBe(true);
  });
  it('JSON gidiş dönüşünde tüm şirket alanlarını, revizyonları ve aktif adım/fazı korur', () => {
    const original = sampleRecord();
    const restored = readSaveRecord(JSON.stringify(original), context);
    expect(restored.ok).toBe(true);
    if (restored.ok) {
      expect(restored.record).toEqual(original);
      expect(restored.record.guide.phase).toBe('apply');
      expect(restored.record.company.modules.systems.values).toEqual({ service: { name: 'örnek', enabled: true } });
    }
  });
  it('aday kayıt kaynak nesneden ayrıdır ve sonradan değişiklik yapmaz', () => {
    const input = sampleRecord();
    const restored = readSaveRecord(input, context);
    expect(restored.ok).toBe(true);
    if (restored.ok) expect(restored.record.company.modules.network.values).not.toBe(input.company.modules.network.values);
    expect(readSaveRecord({ ...input, version: 999 }, context)).toMatchObject({ ok: false, code: 'unsupported-version' });
    expect(input).toEqual(sampleRecord());
  });
  it.each([null, [], '{', {}, { format: 'other' }])('bozuk biçimi reddeder: %s', input => {
    expect(readSaveRecord(input, context)).toMatchObject({ ok: false, code: 'invalid' });
  });
  it('eski ham ve dışa aktarma zarfını yeni kayıt gibi uygulamaz', () => {
    const legacy = JSON.parse(readFileSync(new URL('../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/test-verileri/localstorage-v2-ornek.json', import.meta.url), 'utf8'));
    const before = JSON.stringify(legacy);
    expect(readSaveRecord(legacy, context)).toMatchObject({ ok: false, code: 'legacy-needs-migration' });
    expect(readSaveRecord({ exportedAt: 'example', studio: legacy, evaluation: {} }, context)).toMatchObject({ ok: false, code: 'legacy-needs-migration' });
    expect(JSON.stringify(legacy)).toBe(before);
  });
  it('şirket veya rehber sürümü değişmişse açık eşleme ister', () => {
    const record = sampleRecord();
    expect(readSaveRecord(record, { ...context, referenceRevision: 'other' })).toMatchObject({ ok: false, code: 'incompatible-reference' });
    expect(readSaveRecord(record, { ...context, catalog: { ...catalog, revision: 'other' } })).toMatchObject({ ok: false, code: 'incompatible-guide' });
  });
  it.each([-1, 0.5, Number.MAX_SAFE_INTEGER + 1])('geçersiz modül revizyonunu reddeder: %s', revision => {
    const record = sampleRecord();
    const malformed = { ...record, company: { ...record.company, modules: { ...record.company.modules, network: { ...record.company.modules.network, revision } } } };
    expect(readSaveRecord(malformed, context)).toMatchObject({ ok: false, code: 'invalid' });
  });
  it('eksik/fazla modül, adım, faz ve kayıt alanlarını reddeder', () => {
    const record = sampleRecord();
    const malformed = [
      { ...record, extra: true },
      { ...record, company: { ...record.company, modules: {} } },
      { ...record, guide: { ...record.guide, activeStepId: 'unknown' } },
      { ...record, guide: { ...record.guide, phase: 'unknown' } },
      { ...record, guide: { ...record.guide, completedStepIds: ['unknown'] } },
      { ...record, guide: { ...record.guide, completedStepIds: ['sample-step', 'sample-step'] } },
    ];
    for (const input of malformed) expect(readSaveRecord(input, context)).toMatchObject({ ok: false, code: 'invalid' });
  });
  it.each([undefined, NaN, Infinity, new Map(), new Date(), new Uint8Array([1]), () => true, 1n])('JSON dışı veriyi sessizce dönüştürmez: %s', data => {
    const record = sampleRecord();
    const input = { ...record, company: { ...record.company, modules: { ...record.company.modules, network: { revision: 1, values: { data } } } } };
    expect(readSaveRecord(input, context)).toMatchObject({ ok: false, code: 'invalid' });
  });
  it('döngü, aşırı derin nesne ve gizli alanları reddeder', () => {
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    let deep: Record<string, unknown> = {};
    for (let i = 0; i < 70; i++) deep = { nested: deep };
    const hidden = Object.defineProperty({}, 'hidden', { value: true });
    for (const data of [cyclic, deep, hidden]) {
      const record = sampleRecord();
      expect(readSaveRecord({ ...record, company: { ...record.company, modules: { ...record.company.modules, network: { revision: 1, values: { data } } } } }, context)).toMatchObject({ ok: false, code: 'invalid' });
    }
  });
});
