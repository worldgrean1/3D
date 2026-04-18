import React from 'react';
import InspectorHeader from './InspectorHeader';
import { SliderRow, GradientSliderRow, DualSliderRow } from './SliderRows';

const AdvancedInspectorPanel = () => (
  <div className="flex flex-col text-text-primary font-ui w-full">
    <div className="border-b border-border-subtle relative">
      <InspectorHeader title="Post Processing" active={true} />
      <div className="py-3 bg-surface-1 flex flex-col gap-1">
        <SliderRow label="Bloom Power" value="0.8" fillPct="60%" />
        <SliderRow label="Threshold" value="1" fillPct="0%" handlePct="95%" />
      </div>
    </div>

    <div className="border-b border-border-subtle relative">
      <InspectorHeader title="Atmospherics" active={true} />
      <div className="py-3 bg-surface-1 flex flex-col gap-1">
        <SliderRow label="Density" value="45" unit="%" fillPct="60%" />
        <SliderRow label="Scatter" value="0.7" fillPct="85%" />
        <SliderRow label="Falloff" value="120" unit="m" fillPct="30%" />
      </div>
    </div>

    <div className="border-b border-border-subtle relative">
      <InspectorHeader title="Background" active={true} />
      <div className="py-3 bg-surface-1 flex flex-col gap-1">
        <GradientSliderRow label="Dark Zone" swatches={['#1a1a1a', '#333333', '#4d4d4d']} value="0" unit="%" fillPct="5%" />
        <GradientSliderRow label="Mid Zone" swatches={['#333333', '#4d4d4d', '#808080']} value="33" unit="%" fillPct="33%" />
        <GradientSliderRow label="Light Zone" swatches={['#808080', '#b3b3b3', '#e6e6e6']} value="66" unit="%" fillPct="66%" />
      </div>
    </div>

    <div className="border-b border-border-subtle relative">
      <InspectorHeader title="Visibility" active={true} />
      <div className="py-3 bg-surface-1 flex flex-col gap-1">
        <DualSliderRow label="Main Body" />
        <DualSliderRow label="Assemblies" />
        <DualSliderRow label="Environment" />
      </div>
    </div>
  </div>
);

export default AdvancedInspectorPanel;
