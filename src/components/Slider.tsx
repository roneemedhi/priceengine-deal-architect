import { useId } from 'react';

type Props = {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format?: (v: number) => string;
  fill?: string;
  icon?: React.ReactNode;
  hint?: string;
};

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
  fill = '#22d3ee',
  icon,
  hint,
}: Props) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  const display = format ? format(value) : String(value);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-ink-200">
          {icon}
          {label}
        </label>
        <span
          className="rounded-md bg-ink-900/80 px-2 py-0.5 font-mono text-sm font-semibold text-ink-50 tabular-nums"
          style={{ color: fill }}
        >
          {display}
        </span>
      </div>
      <input
        id={id}
        type="range"
        className="pe-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ ['--pct' as string]: `${pct}%`, ['--fill' as string]: fill }}
      />
      {hint && <p className="text-[11px] leading-relaxed text-ink-400">{hint}</p>}
    </div>
  );
}
