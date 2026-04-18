import React, { useState } from 'react';
import { Tag, Palette, LayoutTemplate, Sliders, RefreshCw, ChevronDown, ChevronRight, Monitor } from 'lucide-react';
import TopBar from '../components/cms/TopBar';
import VerticalSideRail from '../components/cms/VerticalSideRail';
import NavigationTree from '../components/cms/NavigationTree';
import ScrollBar from '../components/cms/ScrollBar';
import AccordionSection from '../components/cms/AccordionSection';
import FieldRow from '../components/cms/FieldRow';
import ColorSwatch from '../components/cms/ColorSwatch';

const colorFields = [
  { label: 'BG NUMBER', color: '#5F5D6D' },
  { label: 'LABEL', color: '#FFFFFF' },
  { label: 'TITLE', color: '#FFFFFF' },
  { label: 'SUBTITLE', color: '#F5F1E8' },
  { label: 'UPTIME VAL', color: 'NONE' },
  { label: 'UPTIME LBL', color: 'NONE' },
  { label: 'COORDINATES', color: '#F5F1E8' },
  { label: 'HUD ACCENTS', color: '#D22B38' },
];

const ContentStudioSection = () => {
  const [detailedColorsOpen, setDetailedColorsOpen] = useState(false);

  return (
    <div className="mt-12 pt-12 border-t border-white/[0.06]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-7 h-7 bg-surface-2 border border-white/10 rounded-lg flex items-center justify-center">
          <Monitor size={14} className="text-text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Content Studio</h2>
          <p className="text-xs text-text-muted">Navigation layers + content inspector + design tokens</p>
        </div>
      </div>

      <div className="w-full border border-white/[0.08] bg-surface-1 rounded-xl overflow-hidden panel-shadow-lg" style={{ height: 'clamp(520px, 62vh, 700px)' }}>
        <TopBar module="CMS STUDIO" activeSection="CONTENT STUDIO" applyLabel="Apply Content" />

        <div className="flex h-[calc(100%-56px-36px)] overflow-hidden">
          <VerticalSideRail />

          <NavigationTree />

          <div className="flex-1 min-w-0 bg-surface-0 border-r border-white/[0.06] flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <div className="text-xs font-semibold text-text-disabled tracking-widest uppercase mb-2">LIVE PREVIEW</div>
              <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 px-3 py-1 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></div>
                <span className="text-[10px] font-mono text-brand font-semibold tracking-wider">0% SCROLL</span>
              </div>
            </div>
            <div className="absolute top-4 right-4 flex items-center gap-1">
              {['□', '□', '□', '□'].map((_, i) => (
                <button key={i} className="w-7 h-7 flex items-center justify-center rounded-md border border-white/[0.08] text-text-muted hover:text-text-secondary hover:border-white/20 transition-colors text-xs">
                  □
                </button>
              ))}
            </div>
          </div>

          <div className="w-[260px] xl:w-[340px] bg-surface-1 flex flex-col overflow-hidden flex-shrink-0">
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <span className="text-[11px] font-bold text-text-primary tracking-widest uppercase">Z04 // VERTICAL_ARCHITECTURE</span>
            </div>

            <div className="flex-1 overflow-y-auto">
              <AccordionSection
                title="CONTENT & LABELS"
                icon={<Tag size={12} />}
                defaultOpen={true}
                rightBadge=""
              >
                <div className="space-y-2">
                  <FieldRow label="BG NUMBER" value="GPS" />
                  <FieldRow label="LABEL" value="Real-time" />
                  <FieldRow label="TITLE" value="Advanced Telematics" />
                  <FieldRow label="SUBTITLE" value="IN MOTION" />
                  <FieldRow label="UPTIME VAL" value="99.9%" />
                  <FieldRow label="UPTIME LBL" value="UPTIME" />
                  <FieldRow label="COORDS" value="Powered by GNSS devices" />
                </div>
              </AccordionSection>

              <AccordionSection
                title="DESIGN & APPEARANCE"
                icon={<Palette size={12} />}
                defaultOpen={true}
              >
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    {colorFields.map((f) => (
                      <div key={f.label} className="flex items-center gap-2">
                        <span className="text-[9px] font-semibold text-text-muted uppercase tracking-wider flex-1 truncate">{f.label}</span>
                        {f.color === 'NONE' ? (
                          <div className="w-14 h-5 rounded-sm border border-white/[0.08] bg-surface-0 flex items-center justify-center">
                            <span className="text-[9px] text-text-disabled font-mono">NONE</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1">
                            <div className="w-4 h-4 rounded-sm border border-white/10" style={{ backgroundColor: f.color }}></div>
                            <span className="text-[9px] font-mono text-text-secondary">{f.color}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <button
                    className="w-full flex items-center justify-between bg-surface-2 border border-white/[0.08] rounded-lg px-3 py-2.5 mt-2 hover:border-white/20 transition-colors"
                    onClick={() => setDetailedColorsOpen(!detailedColorsOpen)}
                  >
                    <span className="text-xs font-medium text-text-secondary">Detailed Architectural Colors</span>
                    {detailedColorsOpen ? <ChevronDown size={12} className="text-text-muted" /> : <ChevronRight size={12} className="text-text-muted" />}
                  </button>
                  {detailedColorsOpen && (
                    <div className="space-y-2 bg-surface-0/50 rounded-lg p-3 border border-white/[0.04]">
                      <ColorSwatch label="Surface Dark" color="#0b1326" />
                      <ColorSwatch label="Panel" color="#131b2e" />
                      <ColorSwatch label="High Surface" color="#1b2438" />
                      <ColorSwatch label="Fleet Red" color="#BF1F2F" />
                      <ColorSwatch label="Signal Teal" color="#00B2A9" />
                    </div>
                  )}
                </div>
              </AccordionSection>

              <AccordionSection
                title="LAYOUT & PRECISION"
                icon={<LayoutTemplate size={12} />}
              >
                <div className="space-y-2">
                  <button className="w-full flex items-center justify-between bg-surface-2 border border-white/[0.08] rounded-lg px-3 py-2.5 hover:border-white/20 transition-colors">
                    <span className="text-xs font-medium text-text-secondary">Main Typography Transforms</span>
                    <ChevronRight size={12} className="text-text-muted" />
                  </button>
                  <button className="w-full flex items-center justify-between bg-surface-2 border border-white/[0.08] rounded-lg px-3 py-2.5 hover:border-white/20 transition-colors">
                    <span className="text-xs font-medium text-text-secondary">Structural Elements (Spine &amp; Bars)</span>
                    <ChevronRight size={12} className="text-text-muted" />
                  </button>
                  <button className="w-full flex items-center justify-between bg-surface-2 border border-white/[0.08] rounded-lg px-3 py-2.5 hover:border-white/20 transition-colors">
                    <span className="text-xs font-medium text-text-secondary">Architecture &amp; Lengths</span>
                    <ChevronRight size={12} className="text-text-muted" />
                  </button>
                </div>
              </AccordionSection>

              <AccordionSection
                title="MASTER COMPOSITION"
                icon={<Sliders size={12} />}
              >
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    {[{ label: 'Global X', val: '0', unit: 'px' }, { label: 'Global Y', val: '0', unit: 'px' }, { label: 'Global Scale', val: '1', unit: '' }].map((f) => (
                      <div key={f.label} className="flex flex-col gap-1">
                        <span className="text-[9px] text-text-muted uppercase tracking-wider">{f.label}</span>
                        <div className="flex items-center bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5 gap-1">
                          <input
                            type="text"
                            defaultValue={f.val}
                            className="bg-transparent text-xs font-mono text-text-primary w-full outline-none"
                          />
                          {f.unit && <span className="text-[9px] text-text-muted flex-shrink-0">{f.unit}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </AccordionSection>
            </div>
          </div>
        </div>

        <ScrollBar value={0} />
      </div>
    </div>
  );
};

export default ContentStudioSection;
