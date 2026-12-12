'use client';

import { useState, type FC } from 'react';

export interface ComponentRangeCardProps {
  defaultRange?: [number, number];
  min?: number;
  max?: number;
  step?: number;
  title?: string;
  description?: string;
  onApply?: (range: [number, number]) => void;
  onCancel?: (range: [number, number]) => void;
}

export const ComponentRangeCard: FC<ComponentRangeCardProps> = ({
  defaultRange = [1, 5],
  min = 1,
  max = 20,
  step = 1,
  title = 'Component quantity',
  description = 'Choose the quantity range for the components you need.',
  onApply,
  onCancel,
}) => {
  const [range, setRange] = useState<[number, number]>(defaultRange);

  const updateMin = (value: number) => setRange([Math.min(value, range[1] - step), range[1]]);
  const updateMax = (value: number) => setRange([range[0], Math.max(value, range[0] + step)]);

  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 text-white shadow-2xl backdrop-blur-md sm:p-6">
      <div className="mb-5">
        <span className="font-manrope text-[11px] uppercase tracking-[0.18em] text-[#AFDDFF]">[ COMPONENT_RANGE ]</span>
        <h3 className="mt-2 font-graphik text-2xl">{title}</h3>
        <p className="mt-2 font-manrope text-sm leading-5 text-white/55">{description}</p>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between font-manrope text-xs text-white/50">
          <span>{min} component</span><span>{max} components</span>
        </div>
        <div className="relative h-8">
          <div className="absolute top-3 h-2 w-full rounded-full bg-white/15" />
          <div
            className="absolute top-3 h-2 rounded-full bg-[#AFDDFF]"
            style={{ left: `${((range[0] - min) / (max - min)) * 100}%`, right: `${100 - ((range[1] - min) / (max - min)) * 100}%` }}
          />
          <input aria-label="Minimum component quantity" type="range" min={min} max={max} step={step} value={range[0]} onChange={(e) => updateMin(Number(e.target.value))} className="range-input" />
          <input aria-label="Maximum component quantity" type="range" min={min} max={max} step={step} value={range[1]} onChange={(e) => updateMax(Number(e.target.value))} className="range-input" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 font-manrope">
        {(['Minimum', 'Maximum'] as const).map((label, index) => (
          <div key={label} className="rounded-2xl bg-black/30 p-4">
            <span className="text-[10px] uppercase tracking-wider text-white/45">{label}</span>
            <strong className="mt-1 block text-2xl text-[#AFDDFF]">{range[index]}</strong>
          </div>
        ))}
      </div>

      <div className="mt-5 flex gap-3">
        <button type="button" className="flex-1 rounded-full bg-[#AFDDFF] py-2.5 text-sm font-bold text-black hover:bg-[#c8e8ff]" onClick={() => onApply?.(range)}>Use range</button>
        <button type="button" className="flex-1 rounded-full border border-white/15 py-2.5 text-sm font-bold text-white/65 hover:bg-white/10" onClick={() => { setRange(defaultRange); onCancel?.(defaultRange); }}>Reset</button>
      </div>
    </div>
  );
};
