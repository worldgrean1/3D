import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import AdvancedInspectorPanel from '../components/inspector/AdvancedInspectorPanel';

const AdvancedInspectorSection = () => (
  <div className="mt-12 pt-12 border-t border-border-subtle">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-7 h-7 bg-surface-2 border border-border-default rounded-lg flex items-center justify-center">
        <SlidersHorizontal size={14} className="text-text-secondary" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Inspector Components</h2>
        <p className="text-xs text-text-muted">Advanced panel with sliders and controls</p>
      </div>
    </div>

    <div className="flex justify-start">
      <div className="w-full max-w-[380px] bg-surface-1 border border-border-default rounded-xl overflow-hidden panel-shadow-lg">
        <AdvancedInspectorPanel />
      </div>
    </div>
  </div>
);

export default AdvancedInspectorSection;
