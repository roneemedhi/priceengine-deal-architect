import { AlertTriangle, DollarSign, TrendingDown, TrendingUp } from 'lucide-react';
import type { ModelId, Result } from '@/types';
import { Sparkline } from './Sparkline';

const MODEL_LABEL: Record<ModelId, string> = {
  outcome: 'Outcome-Based',
  consumption: 'Consumption-Based',
  tiered: 'Tiered SaaS',
};

const money = (n: number) =>
  n >= 1_000_000
    ? `$${(n / 1_000_000).toFixed(2)}M`
    : n >= 1000
      ? `$${(n / 1000).toFixed(1)}K`
      : `$${Math.round(n).toLocaleString()}`;

const fullMoney = (n: number) =>
  `${n < 0 ? '-' : ''}$${Math.abs(Math.round(n)).toLocaleString()}`;

type Props = {
  result: Result;
};

export function SimulationCard({ result }: Props) {
  const profitable = result.grossProfit >= 0;
  const marginPct = Math.round(result.grossMargin * 100);
  const marginColor = profitable ? 'text-accent-400' : 'text-err-400';

  return (
    <div className="flex h-full flex-col rounded-2xl border border-ink-700/70 bg-ink-850/80 shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ink-700/60 px-5 py-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-400">
            Margin simulation
          </p>
          <h3 className="mt-0.5 text-lg font-semibold text-ink-50">{MODEL_LABEL[result.model]}</h3>
        </div>
        <div
          className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            profitable ? 'bg-accent-500/10 text-accent-400' : 'bg-err-500/10 text-err-400'
          }`}
        >
          {profitable ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
          {profitable ? 'Profitable' : 'Loss-making'}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 divide-x divide-ink-700/60 border-b border-ink-700/60">
        <Kpi label="Revenue / mo" value={money(result.revenue)} full={fullMoney(result.revenue)} tone="text-ink-50" />
        <Kpi label="Gross profit / mo" value={money(result.grossProfit)} full={fullMoney(result.grossProfit)} tone={profitable ? 'text-accent-400' : 'text-err-400'} />
        <Kpi label="Gross margin" value={`${marginPct}%`} full={`${marginPct}%`} tone={marginColor} />
      </div>

      {/* Sparkline */}
      <div className="px-5 pt-4">
        <div className="mb-1.5 flex items-center justify-between">
          <p className="text-[11px] font-medium uppercase tracking-wider text-ink-400">
            12-month profit horizon (4% mo/mo growth)
          </p>
          <p className="text-[11px] text-ink-400">monthly gross profit</p>
        </div>
        <Sparkline data={result.horizon} positive={profitable} height={56} />
      </div>

      {/* Spreadsheet rows */}
      <div className="mt-3 flex-1 overflow-auto pe-thin-scroll px-2 pb-2">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-ink-400">
              <th className="px-3 py-2 font-medium">Line item</th>
              <th className="px-3 py-2 text-right font-medium">Monthly</th>
              <th className="hidden px-3 py-2 text-right font-medium sm:table-cell">Per customer</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((r, idx) => {
              const isTotal = r.kind === 'margin';
              return (
                <tr
                  key={`${r.label}-${idx}`}
                  className={`border-t border-ink-700/40 transition-colors ${
                    isTotal ? 'bg-ink-800/60' : 'hover:bg-ink-800/30'
                  }`}
                >
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      {r.kind === 'revenue' && <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />}
                      {r.kind === 'cost' && <span className="h-1.5 w-1.5 rounded-full bg-warn-500" />}
                      {r.kind === 'margin' && <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />}
                      <span className={isTotal ? 'font-semibold text-ink-50' : 'text-ink-200'}>
                        {r.label}
                      </span>
                    </div>
                  </td>
                  <td
                    className={`px-3 py-2.5 text-right font-mono tabular-nums ${
                      isTotal
                        ? profitable
                          ? 'font-semibold text-accent-400'
                          : 'font-semibold text-err-400'
                        : r.kind === 'cost'
                          ? 'text-warn-400'
                          : 'text-ink-100'
                    }`}
                  >
                    {fullMoney(r.monthly)}
                  </td>
                  <td className="hidden px-3 py-2.5 text-right font-mono text-xs tabular-nums text-ink-300 sm:table-cell">
                    {r.perCustomer != null ? `$${Math.round(r.perCustomer).toLocaleString()}` : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer notes */}
      <div className="border-t border-ink-700/60 px-5 py-4">
        <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
          <DollarSign className="h-3.5 w-3.5" />
          ARPU vs cost-to-serve
        </div>
        <div className="mb-3 flex items-end gap-3">
          <span className="font-mono text-2xl font-bold text-ink-50">${Math.round(result.arpu).toLocaleString()}</span>
          <span className="mb-1 text-xs text-ink-400">
            vs ${Math.round(0).toLocaleString()} cost shown above
          </span>
        </div>
        <ul className="space-y-2">
          {result.notes.map((n, i) => (
            <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-ink-300">
              <AlertTriangle className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${n.includes('Break-even') ? 'text-accent-400' : 'text-gold-400'}`} />
              <span>{n}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Kpi({
  label,
  value,
  full,
  tone,
}: {
  label: string;
  value: string;
  full: string;
  tone: string;
}) {
  return (
    <div className="px-4 py-3.5">
      <p className="text-[10px] font-medium uppercase tracking-wider text-ink-400">{label}</p>
      <p className={`mt-1 font-mono text-xl font-bold tabular-nums ${tone}`} title={full}>
        {value}
      </p>
    </div>
  );
}
