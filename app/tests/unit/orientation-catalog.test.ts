import { describe, expect, it } from 'vitest';
import { createGuideProgress, validateGuideCatalog } from '../../src/guide/guide-contract';
import { orientationCatalog } from '../../src/guide/orientation-catalog';

describe('çalışma alanı oryantasyon kataloğu (APP-05.1)', () => {
  it('sözleşmeye geçerli tek adımlı katalogdur ve Öğren fazında başlar', () => {
    expect(validateGuideCatalog(orientationCatalog)).toEqual([]);
    expect(orientationCatalog.steps).toHaveLength(1);
    const progress = createGuideProgress(orientationCatalog);
    expect(progress).toEqual({
      activeStepId: orientationCatalog.steps[0].id,
      phase: 'learn',
      completedStepIds: [],
    });
  });

  it('adım; görev, açıklama, işlem, beklenen sonuç ve yardım alanlarını taşır', () => {
    const step = orientationCatalog.steps[0];
    for (const value of [step.goal, step.explanation, step.instruction, step.expectedResult, step.help]) {
      expect(value.trim().length).toBeGreaterThan(0);
    }
    expect(step.successCriterion.checkId).toBeTruthy();
  });
});
