import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import ColorPickerPanel from './ColorPickerPanel';
import BackgroundPanel from './BackgroundPanel';
import BorderPanel from './BorderPanel';
import DropShadowPanel from './DropShadowPanel';

type InspectorTab = 'page' | 'element' | 'text';

const InspectorRail = () => {
  const [activeTab, setActiveTab] = useState<InspectorTab>('page');

  return (
    <div className="w-[300px] bg-surface-1 border-l border-white/[0.06] flex flex-col flex-shrink-0 h-full overflow-hidden">
      <div className="flex items-center border-b border-white/[0.06] flex-shrink-0">
        {(['page', 'element', 'text'] as InspectorTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
              activeTab === tab
                ? 'text-text-primary border-b-2 border-brand'
                : 'text-text-muted hover:text-text-secondary'
            }`}
          >
            {tab === 'page' ? 'Page' : tab === 'element' ? '—' : 'Tex'}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 px-4 py-2 border-b border-white/[0.06] flex-shrink-0">
        <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider">Position:</span>
        <span className="text-[11px] font-bold text-text-primary">Auto</span>
        <div className="flex items-center gap-1 ml-auto">
          {['□', '□', '→'].map((icon, i) => (
            <button key={i} className="w-7 h-6 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary transition-colors text-[11px]">
              {icon}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 border-b border-white/[0.06]">
          <ColorPickerPanel hex="#ffffff" />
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
            <BorderPanel variant="detailed" />
          </div>
        </div>

        <div className="border-b border-white/[0.06]">
          <div className="px-4 py-3">
            <DropShadowPanel useToggle={false} />
          </div>
        </div>

        <div className="border-b border-white/[0.06]">
          <div className="px-4 py-3">
            <DropShadowPanel useToggle={true} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InspectorRail;
