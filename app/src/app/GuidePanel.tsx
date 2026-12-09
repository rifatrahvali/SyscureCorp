import type { GuidePhase, GuideProgress, GuideStep } from '../guide/guide-contract';

interface GuidePanelProps {
  step: GuideStep;
  progress: GuideProgress;
  sectionTitle: string;
  stepPosition: string;
  onPhaseChange: (phase: GuidePhase) => void;
  panelRef?: React.Ref<HTMLElement>;
}

const phaseLabel: Record<GuidePhase, string> = { learn: 'Öğren', apply: 'Uygula' };

/**
 * Rehber paneli: aktif adımın görevi, beklenen sonucu ve durumu her fazda görünür;
 * Öğren/Uygula içerikleri aynı panelde değişir. Faz değiştirmek tamamlama üretmez.
 */
export function GuidePanel({ step, progress, sectionTitle, stepPosition, onPhaseChange, panelRef }: GuidePanelProps) {
  return (
    <section className="guide-panel" id="guide-panel" ref={panelRef} tabIndex={-1} aria-label="Rehber paneli">
      <p className="guide-section">{sectionTitle}</p>
      <h2>{step.title}</h2>
      <p className="guide-position">{stepPosition}</p>

      <div className="guide-summary">
        <p><strong>Görev:</strong> {step.goal}</p>
        <p><strong>Beklenen sonuç:</strong> {step.expectedResult}</p>
        <p><strong>Durum:</strong> {phaseLabel[progress.phase]} fazı · Tamamlanan adım: {progress.completedStepIds.length}</p>
      </div>

      <div className="guide-phases">
        <button
          type="button"
          aria-pressed={progress.phase === 'learn'}
          onClick={() => onPhaseChange('learn')}
        >
          Öğren
        </button>
        <button
          type="button"
          aria-pressed={progress.phase === 'apply'}
          onClick={() => onPhaseChange('apply')}
        >
          Uygula
        </button>
      </div>

      {progress.phase === 'learn' ? (
        <div className="guide-phase-body">
          <h3>Öğren</h3>
          <p>{step.explanation}</p>
          <p><strong>Öğrenme amacı:</strong> {step.goal}</p>
        </div>
      ) : (
        <div className="guide-phase-body">
          <h3>Uygula</h3>
          <p><strong>Yapılacak:</strong> {step.instruction}</p>
          <p><strong>Beklenen sonuç:</strong> {step.expectedResult}</p>
          <details>
            <summary>Yardım</summary>
            <p>{step.help}</p>
          </details>
        </div>
      )}
    </section>
  );
}
