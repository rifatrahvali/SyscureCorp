import { createInitialSimulation } from '../core/company-contract';
import { isJsonValue } from '../core/json-value';
import { createGuideProgress } from '../guide/guide-contract';
import { createSaveRecord, type SaveContext, type SaveRecord } from './save-contract';

export const LEGACY_STORAGE_KEY = 'syscurecorp_network_studio_v2';

export interface LegacySummary {
  readonly nodeCount: number;
  readonly linkCount: number;
  readonly vlanCount: number;
}

export type LegacyConversion =
  | { readonly ok: true; readonly record: SaveRecord; readonly summary: LegacySummary }
  | { readonly ok: false; readonly message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/** Eski stüdyo v2 kaydının temel şekli (ham kayıt veya dışa aktarma zarfının studio alanı). */
export function isLegacyStudio(value: unknown): boolean {
  return isRecord(value) && value.version === 2 && Array.isArray(value.nodes) && Array.isArray(value.links);
}

export function legacyStudioOf(value: unknown): Record<string, unknown> | null {
  if (!isRecord(value)) return null;
  if (isLegacyStudio(value)) return value;
  if (isRecord(value.studio) && isLegacyStudio(value.studio)) return value.studio;
  return null;
}

export function summarizeLegacy(studio: Record<string, unknown>): LegacySummary {
  return {
    nodeCount: Array.isArray(studio.nodes) ? studio.nodes.length : 0,
    linkCount: Array.isArray(studio.links) ? studio.links.length : 0,
    vlanCount: Array.isArray(studio.vlans) ? studio.vlans.length : 0,
  };
}

const LEGACY_FIELDS = ['scaleMode', 'rfBand', 'nodes', 'links', 'vlans', 'acls', 'activeFault', 'packetTestCount', 'lastPacketTestOk'] as const;

/**
 * Eski ağ stüdyosu v2 durumunu yeni birleşik kayda dönüştürür.
 * Eski ağ tasarımı network modülünün değerleri olarak korunur; eski kayıtta
 * rehber adımı bulunmadığı için ilerleme uydurulmaz, taze başlangıç kurulur.
 * Sahneye yerleşim bu görevde yapılmaz (APP-06.3/APP-07).
 */
export function convertLegacyStudio(input: unknown, context: SaveContext): LegacyConversion {
  const studio = legacyStudioOf(input);
  if (!studio) return { ok: false, message: 'Eski kayıt biçimi tanınmıyor.' };
  const values: Record<string, unknown> = {};
  for (const field of LEGACY_FIELDS) {
    if (field in studio) values[field] = studio[field];
  }
  if (!isJsonValue(values)) return { ok: false, message: 'Eski kayıt değerleri yeni kayda taşınamıyor.' };
  const company = createInitialSimulation(context.referenceRevision);
  const migrated = {
    ...company,
    modules: {
      ...company.modules,
      network: { revision: 1, values },
    },
  };
  const result = createSaveRecord(migrated, createGuideProgress(context.catalog), context);
  if (!result.ok) return { ok: false, message: result.message };
  return { ok: true, record: result.record, summary: summarizeLegacy(studio) };
}

export interface LegacyStorageLike {
  getItem(key: string): string | null;
  removeItem(key: string): void;
}

/** Aynı adresdeki eski localStorage kaydını okur; yoksa veya okunamazsa null döner. */
export function readLegacyLocalSave(storage: LegacyStorageLike): { studio: Record<string, unknown>; summary: LegacySummary } | null {
  try {
    const raw = storage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    const studio = legacyStudioOf(parsed);
    if (!studio) return null;
    return { studio, summary: summarizeLegacy(studio) };
  } catch {
    return null;
  }
}
