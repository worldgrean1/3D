import React from 'react';

interface ScrollBarProps {
  value?: number;
}

const ScrollBar = ({ value = 0 }: ScrollBarProps) => (
  <div className="h-9 bg-surface-1 border-t border-white/[0.06] flex items-center px-4 gap-3 flex-shrink-0">
    <span className="text-[10px] font-semibold text-text-muted tracking-widest uppercase">Scroll</span>
    <div className="w-3 h-3 rounded-full bg-brand flex-shrink-0"></div>
    <div className="flex-1 h-[2px] bg-surface-3 rounded-full relative">
      <div
        className="absolute left-0 top-0 h-full bg-brand/40 rounded-full"
        style={{ width: `${value}%` }}
      ></div>
    </div>
    <span className="text-[10px] font-mono text-brand font-semibold">{value.toFixed(1)}%</span>
  </div>
);

export default ScrollBar;
