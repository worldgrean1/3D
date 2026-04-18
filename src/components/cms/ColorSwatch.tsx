import React from 'react';

interface ColorSwatchProps {
  label: string;
  color: string;
}

const ColorSwatch = ({ label, color }: ColorSwatchProps) => (
  <div className="flex items-center gap-2">
    <span className="text-[10px] text-text-muted uppercase tracking-wider w-24 flex-shrink-0">{label}</span>
    <div className="flex items-center gap-1.5 flex-1">
      <div
        className="w-5 h-5 rounded-sm border border-white/10 flex-shrink-0"
        style={{ backgroundColor: color }}
      ></div>
      <span className="text-[10px] font-mono text-text-secondary">{color.toUpperCase()}</span>
    </div>
  </div>
);

export default ColorSwatch;
