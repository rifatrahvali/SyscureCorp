import type { ReactNode } from 'react';
import type { GuidePhase, GuideProgress, GuideStep } from '../guide/guide-contract';

export interface GuideAttemptOutcome {
  readonly status: 'success' | 'failure';
  readonly reason: string;
  readonly firstActionLabel?: string;
}

interface GuidePanelProps {
  step: GuideStep;
  progress: GuideProgress;
  sectionTitle: string;
  stepPosition: string;
  completed: boolean;
  attempt: GuideAttemptOutcome | null;
  onPhaseChange: (phase: GuidePhase) => void;
  onConfigure: () => void;
  onTestResult: () => void;
  onAttemptAction: () => void;
  slicePanel?: ReactNode;
  panelRef?: React.Ref<HTMLElement>;
}

const phaseLabel: Record<GuidePhase, string> = { learn: 'Öğren', apply: 'Uygula' };

/**
 * Rehber paneli: aktif adımın görevi, beklenen sonucu ve durumu her fazda görünür;
 * Öğren/Uygula içerikleri aynı panelde değişir. Yapılandır hedef araca odaklanır,
 * Sonucu dene yalnız Uygula fazında güncel kanıtla tamamlar; hatada neden ve
 * ilk düzeltme eylemi gösterilir. Faz veya kart değişimi tamamlama üretmez.
 */
export function GuidePanel({
  step,
  progress,
  sectionTitle,
  stepPosition,
  completed,
  attempt,
  onPhaseChange,
  onConfigure,
  onTestResult,
  onAttemptAction,
  slicePanel,
  panelRef,
}: GuidePanelProps) {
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

      {slicePanel}

      <div className="guide-task-cards">
        <section className="guide-card" aria-label="Yapılandır">
          <h3>Yapılandır</h3>
          <p>{step.instruction}</p>
          <button type="button" onClick={onConfigure}>Arama kutusuna odaklan</button>
        </section>

        <section className="guide-card" aria-label="Sonucu dene">
          <h3>Sonucu dene</h3>
          <p>{step.expectedResult}</p>
          {completed ? (
            <output className="guide-success">Bu adım tamamlandı.</output>
          ) : (
            <button type="button" onClick={onTestResult}>Sonucu dene</button>
          )}
          {attempt?.status === 'success' && (
            <output className="guide-success">{attempt.reason}</output>
          )}
          {attempt?.status === 'failure' && !completed && (
            <div className="guide-attempt-failure" role="alert">
              <p><strong>Neden:</strong> {attempt.reason}</p>
              {attempt.firstActionLabel && (
                <button type="button" onClick={onAttemptAction}>{attempt.firstActionLabel}</button>
              )}
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
