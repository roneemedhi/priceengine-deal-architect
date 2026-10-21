import { Activity, Calculator } from 'lucide-react';
import type { ModelId, Result } from '@/types';

const money = (n: number) =>
  Math.abs(n) >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : Math.abs(n) >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${Math.round(n)}`;

type Props = {
  models: ModelId[];
  active: ModelId;
  results: Record<ModelId, Result>;
  onSelect: (m: ModelId) => void;
};

const LABEL: Record<ModelId, string> = {
  outcome: 'Outcome',
  consumption: 'Consumption',
  tiered: 'Tiered',
};

const ACCENT: Record<ModelId, string> = {
  outcome: 'text-brand-300',
  consumption: 'text-accent-400',
  tiered: 'text-gold-400',
};

export function CompareStrip({ models, active, results, onSelect }: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {models.map((m) => {
        const r = results[m];
        const isActive = m === active;
        const profitable = r.grossProfit >= 0;
        return (
          <button
            key={m}
            onClick={() => onSelect(m)}
            className={`group rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
              isActive
                ? 'border-ink-500 bg-ink-800'
                : 'border-ink-700/60 bg-ink-850/60 hover:border-ink-600'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-semibold uppercase tracking-wider ${ACCENT[m]}`}>
                {LABEL[m]}
              </span>
              {isActive && <Activity className="h-3 w-3 animate-pulse text-brand-400" />}
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className={`font-mono text-lg font-bold tabular-nums ${profitable ? 'text-ink-50' : 'text-err-400'}`}>
                {money(r.grossProfit)}
              </span>
              <span className="text-[11px] text-ink-400">profit/mo</span>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] text-ink-400">
              <Calculator className="h-3 w-3" />
              {Math.round(r.grossMargin * 100)}% margin · {money(r.revenue)} rev
            </div>
          </button>
        );
      })}
    </div>
  );
}
