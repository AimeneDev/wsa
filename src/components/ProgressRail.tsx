"use client";

import { STAGE_INDEX, STAGE_LABELS, STAGES } from "@/lib/constants";
import type { WorkStage } from "@/lib/types";

type Props = {
  stage: WorkStage;
  onChange?: (stage: WorkStage) => void;
  compact?: boolean;
};

export function ProgressRail({ stage, onChange, compact }: Props) {
  const current = STAGE_INDEX[stage];
  const pct = (current / (STAGES.length - 1)) * 100;

  return (
    <div className={`progress-rail ${compact ? "progress-rail--compact" : ""}`}>
      <div className="progress-rail__track" aria-hidden>
        <div className="progress-rail__marks">
          {STAGES.map((_, i) => (
            <span key={i} className="progress-rail__tick" />
          ))}
        </div>
        <div className="progress-rail__fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-rail__steps" role="list">
        {STAGES.map((s) => {
          const active = STAGE_INDEX[s] <= current;
          const isCurrent = s === stage;
          return (
            <button
              key={s}
              type="button"
              role="listitem"
              disabled={!onChange}
              className={`progress-rail__step ${active ? "is-active" : ""} ${isCurrent ? "is-current" : ""}`}
              onClick={() => onChange?.(s)}
              title={STAGE_LABELS[s]}
            >
              <span className="progress-rail__dot" />
              {!compact && <span className="progress-rail__label">{STAGE_LABELS[s]}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
