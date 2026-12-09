import { legacyStudioOf, summarizeLegacy, type LegacySummary } from './legacy-migration';
import { readSaveRecord, SAVE_FORMAT, type SaveContext, type SaveRecord } from './save-contract';

export const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
export const SAVE_EXPORT_FILENAME = 'syscurecorp-kayit-yedek.json';

export type ParsedImport =
  | { readonly kind: 'record'; readonly record: SaveRecord }
  | { readonly kind: 'legacy'; readonly studio: Record<string, unknown>; readonly summary: LegacySummary }
  | { readonly kind: 'error'; readonly message: string };

/** Dışa aktarılan yedek metni: doğrulanmış kayıt zarfının JSON karşılığı. */
export function serializeSaveRecord(record: SaveRecord): string {
  return JSON.stringify(record, null, 2);
}

/**
 * İçe aktarılacak metni geçici alanda doğrular; mevcut duruma yazmaz.
 * Boyut sınırı parse öncesi uygulanır. Eski v2 biçimi kayıt olarak kabul
 * edilmez; göç yoluna yönlendirmek için 'legacy' olarak döner.
 */
export function parseImportedSaveText(text: string, byteLength: number, context: SaveContext): ParsedImport {
  if (byteLength > MAX_IMPORT_BYTES) {
    return { kind: 'error', message: 'Dosya çok büyük; yedek yüklenemedi.' };
  }
  let value: unknown;
  try {
    value = JSON.parse(text) as unknown;
  } catch {
    return { kind: 'error', message: 'Dosya okunamadı; geçerli bir JSON yedeği seçin.' };
  }
  if (value !== null && typeof value === 'object' && !Array.isArray(value) && (value as Record<string, unknown>).format === SAVE_FORMAT) {
    const result = readSaveRecord(value, context);
    if (!result.ok) return { kind: 'error', message: result.message };
    return { kind: 'record', record: result.record };
  }
  const studio = legacyStudioOf(value);
  if (studio) return { kind: 'legacy', studio, summary: summarizeLegacy(studio) };
  return { kind: 'error', message: 'Kayıt biçimi tanınmıyor; mevcut kayıt değiştirilmedi.' };
}
