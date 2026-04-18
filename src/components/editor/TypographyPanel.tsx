import React, { useState } from 'react';
import { ChevronDown, AlignLeft, AlignCenter, AlignRight, AlignJustify, Bold, Italic, Strikethrough, Underline } from 'lucide-react';

const SpinInput = ({ value, unit }: { value: string; unit?: string }) => (
  <div className="flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-1 flex-1">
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

const TypographyPanel = () => {
  const [weight, setWeight] = useState('300 - Light');

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 pb-2 border-b border-white/[0.06]">
        <span className="text-[11px] text-text-muted font-semibold tracking-wider">Aa</span>
        <div className="flex-1 flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1.5 gap-1">
          <span className="text-[11px] text-text-primary flex-1 font-medium">Akkurat</span>
          <ChevronDown size={11} className="text-text-muted" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Advanced</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[10px] text-text-muted font-semibold tracking-wider">AAA</span>
        <div className="flex-1 flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1.5 gap-1">
          <span className="text-[11px] text-text-secondary flex-1">{weight}</span>
          <ChevronDown size={11} className="text-text-muted" />
        </div>
        <div className="flex items-center gap-1">
          <button className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors text-[11px] font-medium">Aa</button>
          <button className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors"><Bold size={11} /></button>
          <button className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors"><Italic size={11} /></button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-[10px] text-text-muted font-semibold">A</span>
        <div className="flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-1 w-14">
          <div className="w-4 h-4 rounded-sm bg-white border border-white/20 flex-shrink-0" />
          <span className="text-[11px] text-text-primary font-medium flex-1">white</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] text-text-muted font-semibold uppercase tracking-wider w-5">AA</span>
          <SpinInput value="50" unit="PX" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] text-text-muted font-semibold uppercase w-3">↕</span>
          <SpinInput value="60" unit="PX" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] text-text-muted font-semibold uppercase tracking-wider w-5">AIA</span>
          <SpinInput value="-0.01" unit="EM" />
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[9px] text-text-muted w-3">≡</span>
          <SpinInput value="0" />
        </div>
      </div>

      <div className="flex items-center gap-1 pt-1">
        {[AlignLeft, AlignCenter, AlignRight, AlignJustify].map((Icon, i) => (
          <button key={i} className={`w-7 h-7 flex items-center justify-center rounded border transition-colors ${i === 0 ? 'border-brand/40 bg-brand/10 text-brand' : 'border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary'}`}>
            <Icon size={11} />
          </button>
        ))}
        <div className="w-px h-5 bg-white/[0.08] mx-1" />
        {['A', 'X', 'TT', 'Tt', 'tt'].map((label, i) => (
          <button key={i} className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors text-[9px] font-bold">
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-1">
        {['AA', 'X', 'TT', 'Tt', 'tt'].map((label, i) => (
          <button key={i} className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors text-[9px] font-bold">
            {label}
          </button>
        ))}
        <div className="w-px h-5 bg-white/[0.08] mx-1" />
        {['DIR', 'LTR', 'RTL'].map((label, i) => (
          <button key={i} className="px-2 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors text-[8px] font-semibold tracking-wider">
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 pt-1">
        <span className="text-[9px] text-text-muted">≡≡</span>
        <div className="flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-1 flex-1">
          <span className="text-[11px] text-text-secondary flex-1">Auto</span>
          <div className="flex flex-col gap-px">
            <button className="text-text-disabled leading-none text-[8px]">▲</button>
            <button className="text-text-disabled leading-none text-[8px]">▼</button>
          </div>
        </div>
        <button className="w-7 h-7 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary transition-colors">
          <span className="text-[11px]">⚙</span>
        </button>
      </div>
    </div>
  );
};

export default TypographyPanel;
