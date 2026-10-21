import { useEffect, useRef, useState } from 'react';

type Props = {
  data: number[];
  positive?: boolean;
  height?: number;
};

export function Sparkline({ data, positive = true, height = 40 }: Props) {
  const [width, setWidth] = useState(120);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      setWidth(entries[0].contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const span = max - min || 1;
  const pad = 3;
  const usableH = height - pad * 2;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = pad + usableH - ((d - min) / span) * usableH;
    return [x, y] as const;
  });

  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `0,${height} ${line} ${width},${height}`;
  const stroke = positive ? '#34d399' : '#f87171';
  const fill = positive ? 'rgba(52,211,153,0.18)' : 'rgba(248,113,113,0.18)';

  return (
    <div ref={ref} className="w-full" style={{ height }}>
      <svg width={width} height={height} className="block">
        <polygon points={area} fill={fill} />
        <polyline points={line} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        {points.length > 0 && (
          <circle cx={points[points.length - 1][0]} cy={points[points.length - 1][1]} r={3.5} fill={stroke} />
        )}
      </svg>
    </div>
  );
}
