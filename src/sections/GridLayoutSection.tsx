import React from 'react';
import { LayoutGrid as Layout } from 'lucide-react';

const GridLayoutSection = () => (
  <div className="mt-12 pt-12 border-t border-border-subtle">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-7 h-7 bg-surface-2 border border-border-default rounded-lg flex items-center justify-center">
        <Layout size={14} className="text-text-secondary" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Grid Layout Structure</h2>
        <p className="text-xs text-text-muted">Application layout proportions</p>
      </div>
    </div>

    <div className="w-full h-[70dvh] min-h-[420px] max-h-[600px] border border-border-default bg-surface-1 flex text-text-secondary font-mono relative rounded-xl overflow-hidden panel-shadow-lg mb-12">
      <div style={{ width: '4%' }} className="border-r border-border-subtle flex items-center justify-center bg-surface-2/60 relative">
        <span className="rotate-[-90deg] whitespace-nowrap text-xs font-semibold text-text-muted tracking-wider">4%</span>
      </div>
      <div style={{ width: '96%' }} className="flex flex-col h-full bg-surface-1">
        <div style={{ height: '4%', minHeight: '30px' }} className="border-b border-border-subtle flex items-center justify-center bg-surface-2/60 text-xs font-semibold text-text-muted">
          4%
        </div>
        <div className="flex-1 flex overflow-hidden">
          <div style={{ width: '16.48%' }} className="border-r border-border-subtle flex items-center justify-center bg-surface-0/30">
            <span className="text-sm font-semibold text-text-muted">15%</span>
          </div>
          <div style={{ width: '45.05%' }} className="border-r border-border-subtle flex items-center justify-center bg-surface-1">
            <span className="text-lg font-semibold text-text-secondary">41%</span>
          </div>
          <div className="flex-1 flex items-center justify-center bg-surface-0/30">
            <span className="text-sm font-semibold text-text-muted">35%</span>
          </div>
        </div>
        <div style={{ height: '2%', minHeight: '20px' }} className="border-t border-border-subtle flex items-center justify-center bg-surface-2/60 text-[10px] font-semibold text-text-muted">
          2%
        </div>
      </div>
    </div>
  </div>
);

export default GridLayoutSection;
