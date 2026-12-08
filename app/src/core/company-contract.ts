import { isJsonValue } from './json-value';

export const MODULE_NAMES = [
  'network',
  'systems',
  'identity',
  'security',
  'applications',
  'dataBackup',
  'diagnostics',
] as const;

export type ModuleName = (typeof MODULE_NAMES)[number];

export interface CompanyPersonRef { readonly id: string; readonly name: string; readonly unitCode: string }
export interface CompanyUnitRef { readonly code: string; readonly name: string }
export interface CompanyRoomRef { readonly id: string; readonly name: string; readonly unitCodes?: readonly string[] }
export interface CompanyDeskRef { readonly id: string; readonly roomId: string; readonly personId: string }
export interface CompanyFixtureRef { readonly id: string; readonly kind: string; readonly roomId?: string; readonly deskId?: string }

/** Yetkili şirket/ofis kaynaklarından türetilen sabit kimlikler; çalışma zamanı durumu değildir. */
export interface CompanyReference {
  readonly people: readonly CompanyPersonRef[]
  readonly units: readonly CompanyUnitRef[]
  readonly rooms: readonly CompanyRoomRef[]
  readonly desks: readonly CompanyDeskRef[]
  readonly fixtures: readonly CompanyFixtureRef[]
}

export interface ModuleState { readonly revision: number; readonly values: Readonly<Record<string, unknown>> }
export type ModuleStates = { readonly [K in ModuleName]: ModuleState };

export interface CompanySimulationState {
  readonly referenceRevision: string
  readonly modules: ModuleStates
}

export interface CompanyAction { readonly type: `${ModuleName}.merge`; readonly module: ModuleName; readonly payload: unknown }
export interface ModuleResult { readonly ok: boolean; readonly module: ModuleName; readonly revision: number; readonly message?: string }
export interface ModuleEvaluation {
  readonly referenceRevision: string
  readonly revisions: Readonly<Record<ModuleName, number>>
  readonly module: ModuleName
  readonly revision: number
  readonly status: 'passed' | 'failed' | 'not-evaluated'
  readonly message?: string
}
/** Tek bir gözlenebilir ölçütün adaptör tarafından üretilen sonucu. */
export interface CheckEvaluation extends ModuleEvaluation { readonly checkId: string }

export interface EvaluationSummary {
  readonly referenceRevision: string
  readonly revisions: Readonly<Record<ModuleName, number>>
  readonly completed: boolean
  readonly moduleResults: Readonly<Partial<Record<ModuleName, ModuleEvaluation>>>
}

const duplicateIds = (values: readonly { id: string }[]) => {
  const seen = new Set<string>();
  return values.find((item) => !item.id.trim() || seen.has(item.id) || (seen.add(item.id), false))?.id ?? null;
};

export function validateCompanyReference(reference: CompanyReference): string[] {
  const errors: string[] = [];
  const unitCodes = new Set(reference.units.map((unit) => unit.code));
  const roomIds = new Set(reference.rooms.map((room) => room.id));
  const personIds = new Set(reference.people.map((person) => person.id));
  const deskIds = new Set(reference.desks.map((desk) => desk.id));
  for (const [name, values] of Object.entries({ people: reference.people, rooms: reference.rooms, desks: reference.desks, fixtures: reference.fixtures })) {
    const duplicate = duplicateIds(values);
    if (duplicate !== null) errors.push(`${name} kimliği boş veya yineleniyor: ${duplicate || '(boş)'}`);
  }
  const unitCodesSeen = new Set<string>();
  for (const unit of reference.units) if (!unit.code.trim() || unitCodesSeen.has(unit.code)) errors.push(`units kodu boş veya yineleniyor: ${unit.code || '(boş)'}`); else unitCodesSeen.add(unit.code);
  for (const person of reference.people) if (!unitCodes.has(person.unitCode)) errors.push(`Kişinin birimi bulunamadı: ${person.id}`);
  for (const room of reference.rooms) for (const code of room.unitCodes ?? []) if (!unitCodes.has(code)) errors.push(`Odanın birimi bulunamadı: ${room.id}/${code}`);
  for (const desk of reference.desks) {
    if (!roomIds.has(desk.roomId)) errors.push(`Masanın odası bulunamadı: ${desk.id}`);
    if (!personIds.has(desk.personId)) errors.push(`Masanın kişisi bulunamadı: ${desk.id}`);
  }
  for (const person of reference.people) {
    if (reference.desks.filter(desk => desk.personId === person.id).length !== 1) errors.push(`Herkese tek masa atanmalı: ${person.id}`);
  }
  for (const device of reference.fixtures) {
    if (device.roomId && !roomIds.has(device.roomId)) errors.push(`Cihazın odası bulunamadı: ${device.id}`);
    if (device.deskId && !deskIds.has(device.deskId)) errors.push(`Cihazın masası bulunamadı: ${device.id}`);
  }
  return errors;
}

