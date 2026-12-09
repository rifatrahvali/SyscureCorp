import { describe, expect, it } from 'vitest';
import { createInitialSimulation } from '../../src/core/company-contract';
import { createGuideProgress } from '../../src/guide/guide-contract';
import { evaluateOrientationAttempt } from '../../src/guide/orientation-evidence';
import { orientationCatalog } from '../../src/guide/orientation-catalog';

const state = createInitialSimulation('test-ref');
const step = orientationCatalog.steps[0];
const learn = createGuideProgress(orientationCatalog);
const apply = { ...learn, phase: 'apply' as const };

describe('oryantasyon kanıtı (APP-05.2.3 gezmek ile tamamlamak ayrımı)', () => {
  it('Öğren fazında kişi seçimi tamamlamaz; ilk eylem Uygula fazıdır', () => {
    const result = evaluateOrientationAttempt(orientationCatalog, learn, step, state, 'desk', true);
    expect(result.ok).toBe(false);
    expect(result.progress).toEqual(learn);
    expect(result.action).toBe('apply-phase');
  });

  it('Uygula fazında seçim yoksa veya kişi/masa dışı seçimde tamamlamaz', () => {
    const none = evaluateOrientationAttempt(orientationCatalog, apply, step, state, null, false);
    expect(none.ok).toBe(false);
    expect(none.progress).toEqual(apply);
    expect(none.action).toBe('focus-search');
    expect(none.reason).toContain('Henüz bir kişi seçilmedi');

    for (const kind of ['room', 'fixture'] as const) {
      const wrong = evaluateOrientationAttempt(orientationCatalog, apply, step, state, kind, true);
      expect(wrong.ok).toBe(false);
      expect(wrong.progress).toEqual(apply);
      expect(wrong.reason).toContain('kişi/masa değil');
    }
  });

  it('Uygula fazında kart kapalıyken kişi seçimi tamamlamaz; ilk eylem kartı açmaktır', () => {
    const closed = evaluateOrientationAttempt(orientationCatalog, apply, step, state, 'desk', false);
    expect(closed.ok).toBe(false);
    expect(closed.progress).toEqual(apply);
    expect(closed.action).toBe('open-card');
    expect(closed.reason).toContain('kartı kapalı');
  });

  it('Uygula fazında kişi seçimi güncel kanıtla tamamlar ve geçmişe ekler', () => {
    const result = evaluateOrientationAttempt(orientationCatalog, apply, step, state, 'desk', true);
    expect(result.ok).toBe(true);
    expect(result.progress.completedStepIds).toContain(step.id);
    expect(result.action).toBeNull();
    // Girdi ilerlemesi değişmez (saf fonksiyon).
    expect(apply.completedStepIds).toEqual([]);
  });
});
