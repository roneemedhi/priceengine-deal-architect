import { DollarSign, Percent, Users, Zap } from 'lucide-react';
import type { Inputs, ModelId } from '@/types';
import { Slider } from './Slider';

type Props = {
  model: ModelId;
  inputs: Inputs;
  set: (patch: Partial<Inputs>) => void;
};

const money = (v: number) => `$${Math.round(v).toLocaleString()}`;
const pct = (v: number) => `${Math.round(v * 100)}%`;
const num = (v: number) => v.toLocaleString();

export function ModelControls({ model, inputs, set }: Props) {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
      {/* Shared operating levers — always shown */}
      <div className="sm:col-span-2 -mb-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
          Operating levers
        </p>
      </div>
      <Slider
        label="Paying customers"
        icon={<Users className="h-4 w-4 text-ink-300" />}
        value={inputs.customers}
        min={10}
        max={5000}
        step={10}
        format={num}
        fill="#22d3ee"
        hint="Size of the customer segment billed each month."
        onChange={(v) => set({ customers: v })}
      />
      <Slider
        label="Cost to serve / customer"
        icon={<DollarSign className="h-4 w-4 text-ink-300" />}
        value={inputs.costToServe}
        min={0}
        max={250}
        step={1}
        format={money}
        fill="#fb923c"
        hint="Support, onboarding, and account cost per customer per month."
        onChange={(v) => set({ costToServe: v })}
      />
      <Slider
        label="Fixed platform cost"
        icon={<DollarSign className="h-4 w-4 text-ink-300" />}
        value={inputs.fixedCost}
        min={0}
        max={150000}
        step={1000}
        format={money}
        fill="#fb923c"
        hint="Infra, payroll, and overhead that doesn't scale with customers."
        onChange={(v) => set({ fixedCost: v })}
      />

      {model === 'outcome' && (
        <>
          <div className="sm:col-span-2 -mb-1 mt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-300">
              Outcome levers
            </p>
          </div>
          <Slider
            label="Value created per outcome"
            icon={<DollarSign className="h-4 w-4 text-brand-300" />}
            value={inputs.outcomeValue}
            min={100}
            max={20000}
            step={100}
            format={money}
            fill="#22d3ee"
            onChange={(v) => set({ outcomeValue: v })}
          />
          <Slider
            label="Outcomes per customer / mo"
            icon={<Zap className="h-4 w-4 text-brand-300" />}
            value={inputs.outcomesPerCustomer}
            min={0.1}
            max={10}
            step={0.1}
            format={(v) => v.toFixed(1)}
            fill="#22d3ee"
            onChange={(v) => set({ outcomesPerCustomer: v })}
          />
          <Slider
            label="Value capture rate"
            icon={<Percent className="h-4 w-4 text-brand-300" />}
            value={inputs.captureRate}
            min={0.02}
            max={0.5}
            step={0.01}
            format={pct}
            fill="#22d3ee"
            hint="Share of created value you charge back. The core lever of outcome pricing."
            onChange={(v) => set({ captureRate: v })}
          />
        </>
      )}

      {model === 'consumption' && (
        <>
          <div className="sm:col-span-2 -mb-1 mt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-400">
              Consumption levers
            </p>
          </div>
          <Slider
            label="Units consumed / customer"
            icon={<Zap className="h-4 w-4 text-accent-400" />}
            value={inputs.unitsPerCustomer}
            min={0}
            max={1000}
            step={5}
            format={num}
            fill="#34d399"
            onChange={(v) => set({ unitsPerCustomer: v })}
          />
          <Slider
            label="Price per unit"
            icon={<DollarSign className="h-4 w-4 text-accent-400" />}
            value={inputs.pricePerUnit}
            min={0.01}
            max={5}
            step={0.01}
            format={(v) => `$${v.toFixed(2)}`}
            fill="#34d399"
            onChange={(v) => set({ pricePerUnit: v })}
          />
          <Slider
            label="Variable cost per unit"
            icon={<DollarSign className="h-4 w-4 text-accent-400" />}
            value={inputs.costPerUnit}
            min={0}
            max={2}
            step={0.01}
            format={(v) => `$${v.toFixed(2)}`}
            fill="#fb923c"
            hint="Direct cost of delivering one consumed unit (compute, API, bandwidth)."
            onChange={(v) => set({ costPerUnit: v })}
          />
        </>
      )}

      {model === 'tiered' && (
        <>
          <div className="sm:col-span-2 -mb-1 mt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-400">
              Tier levers
            </p>
          </div>
          <Slider
            label="Base tier price / mo"
            icon={<DollarSign className="h-4 w-4 text-gold-400" />}
            value={inputs.basePrice}
            min={9}
            max={999}
            step={1}
            format={money}
            fill="#fbbf24"
            onChange={(v) => set({ basePrice: v })}
          />
          <Slider
            label="Base tier share"
            icon={<Percent className="h-4 w-4 text-gold-400" />}
            value={inputs.baseShare}
            min={0.1}
            max={0.9}
            step={0.05}
            format={pct}
            fill="#fbbf24"
            onChange={(v) => set({ baseShare: v })}
          />
          <Slider
            label="Growth tier price / mo"
            icon={<DollarSign className="h-4 w-4 text-gold-400" />}
            value={inputs.growthPrice}
            min={49}
            max={2999}
            step={1}
            format={money}
            fill="#fbbf24"
            onChange={(v) => set({ growthPrice: v })}
          />
          <Slider
            label="Growth tier share"
            icon={<Percent className="h-4 w-4 text-gold-400" />}
            value={inputs.growthShare}
            min={0.05}
            max={0.8}
            step={0.05}
            format={pct}
            fill="#fbbf24"
            hint="Scale tier automatically gets the remaining share."
            onChange={(v) => set({ growthShare: v })}
          />
          <Slider
            label="Scale tier price / mo"
            icon={<DollarSign className="h-4 w-4 text-gold-400" />}
            value={inputs.scalePrice}
            min={199}
            max={9999}
            step={1}
            format={money}
            fill="#fbbf24"
            onChange={(v) => set({ scalePrice: v })}
          />
        </>
      )}
    </div>
  );
}
