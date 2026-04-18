import React from 'react';
import SliderHandle from './SliderHandle';

interface SliderRowProps {
  label: string;
  value: string;
  unit?: string;
  fillPct: string;
  handlePct?: string;
}

export const SliderRow = ({ label, value, unit, fillPct, handlePct }: SliderRowProps) => (
  <div className="grid grid-cols-[90px_52px_1fr] gap-3 items-center py-1 px-4">
    <span className="text-xs text-text-secondary font-medium">{label}</span>
    <div className="bg-surface-0 border border-border-subtle text-center py-1 rounded-md flex items-center justify-center gap-0.5">
      <span className="text-xs font-medium text-text-primary">{value}</span>
      {unit && <span className="text-[10px] text-text-muted -ml-0.5">{unit}</span>}
    </div>
    <div className="h-5 bg-surface-0 border border-border-subtle relative rounded-md overflow-visible">
      <div className="h-full bg-brand/15 rounded-l-md absolute left-0 top-0" style={{ width: fillPct }}></div>
      <SliderHandle position={handlePct ?? fillPct} />
    </div>
  </div>
);

interface GradientSliderRowProps {
  label: string;
  swatches: string[];
  value: string;
  unit?: string;
  fillPct: string;
}

export const GradientSliderRow = ({ label, swatches, value, unit, fillPct }: GradientSliderRowProps) => (
  <div className="grid grid-cols-[85px_48px_48px_1fr] gap-2 items-center py-1 px-4">
    <span className="text-xs text-text-secondary font-medium">{label}</span>
    <div className="h-5 flex w-full border border-border-subtle rounded-md overflow-hidden">
      {swatches.map((col, i) => (
        <div key={i} className="h-full flex-1" style={{ backgroundColor: col }}></div>
      ))}
    </div>
    <div className="bg-surface-0 border border-border-subtle text-center py-1 rounded-md flex items-center justify-center gap-0.5">
      <span className="text-xs font-medium text-text-primary">{value}</span>
      {unit && <span className="text-[10px] text-text-muted -ml-0.5">{unit}</span>}
    </div>
    <div className="h-5 bg-surface-0 border border-border-subtle relative rounded-md overflow-visible">
      <div className="h-full bg-brand/15 rounded-l-md absolute left-0 top-0" style={{ width: fillPct }}></div>
      <SliderHandle position={fillPct} />
    </div>
  </div>
);

interface DualSliderRowProps {
  label: string;
}

export const DualSliderRow = ({ label }: DualSliderRowProps) => (
  <div className="grid grid-cols-[90px_1fr] gap-3 items-start py-1.5 px-4">
    <span className="text-xs text-text-secondary font-medium mt-1">{label}</span>
    <div className="flex flex-col gap-1.5">
      <div className="grid grid-cols-[52px_1fr] gap-2">
        <div className="bg-surface-0 border border-border-subtle text-center py-1 rounded-md flex items-center justify-center gap-0.5">
          <span className="text-xs font-medium text-text-primary">0</span>
          <span className="text-[10px] text-text-muted -ml-0.5">s</span>
        </div>
        <div className="h-5 bg-surface-0 border border-border-subtle relative rounded-md overflow-visible">
          <SliderHandle position="5%" />
        </div>
      </div>
      <div className="grid grid-cols-[52px_1fr] gap-2">
        <div className="bg-surface-0 border border-border-subtle text-center py-1 rounded-md flex items-center justify-center gap-0.5">
          <span className="text-xs font-medium text-text-primary">100</span>
          <span className="text-[10px] text-text-muted -ml-0.5">s</span>
        </div>
        <div className="h-5 bg-surface-0 border border-border-subtle relative rounded-md overflow-visible">
          <div className="h-full bg-brand/15 rounded-md absolute left-0 top-0 w-full"></div>
          <SliderHandle position="95%" />
        </div>
      </div>
    </div>
  </div>
);
