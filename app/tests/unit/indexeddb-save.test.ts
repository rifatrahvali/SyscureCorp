import { describe, expect, it } from 'vitest';
import { createInitialSimulation } from '../../src/core/company-contract';
import { createGuideProgress } from '../../src/guide/guide-contract';
import { orientationCatalog } from '../../src/guide/orientation-catalog';
import { createSaveRecord, type SaveContext } from '../../src/storage/save-contract';
import { storedSequenceOf, unwrapStoredSave } from '../../src/storage/indexeddb-save';
import { companyReference, companyReferenceRevision } from '../../src/core/company-reference';

const context: SaveContext = {
  reference: companyReference,
  referenceRevision: companyReferenceRevision,
  catalog: orientationCatalog,
};

function validRecord() {
  const result = createSaveRecord(createInitialSimulation(context.referenceRevision), createGuideProgress(orientationCatalog), context);
  if (!result.ok) throw new Error(result.message);
  return result.record;
}

describe('kayıt zarfı çözme (APP-06.1)', () => {
  it('geçerli zarfı kayıt, sıra ve zamanla döner', () => {
    const record = validRecord();
    const loaded = unwrapStoredSave({ record, sequence: 3, savedAt: '2026-12-09T00:00:00.000Z' }, context);
    expect(loaded.status).toBe('ok');
    if (loaded.status === 'ok') {
      expect(loaded.sequence).toBe(3);
      expect(loaded.record.guide.activeStepId).toBe(orientationCatalog.steps[0].id);
    }
  });

  it('bozuk zarf ve bozuk kayıt mevcut durumu değiştirmeden bildirilir', () => {
    expect(unwrapStoredSave(null, context).status).toBe('invalid');
    const missingRecord = unwrapStoredSave({ sequence: 5 }, context);
    expect(missingRecord.status).toBe('invalid');
    if (missingRecord.status === 'invalid') expect(missingRecord.sequence).toBe(5);
    expect(unwrapStoredSave({ record: { format: 'other' }, sequence: 1 }, context).status).toBe('invalid');
    expect(unwrapStoredSave({ record: validRecord(), sequence: 'x' }, context).status).toBe('invalid');
    // Bozuk kayıtta bile geçerli zarf sırası taşınır; sonraki yazma yanlış çakışma üretmez.
    const corrupt = unwrapStoredSave({ record: { format: 'other' }, sequence: 5 }, context);
    expect(corrupt.status).toBe('invalid');
    if (corrupt.status === 'invalid') expect(corrupt.sequence).toBe(5);
    expect(storedSequenceOf({ sequence: 5 })).toBe(5);
    expect(storedSequenceOf({ sequence: 1.5 })).toBeNull();
    expect(storedSequenceOf({ sequence: Number.NaN })).toBeNull();
    expect(storedSequenceOf(null)).toBeNull();
  });
});
