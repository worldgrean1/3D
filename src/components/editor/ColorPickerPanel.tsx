import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const HUE_STOPS = [
  '#ff0000', '#ff8000', '#ffff00', '#00ff00',
  '#00ffff', '#0000ff', '#8000ff', '#ff00ff', '#ff0000',
];

interface ColorPickerPanelProps {
  hex?: string;
}

const ColorPickerPanel = ({ hex = '#ffffff' }: ColorPickerPanelProps) => {
  const [activeHex, setActiveHex] = useState(hex);
  const r = parseInt(activeHex.slice(1, 3), 16);
  const g = parseInt(activeHex.slice(3, 5), 16);
  const b = parseInt(activeHex.slice(5, 7), 16);

  return (
    <div className="space-y-2.5">
      <div
        className="w-full rounded-md border border-white/[0.08] relative overflow-hidden"
        style={{ height: 130, background: `linear-gradient(to right, #fff, ${activeHex}), linear-gradient(to top, #000, transparent)`, backgroundBlendMode: 'multiply' }}
      >
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, #fff, transparent)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #000, transparent)' }} />
        <div
          className="absolute w-4 h-4 rounded-full border-2 border-white shadow-md -translate-x-1/2 -translate-y-1/2"
          style={{ left: '90%', top: '20%', backgroundColor: activeHex }}
        />
      </div>

      <div
        className="w-full h-3 rounded-full border border-white/[0.08] cursor-pointer"
        style={{ background: `linear-gradient(to right, ${HUE_STOPS.join(', ')})` }}
      />

      <div className="grid grid-cols-[auto_1fr_auto_auto_auto] items-center gap-2">
        <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider">HEX</span>
        <div className="flex items-center bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1 gap-1">
          <input
            type="text"
            value={activeHex}
            onChange={e => setActiveHex(e.target.value)}
            className="bg-transparent text-[11px] font-mono text-text-primary w-full outline-none"
          />
          <ChevronDown size={10} className="text-text-muted flex-shrink-0" />
        </div>
        <span className="text-[10px] font-mono text-text-secondary tabular-nums">{r}</span>
        <span className="text-[10px] font-mono text-text-secondary tabular-nums">{g}</span>
        <span className="text-[10px] font-mono text-text-secondary tabular-nums">{b}</span>
      </div>

      <div className="grid grid-cols-[auto_1fr_auto_1fr_auto_1fr] items-center gap-1.5">
        <span className="text-[10px] text-text-muted font-semibold">RGB</span>
        {[r, `${g}, ${b}`].map((v, i) => (
          <div key={i} className="bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1 col-span-1">
            <span className="text-[10px] font-mono text-text-secondary">{v}</span>
          </div>
        ))}
        <span className="text-[10px] text-text-muted font-semibold">HSL</span>
        <div className="bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1 col-span-1">
          <span className="text-[10px] font-mono text-text-secondary">H:0, 0%</span>
        </div>
      </div>

      <div className="grid grid-cols-[auto_1fr_auto_1fr] items-center gap-1.5">
        <span className="text-[10px] text-text-muted font-semibold">HSL</span>
        <div className="bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1">
          <span className="text-[10px] font-mono text-text-secondary">0</span>
        </div>
        <span className="text-[10px] text-text-muted font-semibold">L:</span>
        <div className="bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1">
          <span className="text-[10px] font-mono text-text-secondary">100 %</span>
        </div>
      </div>
    </div>
  );
};

export default ColorPickerPanel;
