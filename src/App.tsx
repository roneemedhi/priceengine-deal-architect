import { useMemo, useState } from 'react';
import { Calculator, Cpu, RotateCcw } from 'lucide-react';
import { compute, defaultInputs } from '@/engine';
import type { Inputs, ModelId } from '@/types';
import { ModelMatrix } from '@/components/ModelMatrix';
import { ModelControls } from '@/components/ModelControls';
import { SimulationCard } from '@/components/SimulationCard';
import { CompareStrip } from '@/components/CompareStrip';

const MODELS: ModelId[] = ['outcome', 'consumption', 'tiered'];

export default function App() {
  const [model, setModel] = useState<ModelId>('outcome');
  const [inputs, setInputs] = useState<Inputs>(defaultInputs);

  const set = (patch: Partial<Inputs>) => setInputs((prev) => ({ ...prev, ...patch }));

  const result = useMemo(() => compute(model, inputs), [model, inputs]);
  const allResults = useMemo(
    () => Object.fromEntries(MODELS.map((m) => [m, compute(m, inputs)])) as Record<ModelId, ReturnType<typeof compute>>,
    [inputs],
  );

  const reset = () => setInputs(defaultInputs);

  return (
    <div className="min-h-screen pe-grid-bg">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-ink-700/50 bg-ink-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 shadow-glow">
              <Cpu className="h-5 w-5 text-ink-950" />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight text-ink-50">
                PriceEngine
              </h1>
              <p className="text-[11px] text-ink-400">Value-based pricing advisory workspace</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 rounded-full border border-ink-700/60 bg-ink-900/60 px-3 py-1.5 sm:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              <span className="text-[11px] font-medium text-ink-300">Client-side engine · live</span>
            </div>
            <button
              onClick={reset}
              className="flex items-center gap-1.5 rounded-full border border-ink-700/60 bg-ink-900/60 px-3 py-1.5 text-xs font-medium text-ink-200 transition-colors hover:border-ink-500 hover:text-ink-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Matrix */}
        <ModelMatrix active={model} onSelect={setModel} />

        {/* Comparison strip */}
        <div className="mt-7">
          <div className="mb-3 flex items-end justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-300">
              Model comparison
            </h2>
            <span className="text-[11px] text-ink-400">Same inputs, three architectures</span>
          </div>
          <CompareStrip models={MODELS} active={model} results={allResults} onSelect={setModel} />
        </div>

        {/* Workspace grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          {/* Controls panel */}
          <section className="rounded-2xl border border-ink-700/70 bg-ink-850/80 shadow-card">
            <div className="flex items-center justify-between border-b border-ink-700/60 px-5 py-4">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-brand-300" />
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-200">
                  Input variables
                </h2>
              </div>
              <span className="text-[11px] text-ink-400">Drag to recalculate</span>
            </div>
            <div className="px-5 py-5">
              <ModelControls model={model} inputs={inputs} set={set} />
            </div>
          </section>

          {/* Simulation panel */}
          <section className="min-h-[560px]">
            <SimulationCard result={result} />
          </section>
        </div>

        <footer className="mt-10 border-t border-ink-700/40 pt-5 text-center text-[11px] text-ink-500">
          PriceEngine · all micro-economic logic computed natively in your browser · no data leaves this page.
        </footer>
      </main>
    </div>
  );
}
