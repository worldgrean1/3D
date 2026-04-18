import React from 'react';
import { ChevronDown } from 'lucide-react';
import TypographyPanel from './TypographyPanel';
import BackgroundPanel from './BackgroundPanel';
import BorderPanel from './BorderPanel';

const TypographyRail = () => (
  <div className="w-[260px] bg-surface-1 border-r border-white/[0.06] flex flex-col flex-shrink-0 h-full overflow-hidden">
    <div className="flex-1 overflow-y-auto">
      <div className="border-b border-white/[0.06]">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <ChevronDown size={11} className="text-text-muted" />
            <span className="text-[11px] font-bold text-text-primary tracking-wide">Typography</span>
            <div className="ml-auto flex items-center gap-1">
              <span className="text-[9px] text-text-disabled border border-white/[0.06] px-1.5 py-0.5 rounded">□</span>
              <span className="text-[9px] text-text-disabled border border-white/[0.06] px-1.5 py-0.5 rounded">✓</span>
              <span className="text-[10px] text-text-muted font-semibold ml-1">Advanced</span>
            </div>
          </div>
          <TypographyPanel />
        </div>
      </div>

      <div className="border-b border-white/[0.06]">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <ChevronDown size={11} className="text-text-muted" />
            <span className="text-[11px] font-bold text-text-primary tracking-wide">Background</span>
          </div>
          <BackgroundPanel />
        </div>
      </div>

      <div className="border-b border-white/[0.06]">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <ChevronDown size={11} className="text-text-muted" />
            <span className="text-[11px] font-bold text-text-primary tracking-wide">Border</span>
          </div>
          <BorderPanel variant="simple" />
        </div>
      </div>

      <div className="border-b border-white/[0.06]">
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <ChevronDown size={11} className="text-text-muted" />
            <span className="text-[11px] font-bold text-text-primary tracking-wide">Border</span>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider w-12">Style:</span>
              <div className="flex items-center gap-1">
                {['□', '□', '─', '- -', '— —', '——'].map((s, i) => (
                  <button key={i} className={`w-7 h-6 flex items-center justify-center rounded border text-[9px] transition-colors ${i === 0 ? 'border-brand/40 bg-brand/10 text-brand' : 'border-white/[0.08] hover:border-white/20 text-text-secondary'}`}>{s}</button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-5 h-5 rounded-full border border-white/20 bg-surface-3 flex items-center justify-center">
                <span className="text-[8px] text-text-muted">↺</span>
              </button>
              <span className="text-[10px] text-text-muted">Corder:</span>
              <div className="flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-1">
                <div className="w-4 h-4 rounded-sm border border-white/20 bg-surface-0" />
                <span className="text-[11px] text-text-secondary">None</span>
              </div>
              <span className="text-[10px] text-text-muted ml-2">Radius:</span>
              <div className="flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1 gap-1 w-14">
                <span className="text-[11px] font-mono text-text-primary">0</span>
                <span className="text-[9px] text-text-muted uppercase">PX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default TypographyRail;
