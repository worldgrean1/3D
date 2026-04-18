import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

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

interface DropShadowPanelProps {
  useToggle?: boolean;
}

const DropShadowPanel = ({ useToggle = false }: DropShadowPanelProps) => {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-text-primary tracking-wide">Drop Shadow</span>
        {useToggle ? (
          <button
            onClick={() => setEnabled(!enabled)}
            className={`relative w-10 h-5 rounded-full border transition-colors ${enabled ? 'bg-brand border-brand/60' : 'bg-surface-3 border-white/[0.08]'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </button>
        ) : (
          <div className="flex items-center gap-1">
            <button className="bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 text-[10px] font-semibold text-text-secondary hover:border-white/20 transition-colors">
              OFF
            </button>
            <ChevronDown size={12} className="text-text-muted" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold w-16">X Offset:</span>
          <SpinInput value="0" unit="PX" className="flex-1" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold w-16">Y Offset:</span>
          <SpinInput value="0" unit="PX" className="flex-1" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold w-16">Blur:</span>
          <SpinInput value="5" unit="PX" className="flex-1" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-text-muted font-semibold w-16">Spread:</span>
          <SpinInput value="0" unit="PX" className="flex-1" />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[10px] text-text-muted font-semibold w-12">Color:</span>
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-sm border border-white/20 bg-black" />
          <span className="text-[10px] font-mono text-text-secondary">#000000</span>
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <div className="w-5 h-5 rounded-full border border-white/20 bg-black/75" />
          <span className="text-[10px] font-mono text-text-secondary">75% Opacity</span>
        </div>
      </div>
    </div>
  );
};

export default DropShadowPanel;
