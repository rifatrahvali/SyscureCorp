import { readSaveRecord, type SaveContext, type SaveRecord } from './save-contract';

const DB_NAME = 'syscurecorp-saves';
const DB_VERSION = 1;
const STORE_NAME = 'records';
const SAVE_KEY = 'current';
const PREVIOUS_KEY = 'previous';

export interface StoredSaveEnvelope {
  readonly record: SaveRecord;
  readonly sequence: number;
  readonly savedAt: string;
}

export type LoadSaveResult =
  | { readonly status: 'none' }
  | { readonly status: 'ok'; readonly record: SaveRecord; readonly sequence: number; readonly savedAt: string }
  | { readonly status: 'invalid'; readonly message: string; readonly sequence?: number }
  | { readonly status: 'storage-error'; readonly message: string };

export type StoreSaveResult =
  | { readonly ok: true; readonly sequence: number }
  | { readonly ok: false; readonly conflict: boolean; readonly message: string };

function storageErrorMessage(error: unknown): string {
  const name = error instanceof Error ? error.name : '';
  if (name === 'QuotaExceededError') return 'Depolama alanı doldu; ilerleme kaydedilemedi.';
  return 'Kayıt deposuna erişilemedi; ilerleme kaydedilemedi.';
}

function requestToPromise<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB isteği başarısız.'));
  });
}

function openDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB desteklenmiyor.'));
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB açılamadı.'));
    request.onblocked = () => reject(new Error('IndexedDB başka bir sekme tarafından engelleniyor.'));
  });
}

/** Saklı zarfın sıra numarasını döner; güvenli tam sayı değilse null (bozuk zarf). */
export function storedSequenceOf(raw: unknown): number | null {
  if (!raw || typeof raw !== 'object') return null;
  const sequence = (raw as Record<string, unknown>).sequence;
  return typeof sequence === 'number' && Number.isSafeInteger(sequence) ? sequence : null;
}

/** Saklı zarfı doğrular; bozuk zarf mevcut durumu değiştirmeden bildirilir. */
export function unwrapStoredSave(raw: unknown, context: SaveContext): LoadSaveResult {
  if (!raw || typeof raw !== 'object') return { status: 'invalid', message: 'Kayıt zarfı geçersiz.' };
  const envelope = raw as Record<string, unknown>;
  const sequence = envelope.sequence;
  if (!('record' in envelope) || typeof sequence !== 'number' || !Number.isSafeInteger(sequence)) {
    // Sıra geçerliyse record eksik olsa da taşı; onarım yazısı doğru sırayla ilerler.
    return { status: 'invalid', message: 'Kayıt zarfı geçersiz.', ...(typeof sequence === 'number' && Number.isSafeInteger(sequence) ? { sequence } : {}) };
  }
  const result = readSaveRecord(envelope.record, context);
  // Zarf sırası geçerliyse bozuk kayıtta da taşınır; sonraki yazma yanlış "başka sekme" çakışması üretmez.
  if (!result.ok) return { status: 'invalid', message: result.message, sequence };
  return {
    status: 'ok',
    record: result.record,
    sequence,
    savedAt: typeof envelope.savedAt === 'string' ? envelope.savedAt : '',
  };
}

async function loadFromKey(key: string, context: SaveContext): Promise<LoadSaveResult> {
  let db: IDBDatabase | null = null;
  try {
    db = await openDatabase();
    const raw = await requestToPromise(db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(key));
    db.close();
    db = null;
    if (raw === undefined) return { status: 'none' };
    return unwrapStoredSave(raw, context);
  } catch (error) {
    db?.close();
    return { status: 'storage-error', message: storageErrorMessage(error) };
  }
}

/** Kayıtlı zarfı okur; hiç kayıt yoksa 'none', bozuksa 'invalid', erişim sorunu varsa 'storage-error' döner. İstisna fırlatmaz. */
export async function loadSave(context: SaveContext): Promise<LoadSaveResult> {
  return loadFromKey(SAVE_KEY, context);
}

/** İçeri aktarma öncesi saklanan geri dönüş kopyasını okur. */
export async function loadPreviousSave(context: SaveContext): Promise<LoadSaveResult> {
  return loadFromKey(PREVIOUS_KEY, context);
}

/**
 * Doğrulanmış kaydı tek kayıt olarak yazar.
 * `expectedSequence` son görülen sıra numarasıdır; depodaki sıra daha büyükse
 * başka sekme güncellemiş demektir ve çakışma döner (force ile üzerine yazılabilir).
 */
export async function storeSave(record: SaveRecord, expectedSequence: number, force = false, keepBackup = false): Promise<StoreSaveResult> {
  let db: IDBDatabase | null = null;
  try {
    db = await openDatabase();
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const current = await requestToPromise(store.get(SAVE_KEY));
    const parsedSequence = storedSequenceOf(current);
    if (current !== undefined && parsedSequence === null && !force) {
      transaction.abort();
      db.close();
      return { ok: false, conflict: false, message: 'Kayıt zarfı bozuk; mevcut kayıt değiştirilmedi.' };
    }
    const storedSequence = parsedSequence ?? 0;
    if (!force && storedSequence > expectedSequence) {
      transaction.abort();
      db.close();
      return { ok: false, conflict: true, message: 'Başka bir sekme kaydı güncelledi; bu sekmenin ilerlemesi kaydedilmedi.' };
    }
    const sequence = storedSequence + 1;
    const envelope: StoredSaveEnvelope = { record, sequence, savedAt: new Date().toISOString() };
    if (keepBackup && current !== undefined) store.put(current, PREVIOUS_KEY);
    store.put(envelope, SAVE_KEY);
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error ?? new Error('Kayıt yazılamadı.'));
      transaction.onabort = () => reject(transaction.error ?? new Error('Kayıt işlemi iptal edildi.'));
    });
    db.close();
    return { ok: true, sequence };
  } catch (error) {
    db?.close();
    return { ok: false, conflict: false, message: storageErrorMessage(error) };
  }
}
