import React, { useState } from 'react';
import { Code2, Image as ImageIcon, Frame, Sparkles, Move3d, Eye, LayoutGrid, Save, ChevronUp } from 'lucide-react';
import NodeGeometryPanel from '../components/node/NodeGeometryPanel';
import NodeLayoutPanel from '../components/node/NodeLayoutPanel';
import NodeCollapsibleRow from '../components/node/NodeCollapsibleRow';

type TabType = 'STYLE' | 'SETTINGS' | 'INTERACTIONS' | 'WIDGETS';

const NodeInspectorSection = () => {
  const [activeTab, setActiveTab] = useState<TabType>('STYLE');
  const tabs: TabType[] = ['STYLE', 'SETTINGS', 'INTERACTIONS', 'WIDGETS'];

  return (
    <div className="mt-12 pt-12 border-t border-white/[0.06]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-7 h-7 bg-surface-2 border border-white/10 rounded-lg flex items-center justify-center">
          <Code2 size={14} className="text-text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Node Inspector Editor</h2>
          <p className="text-xs text-text-muted">Geometry, layout, styles, interactions, and widget bindings</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="w-full lg:w-[260px] xl:w-[280px] bg-surface-1 border border-white/[0.08] rounded-xl overflow-hidden panel-shadow-lg flex flex-col flex-shrink-0">
          <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
            <div>
              <div className="text-[10px] font-bold text-text-muted tracking-widest uppercase mb-1">NODE INSPECTOR EDITOR</div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-brand-teal/20 rounded-sm flex items-center justify-center border border-brand-teal/30">
                  <span className="text-[9px] font-bold text-brand-teal">T</span>
                </div>
                <div>
                  <div className="text-xs font-bold text-text-primary">CONTENT</div>
                  <div className="text-[9px] text-text-muted font-mono">PAGE ROOT • &lt;DIV&gt;</div>
                </div>
              </div>
            </div>
            <div className="bg-surface-3 border border-white/[0.08] px-2 py-1 rounded-md">
              <span className="text-[9px] font-mono text-text-muted">ID: S1</span>
            </div>
          </div>

          <div className="flex border-b border-white/[0.06]">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`flex-1 py-2 text-[9px] font-bold tracking-wider transition-colors ${
                  activeTab === tab
                    ? 'text-brand-teal border-b-2 border-brand-teal bg-brand-teal/5'
                    : 'text-text-disabled hover:text-text-secondary'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="text-[9px] font-semibold text-text-disabled uppercase tracking-widest px-4 py-2 border-b border-white/[0.04]">
            Generic Inspector
          </div>

          <div className="flex-1 overflow-y-auto">
            <NodeGeometryPanel />

            <NodeCollapsibleRow
              icon={<ImageIcon size={11} />}
              label="Backgrounds"
              color="text-warning"
            />
            <NodeCollapsibleRow
              icon={<Frame size={11} />}
              label="Borders"
              color="text-info"
            />
            <NodeCollapsibleRow
              icon={<Sparkles size={11} />}
              label="Effects"
              color="text-brand-teal"
            />
            <NodeCollapsibleRow
              icon={<Move3d size={11} />}
              label="2D & 3D Transforms"
              color="text-warning"
            />
            <NodeCollapsibleRow
              icon={<Eye size={11} />}
              label="Visibility"
              color="text-text-secondary"
            />

            <NodeLayoutPanel />

            <div className="px-4 py-2.5 flex items-center gap-2 border-b border-white/[0.06]">
              <div className="w-2 h-2 rounded-full bg-warning animate-pulse"></div>
              <span className="text-[10px] font-bold text-warning tracking-wider uppercase">Unsaved</span>
            </div>
          </div>

          <div className="px-4 py-3 border-t border-white/[0.06]">
            <button className="w-full flex items-center justify-center gap-2 bg-surface-3 hover:bg-surface-2 border border-white/[0.08] hover:border-white/20 text-text-secondary hover:text-text-primary text-[11px] font-semibold py-2.5 rounded-lg transition-colors">
              <Save size={11} /> SAVE CHANGES
            </button>
          </div>

          <div className="px-4 py-2 border-t border-white/[0.04] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[8px] font-mono text-success">✦</span>
              <span className="text-[9px] font-mono text-text-muted tracking-wider">MODULE : INTERFACE_LAB</span>
            </div>
            <ChevronUp size={10} className="text-text-disabled" />
          </div>
        </div>

        <div className="flex-1 bg-surface-1 border border-white/[0.08] rounded-xl p-6 panel-shadow-lg">
          <h3 className="text-xs font-semibold text-text-muted tracking-widest uppercase mb-4">Component Showcase</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface-2 border border-white/[0.08] rounded-xl p-5">
              <h4 className="text-xs font-semibold text-text-secondary mb-3 uppercase tracking-wider">Color System</h4>
              <div className="space-y-2">
                {[
                  { label: 'Fleet Red', color: '#BF1F2F' },
                  { label: 'Signal Teal', color: '#00B2A9' },
                  { label: 'Success', color: '#3ddc97' },
                  { label: 'Warning', color: '#ffb020' },
                  { label: 'Danger', color: '#ff4d4d' },
                  { label: 'Info', color: '#4da3ff' },
                ].map((swatch) => (
                  <div key={swatch.label} className="flex items-center gap-3">
                    <div className="w-8 h-5 rounded-sm border border-white/10" style={{ backgroundColor: swatch.color }}></div>
                    <span className="text-[11px] text-text-secondary">{swatch.label}</span>
                    <span className="text-[10px] font-mono text-text-muted ml-auto">{swatch.color}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-2 border border-white/[0.08] rounded-xl p-5">
              <h4 className="text-xs font-semibold text-text-secondary mb-3 uppercase tracking-wider">Surface Ramp</h4>
              <div className="space-y-2">
                {[
                  { label: 'surface-0 (Base)', color: '#0b1326' },
                  { label: 'surface-1 (Panel)', color: '#131b2e' },
                  { label: 'surface-2 (High)', color: '#1b2438' },
                  { label: 'surface-3 (Highest)', color: '#2d3449' },
                ].map((swatch) => (
                  <div key={swatch.label} className="flex items-center gap-3">
                    <div className="w-8 h-5 rounded-sm border border-white/10" style={{ backgroundColor: swatch.color }}></div>
                    <span className="text-[11px] text-text-secondary">{swatch.label}</span>
                    <span className="text-[10px] font-mono text-text-muted ml-auto">{swatch.color}</span>
                  </div>
                ))}
              </div>

              <h4 className="text-xs font-semibold text-text-secondary mb-3 mt-5 uppercase tracking-wider">Typography</h4>
              <div className="space-y-2">
                <div className="text-xs text-text-primary font-semibold">Body / Inter 14px</div>
                <div className="text-[11px] text-text-secondary">Label / Inter 12px</div>
                <div className="text-[10px] text-text-muted uppercase tracking-wider">MICRO / 10px</div>
                <div className="font-mono text-[11px] text-info">Mono / JetBrains 11px</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NodeInspectorSection;
