import {
  isEvaluationCurrent,
  MODULE_NAMES,
  type CompanySimulationState,
  type CheckEvaluation,
  type ModuleName,
} from '../core/company-contract';

export type GuidePhase = 'learn' | 'apply';

export interface GuideStep {
  readonly id: string;
  readonly title: string;
  readonly module: ModuleName;
  readonly goal: string;
  readonly prerequisites: readonly string[];
  readonly explanation: string;
  readonly instruction: string;
  readonly expectedResult: string;
  readonly help: string;
  readonly successCriterion: { readonly checkId: string };
}

export interface GuideProgress {
  readonly activeStepId: string;
  readonly phase: GuidePhase;
  readonly completedStepIds: readonly string[];
}

export interface GuideCatalog {
  readonly revision: string;
  readonly steps: readonly GuideStep[];
}

export interface Evidence {
  readonly stepId: string;
  readonly checkId: string;
  readonly result: CheckEvaluation;
}

const nonEmpty = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const moduleName = (value: unknown): value is ModuleName => typeof value === 'string' && MODULE_NAMES.includes(value as ModuleName);

export function validateGuideCatalog(catalog: GuideCatalog): string[] {
  const errors: string[] = [];
  if (!catalog || !nonEmpty(catalog.revision)) errors.push('Katalog revision boş olamaz.');
  if (!catalog || !Array.isArray(catalog.steps) || catalog.steps.length === 0) return [...errors, 'Katalog en az bir adım içermeli.'];
  const ids = new Set<string>();
  for (const step of catalog.steps) {
    if (!step || !nonEmpty(step.id)) errors.push('Adım kimliği boş olamaz.');
    else if (ids.has(step.id)) errors.push(`Adım kimliği yineleniyor: ${step.id}`);
    else ids.add(step.id);
    for (const [field, value] of Object.entries({ title: step?.title, goal: step?.goal, explanation: step?.explanation, instruction: step?.instruction, expectedResult: step?.expectedResult, help: step?.help })) {
      if (!nonEmpty(value)) errors.push(`Adım alanı boş: ${step?.id || '(boş)'}/${field}`);
    }
    if (!moduleName(step?.module)) errors.push(`Adım modülü geçersiz: ${step?.id || '(boş)'}`);
    if (!step?.successCriterion || !nonEmpty(step.successCriterion.checkId)) errors.push(`Başarı ölçütü geçersiz: ${step?.id || '(boş)'}`);
    if (!Array.isArray(step?.prerequisites) || step.prerequisites.some((item: unknown) => !nonEmpty(item))) errors.push(`Önkoşul listesi geçersiz: ${step?.id || '(boş)'}`);
  }
  for (const step of catalog.steps) {
    if (!Array.isArray(step?.prerequisites)) continue;
    for (const prerequisite of step.prerequisites) {
      if (!ids.has(prerequisite)) errors.push(`Önkoşul bulunamadı: ${step.id}/${prerequisite}`);
      if (prerequisite === step.id) errors.push(`Adım kendisine önkoşul olamaz: ${step.id}`);
    }
  }
  const visiting = new Set<string>(); const visited = new Set<string>();
  const byId = new Map(catalog.steps.filter(step => nonEmpty(step?.id)).map(step => [step.id, step]));
  const visit = (id: string): void => {
    if (visiting.has(id)) { errors.push(`Önkoşul bağımlılık döngüsü: ${id}`); return; }
    if (visited.has(id)) return;
    visiting.add(id);
    for (const prerequisite of byId.get(id)?.prerequisites ?? []) if (byId.has(prerequisite)) visit(prerequisite);
    visiting.delete(id); visited.add(id);
  };
  for (const id of byId.keys()) visit(id);
  return [...new Set(errors)];
}

export function validateGuideProgress(progress: GuideProgress, catalog: GuideCatalog): string[] {
  const errors = validateGuideCatalog(catalog);
  if (!progress || !nonEmpty(progress.activeStepId)) errors.push('Aktif adım kimliği boş olamaz.');
  const steps = new Map((catalog?.steps ?? []).map(step => [step.id, step]));
  if (progress && nonEmpty(progress.activeStepId) && !steps.has(progress.activeStepId)) errors.push(`Aktif adım bulunamadı: ${progress.activeStepId}`);
  if (!progress || !['learn', 'apply'].includes(progress.phase)) errors.push('Rehber fazı geçersiz.');
  if (!progress || !Array.isArray(progress.completedStepIds)) return [...new Set([...errors, 'Tamamlanan adımlar listesi geçersiz.'])];
  const completed = new Set<string>();
  for (const id of progress.completedStepIds) {
    if (!nonEmpty(id)) errors.push('Tamamlanan adım kimliği boş olamaz.');
    else if (completed.has(id)) errors.push(`Tamamlanan adım yineleniyor: ${id}`);
    else completed.add(id);
    if (!steps.has(id)) errors.push(`Tamamlanan adım bulunamadı: ${id}`);
  }
  for (const id of completed) {
    for (const prerequisite of steps.get(id)?.prerequisites ?? []) {
      if (!completed.has(prerequisite)) errors.push(`Tamamlanan adımın önkoşulu eksik: ${id}/${prerequisite}`);
    }
  }
  const active = steps.get(progress.activeStepId);
  for (const prerequisite of active?.prerequisites ?? []) if (!completed.has(prerequisite)) errors.push(`Aktif adımın önkoşulu tamamlanmamış: ${prerequisite}`);
  return [...new Set(errors)];
}

export function createGuideProgress(catalog: GuideCatalog): GuideProgress {
  const errors = validateGuideCatalog(catalog);
  if (errors.length > 0) throw new Error(errors.join(' '));
  const first = catalog.steps.find(step => step.prerequisites.length === 0)!;
  return { activeStepId: first.id, phase: 'learn', completedStepIds: [] };
}

export function evaluateGuideStep(step: GuideStep, evidence: Evidence | null | undefined, state: CompanySimulationState): boolean {
  if (!evidence || !step || evidence.stepId !== step.id || evidence.checkId !== step.successCriterion?.checkId) return false;
  const result = evidence.result;
  return result?.checkId === step.successCriterion.checkId && result.status === 'passed' && result.module === step.module && result.revision === state.modules[step.module].revision && isEvaluationCurrent(state, result);
}

export type GuideCompletion = { readonly ok: boolean; readonly progress: GuideProgress; readonly message?: string };

/** Geçmişe ekleme ancak Uygula fazında ve güncel ölçüt kanıtıyla yapılır. */
export function completeGuideStep(progress: GuideProgress, catalog: GuideCatalog, evidence: Evidence | null | undefined, state: CompanySimulationState): GuideCompletion {
  const errors = validateGuideProgress(progress, catalog);
  if (errors.length || progress.phase !== 'apply') return { ok: false, progress, message: 'Geçerli aktif Uygula adımı gerekiyor.' };
  const step = catalog.steps.find(item => item.id === progress.activeStepId)!;
  if (!evaluateGuideStep(step, evidence, state)) return { ok: false, progress, message: 'Güncel başarı ölçütü doğrulanmadı.' };
  const completedStepIds = progress.completedStepIds.includes(step.id) ? progress.completedStepIds : [...progress.completedStepIds, step.id];
  return { ok: true, progress: { ...progress, completedStepIds } };
}
