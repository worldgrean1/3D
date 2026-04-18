import React from 'react';
import { Square, Image } from 'lucide-react';

const SpinInput = ({ value, unit, className = '' }: { value: string; unit?: string; className?: string }) => (
  <div className={`flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-1 ${className}`}>
    <input
      type="text"
      defaultValue={value}
      className="bg-transparent text-[11px] font-mono text-text-primary w-full outline-none min-w-0"
    />
    {unit && <span className="text-[9px] text-text-muted flex-shrink-0 uppercase">{unit}</span>}
    <div className="flex flex-col gap-px flex-shrink-0">
      <button className="text-text-disabled hover:text-text-secondary leading-none text-[8px]">▲</button>
      <button className="text-text-disabled hover:text-text-secondary leading-none text-[8px]">▼</button>
    </div>
  </div>
);

interface BorderPanelProps {
  variant?: 'simple' | 'detailed';
}

const BORDER_STYLES = [
  { label: '■', title: 'Solid' },
  { label: '─', title: 'Thin' },
  { label: '- -', title: 'Dashed' },
  { label: '——', title: 'Medium' },
  { label: '— —', title: 'Long Dash' },
  { label: '— · —', title: 'Dash-dot' },
];

const BorderPanel = ({ variant = 'simple' }: BorderPanelProps) => {
  if (variant === 'detailed') {
    return (
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider w-10">Style:</span>
          <div className="flex items-center gap-1 flex-1">
            {BORDER_STYLES.map((s, i) => (
              <button
                key={i}
                title={s.title}
                className={`h-7 px-2 flex items-center justify-center rounded border transition-colors text-[9px] font-mono ${i === 0 ? 'border-brand/40 bg-brand/10 text-brand' : 'border-white/[0.08] hover:border-white/20 text-text-secondary'}`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-text-muted font-semibold w-12">Width:</span>
            <SpinInput value="0" unit="PX" className="flex-1" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] text-text-muted font-semibold w-14">Radius:</span>
            <SpinInput value="0" unit="PX" className="flex-1" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider w-12">Style:</span>
        <div className="flex items-center gap-1 bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-2">
          <div className="w-4 h-4 rounded-sm border border-white/20 bg-surface-0" />
          <span className="text-[11px] text-text-secondary">None</span>
        </div>
        <div className="flex items-center gap-1 ml-auto">
          {[Image, Square, Square, Square].map((Icon, i) => (
            <button key={i} className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary transition-colors">
              {i === 0 ? <Image size={11} /> : <span className={`font-mono text-[9px] ${['', '─', '- -'][i] ? 'tracking-tighter' : ''}`}>{['', '─', '- -', '——'][i]}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider w-12">Color:</span>
        <div className="flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-2 flex-1">
          <div className="w-4 h-4 rounded-sm border border-white/20 bg-surface-0" />
        </div>
        <button className="w-5 h-5 flex items-center justify-center text-text-disabled hover:text-text-secondary transition-colors text-[10px]">◁</button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold w-12">Width:</span>
          <SpinInput value="0" unit="PX" className="flex-1" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold w-14">Radius:</span>
          <SpinInput value="0" unit="PX" className="flex-1" />
        </div>
      </div>
    </div>
  );
};

export default BorderPanel;
