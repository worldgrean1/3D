import React, { useState } from 'react';
import { PenLine, LayoutGrid, RefreshCw, Columns2 as Columns } from 'lucide-react';
import TypographyRail from '../components/editor/TypographyRail';
import InspectorRail from '../components/editor/InspectorRail';

const TOOLBAR_ICONS = [
  '□', '◎', '⊞', '⊟', '≡', '⊕', '⊞',
];

const ContentEditorSection = () => {
  const [activePanel, setActivePanel] = useState<'split' | 'left' | 'right'>('split');

  return (
    <div className="mt-12 pt-12 border-t border-white/[0.06]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-7 h-7 bg-surface-2 border border-white/10 rounded-lg flex items-center justify-center">
          <PenLine size={14} className="text-text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Content Editor</h2>
          <p className="text-xs text-text-muted">Typography controls + color picker + background / border / shadow inspector</p>
        </div>
      </div>

      <div className="w-full border border-white/[0.08] bg-surface-1 rounded-xl overflow-hidden panel-shadow-lg" style={{ height: 'clamp(520px, 65vh, 740px)' }}>
        <div className="h-11 bg-surface-2 border-b border-white/[0.06] flex items-center px-3 gap-2 flex-shrink-0">
          <div className="flex items-center gap-1">
            {TOOLBAR_ICONS.map((icon, i) => (
              <button key={i} className="w-8 h-7 flex items-center justify-center rounded border border-transparent hover:border-white/[0.08] text-text-muted hover:text-text-secondary transition-colors text-[13px]">
                {icon}
              </button>
            ))}
          </div>

          <div className="w-px h-5 bg-white/[0.06] mx-1" />

          <div className="ml-auto flex items-center gap-1">
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-white/[0.08] hover:border-white/20 text-text-muted hover:text-text-secondary transition-colors text-[10px] font-semibold">
              <LayoutGrid size={11} /> Advanced
            </button>
          </div>
        </div>

        <div className="flex h-[calc(100%-44px)]">
          <TypographyRail />

          <div className="flex-1 bg-surface-0 flex flex-col overflow-hidden relative">
            <div className="h-8 border-b border-white/[0.06] flex items-center px-4 gap-2 flex-shrink-0">
              {['Page', '— —', '— —', 'Tex'].map((label, i) => (
                <button
                  key={i}
                  className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-wider rounded transition-colors ${
                    i === 0 ? 'bg-surface-2 text-text-primary border border-white/[0.08]' : 'text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {label}
                </button>
              ))}
              <div className="ml-auto flex items-center gap-1.5">
                <span className="text-[10px] text-text-muted font-semibold">Position:</span>
                <span className="text-[11px] font-bold text-text-primary">Auto</span>
                <div className="flex items-center gap-1">
                  {['□', '□', '→'].map((icon, i) => (
                    <button key={i} className="w-6 h-6 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary text-[11px] transition-colors">
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center relative">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
                  `,
                  backgroundSize: '32px 32px',
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[300px] lg:w-[380px] bg-surface-1 border border-white/[0.1] rounded-xl p-6 shadow-elevation-high">
                  <div className="space-y-3">
                    <div className="h-2 bg-surface-3 rounded-full w-3/4" />
                    <div className="h-8 bg-surface-3 rounded-lg" />
                    <div className="h-2 bg-surface-3 rounded-full w-1/2" />
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="h-20 bg-surface-2 rounded-lg border border-white/[0.06]" />
                      ))}
                    </div>
                    <div className="h-2 bg-surface-3 rounded-full w-2/3" />
                    <div className="h-2 bg-surface-3 rounded-full w-4/5" />
                    <div className="h-2 bg-surface-3 rounded-full w-1/3" />
                  </div>

                  <div className="absolute -top-2 -right-2 bg-brand text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-md">
                    SELECTED
                  </div>
                </div>

                <div className="absolute top-4 left-4 text-[9px] font-mono text-text-disabled uppercase tracking-widest">
                  // CANVAS
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <button className="flex items-center gap-1.5 bg-surface-2 border border-white/[0.08] rounded-md px-2.5 py-1.5 text-[10px] text-text-secondary hover:border-white/20 transition-colors">
                    <RefreshCw size={10} /> Reset View
                  </button>
                  <button className="flex items-center gap-1.5 bg-surface-2 border border-white/[0.08] rounded-md px-2.5 py-1.5 text-[10px] text-text-secondary hover:border-white/20 transition-colors">
                    <Columns size={10} /> Fit
                  </button>
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-1">
                  {['25%', '50%', '75%', '100%'].map((zoom) => (
                    <button
                      key={zoom}
                      className={`px-2 py-1 rounded border text-[9px] font-mono transition-colors ${
                        zoom === '100%'
                          ? 'border-brand/40 bg-brand/10 text-brand'
                          : 'border-white/[0.08] text-text-disabled hover:text-text-secondary hover:border-white/20'
                      }`}
                    >
                      {zoom}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <InspectorRail />
        </div>
      </div>
    </div>
  );
};

export default ContentEditorSection;
