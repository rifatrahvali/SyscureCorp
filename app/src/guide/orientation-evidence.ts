import { createCheckEvaluation, type CompanySimulationState } from '../core/company-contract';
import { completeGuideStep, type GuideCatalog, type GuideProgress, type GuideStep } from './guide-contract';

export type OrientationSelectionKind = 'desk' | 'room' | 'fixture' | null;
export type OrientationAttemptAction = 'focus-search' | 'apply-phase' | 'open-card' | null;

export interface OrientationAttemptResult {
  readonly ok: boolean;
  readonly progress: GuideProgress;
  readonly reason: string;
  readonly action: OrientationAttemptAction;
}

/**
 * Oryantasyon adımının sonuç denemesi (APP-05.2 kanıt adaptörü).
 *
 * Gezmek tamamlamaz: yalnız Uygula fazında, bir kişi/masa seçiliyken ve
 * seçim kartı görünürken güncel kanıt üretilir; tamamlama `completeGuideStep` üzerinden geçer.
 * Diğer durumlarda ilerleme aynen döner; neden ve ilk düzeltme eylemi bildirilir.
 * Gerçek BT adımları kendi modül değerlendirmelerini bu sözleşmeyle üretecektir.
 */
export function evaluateOrientationAttempt(
  catalog: GuideCatalog,
  progress: GuideProgress,
  step: GuideStep,
  state: CompanySimulationState,
  selectionKind: OrientationSelectionKind,
  selectionCardVisible: boolean,
): OrientationAttemptResult {
  if (progress.phase !== 'apply') {
    return {
      ok: false,
      progress,
      reason: 'Sonucu denemek için önce Uygula fazına geçin. Seçim yapmak tek başına tamamlama değildir.',
      action: 'apply-phase',
    };
  }
  if (!selectionKind) {
    return {
      ok: false,
      progress,
      reason: 'Henüz bir kişi seçilmedi; beklenen sonuç oluşmadı.',
      action: 'focus-search',
    };
  }
  if (selectionKind !== 'desk') {
    return {
      ok: false,
      progress,
      reason: 'Seçilen öğe bir kişi/masa değil; görev bir kişinin seçilmesini istiyor.',
      action: 'focus-search',
    };
  }
  if (!selectionCardVisible) {
    // Beklenen sonuç kartın görünür olmasını ister; kapalıyken gözlenmemiş sayılır.
    return {
      ok: false,
      progress,
      reason: 'Seçilen kişinin kartı kapalı; beklenen sonuç için kartı açıp yeniden deneyin.',
      action: 'open-card',
    };
  }
  const evidence = {
    stepId: step.id,
    checkId: step.successCriterion.checkId,
    result: createCheckEvaluation(state, step.module, step.successCriterion.checkId, 'passed'),
  };
  const completion = completeGuideStep(progress, catalog, evidence, state);
  if (completion.ok) {
    return {
      ok: true,
      progress: completion.progress,
      reason: 'Beklenen sonuç gözlendi: seçilen kişinin kartı açık ve masası vurgulu. Adım tamamlandı.',
      action: null,
    };
  }
  return {
    ok: false,
    progress: completion.progress,
    reason: completion.message ?? 'Kanıt doğrulanmadı.',
    action: 'focus-search',
  };
}
