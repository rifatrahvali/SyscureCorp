import { describe, expect, it } from 'vitest';
import { createGuideProgress, validateGuideCatalog } from '../../src/guide/guide-contract';
import { guideCatalog } from '../../src/guide/guide-catalog';

describe('rehber kataloğu (APP-05.1 + APP-06.3 dilimi + APP-07.2 ağ adımları)', () => {
  it('sözleşmeye geçerli sekiz adımlı katalogdur ve Öğren fazında başlar', () => {
    expect(validateGuideCatalog(guideCatalog)).toEqual([]);
    expect(guideCatalog.steps).toHaveLength(8);
    expect(guideCatalog.steps[1].prerequisites).toEqual([guideCatalog.steps[0].id]);
    const progress = createGuideProgress(guideCatalog);
    expect(progress).toEqual({
      activeStepId: guideCatalog.steps[0].id,
      phase: 'learn',
      completedStepIds: [],
    });
  });

  it('adımlar; görev, açıklama, işlem, beklenen sonuç ve yardım alanlarını taşır', () => {
    for (const step of guideCatalog.steps) {
      for (const value of [step.goal, step.explanation, step.instruction, step.expectedResult, step.help]) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
      expect(step.successCriterion.checkId).toBeTruthy();
    }
  });
});
