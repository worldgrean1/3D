import React from 'react';
import { LayoutGrid, Home, Monitor, RefreshCw, Play, Radio } from 'lucide-react';

interface TopBarProps {
  module: string;
  subModule?: string;
  activeSection: string;
  applyLabel?: string;
}

const TopBar = ({ module, subModule, activeSection, applyLabel = 'Apply Content' }: TopBarProps) => (
  <div className="h-14 bg-surface-1 border-b border-white/[0.08] flex items-center px-3 gap-0 flex-shrink-0 min-w-0 overflow-hidden">
    <div className="flex items-center gap-1 mr-3 flex-shrink-0">
      <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center flex-shrink-0">
        <span className="text-white text-xs font-bold tracking-tight">TL</span>
      </div>
    </div>

    <div className="flex items-center gap-0 text-xs font-medium flex-shrink-0">
      <button className="hidden lg:flex items-center gap-1.5 px-2 py-1.5 text-text-secondary hover:text-text-primary transition-colors">
        <Home size={12} />
        <span className="hidden xl:inline">CMS STUDIO</span>
      </button>
      <span className="hidden lg:inline text-text-disabled">/</span>
      {subModule && (
        <>
          <button className="hidden xl:flex items-center gap-1.5 px-2 py-1.5 text-text-secondary hover:text-text-primary transition-colors">
            <span>{subModule.toUpperCase()}</span>
          </button>
          <span className="hidden xl:inline text-text-disabled">/</span>
        </>
      )}
      <button className="flex items-center gap-1.5 px-2 py-1.5 bg-brand/15 text-brand rounded-sm border border-brand/30 text-[11px]">
        <Monitor size={11} />
        <span className="truncate max-w-[100px] xl:max-w-none">{activeSection.toUpperCase()}</span>
      </button>
    </div>

    <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
      <button className="bg-brand hover:bg-brand-soft text-white text-[11px] font-semibold px-3 py-1.5 rounded-md transition-colors whitespace-nowrap">
        {applyLabel}
      </button>
      <button className="hidden lg:flex text-text-secondary hover:text-text-primary text-[11px] font-medium px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/20 transition-colors">
        Reset
      </button>
      <button className="hidden xl:flex text-text-secondary hover:text-text-primary text-[11px] font-medium px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/20 transition-colors">
        F-Reset
      </button>
      <div className="flex items-center gap-1">
        <button className="w-7 h-7 flex items-center justify-center rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors">
          <LayoutGrid size={13} />
        </button>
        <button className="hidden lg:flex w-7 h-7 items-center justify-center rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors">
          <RefreshCw size={11} />
        </button>
      </div>
      <button className="hidden xl:flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1.5 rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors whitespace-nowrap">
        <Play size={10} /> Play Seq
      </button>
      <button className="flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-md bg-success/10 border border-success/30 text-success whitespace-nowrap">
        <Radio size={10} /> Live
      </button>
    </div>
  </div>
);

export default TopBar;
