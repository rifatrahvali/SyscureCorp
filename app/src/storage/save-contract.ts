import { isJsonValue } from '../core/json-value';
import { MODULE_NAMES, validateCompanyReference, type CompanyReference, type CompanySimulationState } from '../core/company-contract';
import { validateGuideCatalog, validateGuideProgress, type GuideCatalog, type GuideProgress } from '../guide/guide-contract';

export const SAVE_FORMAT = 'syscurecorp-save';
export const SAVE_VERSION = 1;

/** Kalıcı kayıt ve taşınabilir JSON aynı şirket/rehber zarfını kullanır. */
export interface SaveRecord {
  readonly format: typeof SAVE_FORMAT
  readonly version: typeof SAVE_VERSION
  readonly catalogRevision: string
  readonly company: CompanySimulationState
  readonly guide: GuideProgress
}
export interface SaveContext {
  readonly reference: CompanyReference
  readonly referenceRevision: string
  readonly catalog: GuideCatalog
}
export type SaveErrorCode = 'invalid' | 'unsupported-version' | 'legacy-needs-migration' | 'incompatible-reference' | 'incompatible-guide';
export type SaveResult = { readonly ok: true; readonly record: SaveRecord } | { readonly ok: false; readonly code: SaveErrorCode; readonly message: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function hasKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return Reflect.ownKeys(value).length === keys.length && keys.every(key => {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    return descriptor?.enumerable === true && Object.hasOwn(descriptor, 'value');
  });
}

function fail(code: SaveErrorCode, message: string): SaveResult { return { ok: false, code, message }; }

/** Mevcut duruma veya tarayıcı deposuna yazmadan, yalnız yeni bir aday döndürür. */
export function readSaveRecord(input: unknown, context: SaveContext): SaveResult {
  try {
    const value: unknown = typeof input === 'string' ? JSON.parse(input) : input;
    if (!isRecord(value)) return fail('invalid', 'Kayıt nesnesi bekleniyor.');
    if (value.format !== SAVE_FORMAT) {
      const legacy = isRecord(value.studio) ? value.studio : value;
      if (legacy.version === 2 && Array.isArray(legacy.nodes) && Array.isArray(legacy.links)) {
        return fail('legacy-needs-migration', 'Eski ağ kaydı tanındı; özgün kayıt korunarak ayrı aktarım gerekir.');
      }
      return fail('invalid', 'Kayıt biçimi tanınmıyor.');
    }
    if (value.version !== SAVE_VERSION) return fail('unsupported-version', 'Bu kayıt sürümü desteklenmiyor; kayıt değiştirilmedi.');
    if (!hasKeys(value, ['format', 'version', 'catalogRevision', 'company', 'guide'])) return fail('invalid', 'Kayıt alanları veya JSON değerleri geçersiz.');
    if (!isRecord(value.company) || !hasKeys(value.company, ['referenceRevision', 'modules'])) return fail('invalid', 'Şirket durumu eksik.');
    if (value.company.referenceRevision !== context.referenceRevision) return fail('incompatible-reference', 'Şirket kaynağı değişmiş; açık bir eşleme olmadan bu kayıt uygulanamaz.');
    if (value.catalogRevision !== context.catalog.revision) return fail('incompatible-guide', 'Rehber sürümü farklı; ilerleme eşlemesi gerekiyor.');
    if (validateGuideCatalog(context.catalog).length > 0 || validateCompanyReference(context.reference).length > 0 || !context.referenceRevision.trim()) return fail('invalid', 'Etkin rehber veya şirket bağlamı geçersiz.');
    const modules = value.company.modules;
    if (!isRecord(modules) || !hasKeys(modules, MODULE_NAMES)) return fail('invalid', 'BT modül alanları eksik veya bilinmiyor.');
    for (const name of MODULE_NAMES) {
      const module = modules[name];
      if (!isRecord(module) || !hasKeys(module, ['revision', 'values']) || !Number.isSafeInteger(module.revision) || (module.revision as number) < 0 || !isRecord(module.values) || !isJsonValue(module.values)) return fail('invalid', 'Modül durumu veya revizyonu geçersiz.');
    }
    const guide = value.guide;
    if (!isRecord(guide) || !isJsonValue(guide) || !hasKeys(guide, ['activeStepId', 'phase', 'completedStepIds']) || typeof guide.activeStepId !== 'string' || !['learn', 'apply'].includes(guide.phase as string) || !Array.isArray(guide.completedStepIds) || !guide.completedStepIds.every(id => typeof id === 'string')) return fail('invalid', 'Rehber ilerlemesi geçersiz.');
    const progress: GuideProgress = { activeStepId: guide.activeStepId, phase: guide.phase as GuideProgress['phase'], completedStepIds: guide.completedStepIds };
    if (validateGuideProgress(progress, context.catalog).length > 0) return fail('invalid', 'Rehber adımı veya önkoşulları geçersiz.');
    return { ok: true, record: structuredClone(value) as unknown as SaveRecord };
  } catch {
    return fail('invalid', 'Kayıt okunamadı; mevcut durum değiştirilmedi.');
  }
}

export function createSaveRecord(company: CompanySimulationState, guide: GuideProgress, context: SaveContext): SaveResult {
  return readSaveRecord({ format: SAVE_FORMAT, version: SAVE_VERSION, catalogRevision: context.catalog.revision, company, guide }, context);
}
