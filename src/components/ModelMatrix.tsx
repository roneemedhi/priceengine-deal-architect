import { ArrowUpRight, Gauge, Layers, TrendingUp } from 'lucide-react';
import type { ModelId } from '@/types';

type Meta = {
  id: ModelId;
  name: string;
  tagline: string;
  blurb: string;
  icon: typeof Gauge;
  accent: string;
  ring: string;
  glow: string;
  metric: string;
};

const MODELS: Meta[] = [
  {
    id: 'outcome',
    name: 'Outcome-Based',
    tagline: 'Pay for results, not seats',
    blurb: 'Price as a share of the measurable value your product creates. Highest alignment, highest ceiling.',
    icon: TrendingUp,
    accent: 'text-brand-300',
    ring: 'ring-brand-400/60',
    glow: 'from-brand-500/20',
    metric: 'Capture rate',
  },
  {
    id: 'consumption',
    name: 'Consumption-Based',
    tagline: 'Meter what you deliver',
    blurb: 'Charge per unit of usage. Aligns cost with load and scales frictionlessly with adoption.',
    icon: Gauge,
    accent: 'text-accent-400',
    ring: 'ring-accent-500/60',
    glow: 'from-accent-500/20',
    metric: 'Unit margin',
  },
  {
    id: 'tiered',
    name: 'Tiered SaaS',
    tagline: 'Package the ladder',
    blurb: 'Fixed monthly tiers segment customers by willingness to pay. Predictable revenue, easy to sell.',
    icon: Layers,
    accent: 'text-gold-400',
    ring: 'ring-gold-500/60',
    glow: 'from-gold-500/20',
    metric: 'Blended ARPU',
  },
];

type Props = {
  active: ModelId;
  onSelect: (id: ModelId) => void;
};

export function ModelMatrix({ active, onSelect }: Props) {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-300">
            Pricing Architecture Matrix
          </h2>
          <p className="mt-1 text-xs text-ink-400">
            Select a billing model to drive the simulation. Each block reshapes the entire engine.
          </p>
        </div>
        <span className="hidden text-xs text-ink-400 sm:block">3 models</span>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {MODELS.map((m) => {
          const isActive = m.id === active;
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              onClick={() => onSelect(m.id)}
              className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                isActive
                  ? `border-transparent ring-2 ${m.ring} bg-ink-800 shadow-glow`
                  : 'border-ink-700/70 bg-ink-850/80 hover:border-ink-600 hover:bg-ink-800'
              }`}
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-gradient-radial ${m.glow} to-transparent opacity-0 transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'group-hover:opacity-60'
                }`}
                style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.12), transparent 70%)' }}
              />
              <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border border-ink-600/60 bg-ink-900/80 ${m.accent}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <ArrowUpRight
                  className={`h-4 w-4 transition-all duration-300 ${
                    isActive ? `${m.accent} translate-x-0 translate-y-0 opacity-100` : 'translate-y-1 text-ink-500 opacity-0 group-hover:opacity-100'
                  }`}
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink-50">{m.name}</h3>
              <p className={`mt-0.5 text-xs font-medium ${m.accent}`}>{m.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">{m.blurb}</p>
              <div className="mt-4 flex items-center justify-between border-t border-ink-700/60 pt-3">
                <span className="text-[11px] uppercase tracking-wider text-ink-400">Key lever</span>
                <span className={`text-xs font-semibold ${m.accent}`}>{m.metric}</span>
              </div>
              {isActive && (
                <span className="absolute left-5 top-5 flex h-2.5 w-2.5">
                  <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${m.accent.replace('text-', 'bg-')}/60`} />
                  <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${m.accent.replace('text-', 'bg-')}`} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