export function createInitialSimulation(referenceRevision: string): CompanySimulationState {
  const empty = () => ({ revision: 0, values: {} });
  return { referenceRevision, modules: Object.fromEntries(MODULE_NAMES.map((name) => [name, empty()])) as ModuleStates };
}

/** İç modül adaptörleri için açık bir birleştirme işlemi; BT kuralı uygulamaz. */
export function applyModuleAction(state: CompanySimulationState, action: CompanyAction): { state: CompanySimulationState; result: ModuleResult } {
  const reject = (message: string) => ({ state, result: { ok: false, module: action.module, revision: state.modules[action.module]?.revision ?? 0, message } });
  if (!MODULE_NAMES.includes(action.module)) return reject('Modül bulunamadı.');
  if (action.type !== `${action.module}.merge`) return reject('İşlem türü modülle eşleşmiyor veya desteklenmiyor.');
  if (!action.payload || typeof action.payload !== 'object' || Array.isArray(action.payload)) return reject('İşlem verisi nesne olmalı.');
  if (!isJsonValue(action.payload)) return reject('İşlem verisi kayıpsız JSON olmalı.');
  const prototype = Object.getPrototypeOf(action.payload);
  if (prototype !== Object.prototype && prototype !== null) return reject('İşlem verisi düz nesne olmalı.');
  let payload: Record<string, unknown>;
  try {
    payload = structuredClone(action.payload as Record<string, unknown>);
  } catch {
    return reject('İşlem verisi kopyalanamadı.');
  }
  const current = state.modules[action.module];
  const next: ModuleState = { revision: current.revision + 1, values: { ...current.values, ...payload } };
  return { state: { ...state, modules: { ...state.modules, [action.module]: next } }, result: { ok: true, module: action.module, revision: next.revision } };
}

function captureRevisions(state: CompanySimulationState): Record<ModuleName, number> {
  return Object.fromEntries(MODULE_NAMES.map(module => [module, state.modules[module].revision])) as Record<ModuleName, number>;
}

export function createModuleEvaluation(state: CompanySimulationState, module: ModuleName, status: ModuleEvaluation['status']): ModuleEvaluation {
  return { module, status, revision: state.modules[module].revision, referenceRevision: state.referenceRevision, revisions: captureRevisions(state) };
}

export function createCheckEvaluation(state: CompanySimulationState, module: ModuleName, checkId: string, status: ModuleEvaluation['status']): CheckEvaluation {
  if (!checkId.trim()) throw new Error('Ölçüt kimliği boş olamaz.');
  return { ...createModuleEvaluation(state, module, status), checkId };
}

/** İşlem başarısı öğrenme başarısı değildir; her sonuç değerlendirildiği bağlamı taşır. */
export function summarizeEvaluation(state: CompanySimulationState, results: Readonly<Partial<Record<ModuleName, ModuleEvaluation>>>): EvaluationSummary {
  const revisions = captureRevisions(state);
  return {
    referenceRevision: state.referenceRevision,
    revisions,
    completed: MODULE_NAMES.every(module => {
      const result = results[module];
      return result?.module === module && result.revision === revisions[module] && result.status === 'passed' && isEvaluationCurrent(state, result);
    }),
    moduleResults: structuredClone(results),
  };
}

export function isEvaluationCurrent(state: CompanySimulationState, evaluation: Pick<EvaluationSummary, 'referenceRevision' | 'revisions'>): boolean {
  return state.referenceRevision === evaluation.referenceRevision && MODULE_NAMES.every(module => state.modules[module].revision === evaluation.revisions[module]);
}
