import { describe, expect, it } from 'vitest';
import legacySample from '../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/test-verileri/localstorage-v2-ornek.json';
import { companyReference, companyReferenceRevision } from '../../src/core/company-reference';
import { createInitialSimulation } from '../../src/core/company-contract';
import { createGuideProgress } from '../../src/guide/guide-contract';
import { orientationCatalog } from '../../src/guide/orientation-catalog';
import { convertLegacyStudio, readLegacyLocalSave, LEGACY_STORAGE_KEY } from '../../src/storage/legacy-migration';
import { createSaveRecord, type SaveContext } from '../../src/storage/save-contract';
import { MAX_IMPORT_BYTES, parseImportedSaveText, serializeSaveRecord } from '../../src/storage/save-transfer';
import { unwrapStoredSave } from '../../src/storage/indexeddb-save';

const context: SaveContext = { reference: companyReference, referenceRevision: companyReferenceRevision, catalog: orientationCatalog };

function validRecord() {
  const progress = { ...createGuideProgress(orientationCatalog), phase: 'apply' as const, completedStepIds: [orientationCatalog.steps[0].id] };
  const result = createSaveRecord(createInitialSimulation(context.referenceRevision), progress, context);
  if (!result.ok) throw new Error(result.message);
  return result.record;
}

describe('JSON yedek aktarma (APP-06.2.1)', () => {
  it('dışa aktarılan kayıt aynen geri içe aktarılır', () => {
    const record = validRecord();
    const text = serializeSaveRecord(record);
    const parsed = parseImportedSaveText(text, new TextEncoder().encode(text).byteLength, context);
    expect(parsed.kind).toBe('record');
    if (parsed.kind === 'record') expect(parsed.record).toEqual(record);
  });

  it('boyut sınırı ve bozuk/uyumsuz dosya mevcut kaydı değiştirmeden reddedilir', () => {
    expect(parseImportedSaveText('{}', MAX_IMPORT_BYTES + 1, context)).toEqual({ kind: 'error', message: expect.stringContaining('çok büyük') });
    expect(parseImportedSaveText('not json', 8, context).kind).toBe('error');
    expect(parseImportedSaveText(JSON.stringify({ format: 'other' }), 20, context).kind).toBe('error');
    const wrongVersion = { ...validRecord(), version: 99 };
    const parsed = parseImportedSaveText(JSON.stringify(wrongVersion), 500, context);
    expect(parsed.kind).toBe('error');
  });

  it('eski v2 ham kayıt ve dışa aktarma zarfı legacy olarak tanınır', () => {
    const raw = parseImportedSaveText(JSON.stringify(legacySample), 1000, context);
    expect(raw.kind).toBe('legacy');
    const wrapped = parseImportedSaveText(JSON.stringify({ exportedAt: 'x', studio: legacySample, evaluation: {} }), 1000, context);
    expect(wrapped.kind).toBe('legacy');
    if (wrapped.kind === 'legacy') expect(wrapped.summary.nodeCount).toBe(20);
  });
});

describe('eski kayıt göçü (APP-06.2.2)', () => {
  it('sentetik v2 örneği yeni kayda dönüşür; ağ verisi korunur, ilerleme taze başlar', () => {
    const converted = convertLegacyStudio(legacySample, context);
    expect(converted.ok).toBe(true);
    if (!converted.ok) return;
    expect(converted.summary).toEqual({ nodeCount: 20, linkCount: 17, vlanCount: 7 });
    expect(converted.record.guide).toEqual(createGuideProgress(orientationCatalog));
    const network = converted.record.company.modules.network;
    expect(network.revision).toBe(1);
    expect(Array.isArray(network.values.nodes)).toBe(true);
    // Dönüşen kayıt taşınabilir zarf doğrulamasından da geçer.
    expect(unwrapStoredSave({ record: converted.record, sequence: 1 }, context).status).toBe('ok');
  });

  it('bozuk eski kayıt reddedilir', () => {
    expect(convertLegacyStudio({ version: 2 }, context).ok).toBe(false);
    expect(convertLegacyStudio(null, context).ok).toBe(false);
    expect(convertLegacyStudio({ version: 3, nodes: [], links: [] }, context).ok).toBe(false);
  });

  it('same-origin eski kayıt sahte depolama ile okunur; bozuk içerik null döner', () => {
    const store = new Map([[LEGACY_STORAGE_KEY, JSON.stringify(legacySample)]]);
    const storage = { getItem: (key: string) => store.get(key) ?? null, removeItem: (key: string) => { store.delete(key); } };
    const found = readLegacyLocalSave(storage);
    expect(found?.summary).toEqual({ nodeCount: 20, linkCount: 17, vlanCount: 7 });
    store.set(LEGACY_STORAGE_KEY, 'bozuk');
    expect(readLegacyLocalSave(storage)).toBeNull();
  });
});
