import React, { useState } from 'react';
import { LayoutGrid, ChevronDown } from 'lucide-react';

type DisplayMode = 'Block' | 'Flex' | 'Grid' | 'None';

const NodeLayoutPanel = () => {
  const [display, setDisplay] = useState<DisplayMode>('Block');

  const displayOptions: DisplayMode[] = ['Block', 'Flex', 'Grid', 'None'];

  return (
    <div className="border-b border-white/[0.06]">
      <div className="flex items-center justify-between px-4 py-2.5 cursor-pointer hover:bg-white/[0.02] transition-colors">
        <div className="flex items-center gap-2">
          <LayoutGrid size={11} className="text-brand-teal" />
          <span className="text-[10px] font-bold text-text-secondary tracking-wider uppercase">Layout</span>
        </div>
        <ChevronDown size={11} className="text-text-muted" />
      </div>
      <div className="px-4 pb-4 space-y-3">
        <div>
          <div className="text-[9px] text-text-muted uppercase tracking-wider mb-2">DISPLAY</div>
          <div className="flex rounded-md overflow-hidden border border-white/[0.08]">
            {displayOptions.map((opt) => (
              <button
                key={opt}
                className={`flex-1 text-[10px] font-semibold py-1.5 transition-colors ${
                  display === opt
                    ? 'bg-brand-teal/20 text-brand-teal border-brand-teal/30'
                    : 'text-text-muted hover:text-text-secondary hover:bg-white/[0.04]'
                }`}
                onClick={() => setDisplay(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">POSITION</div>
          <div className="flex items-center justify-between bg-surface-0 border border-white/[0.08] rounded-md px-3 py-1.5 cursor-pointer">
            <span className="text-[11px] text-text-primary">Static</span>
            <ChevronDown size={10} className="text-text-muted" />
          </div>
        </div>

        <div>
          <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">Z-INDEX</div>
          <div className="bg-surface-0 border border-white/[0.08] rounded-md px-3 py-1.5">
            <span className="text-[11px] text-text-muted">--</span>
          </div>
        </div>

        <div>
          <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">OVERFLOW</div>
          <div className="flex rounded-md overflow-hidden border border-white/[0.08]">
            <button className="flex-1 py-1.5 flex items-center justify-center bg-brand-teal/20 text-brand-teal border-r border-white/[0.06]">
              <span className="text-[9px]">⊙</span>
            </button>
            <button className="flex-1 py-1.5 flex items-center justify-center text-text-muted hover:text-text-secondary border-r border-white/[0.06]">
              <span className="text-[10px] font-mono">—</span>
            </button>
            <button className="flex-1 py-1.5 flex items-center justify-center text-text-muted hover:text-text-secondary">
              <span className="text-[9px]">↕</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeLayoutPanel;
