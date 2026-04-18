import React, { useState } from 'react';
import { Cpu, LayoutGrid, RefreshCw, Play, Radio, Home, Monitor, Settings, Layers, Box, Sun, Film } from 'lucide-react';
import ObjectHierarchyPanel from '../components/studio/ObjectHierarchyPanel';
import StudioViewport from '../components/studio/StudioViewport';
import ObjectPropertiesPanel from '../components/studio/ObjectPropertiesPanel';
import RenderSettingsPanel from '../components/studio/RenderSettingsPanel';
import StudioTimeline from '../components/studio/StudioTimeline';

type RightTab = 'properties' | 'render';

const rightTabs: { id: RightTab; label: string; icon: React.ReactNode }[] = [
  { id: 'properties', label: 'PROPERTIES', icon: <Box size={11} /> },
  { id: 'render', label: 'RENDER', icon: <Cpu size={11} /> },
];

const StudioTopBar = () => (
  <div className="h-14 bg-surface-1 border-b border-white/[0.08] flex items-center px-4 gap-0 flex-shrink-0">
    <div className="flex items-center gap-1 mr-4">
      <div className="w-8 h-8 bg-brand rounded-sm flex items-center justify-center flex-shrink-0">
        <span className="text-white text-xs font-bold tracking-tight">TL</span>
      </div>
    </div>

    <div className="flex items-center gap-0 text-xs font-medium">
      <button className="flex items-center gap-1.5 px-3 py-1.5 text-text-secondary hover:text-text-primary transition-colors">
        <Home size={12} />
        <span>CMS STUDIO</span>
      </button>
      <span className="text-text-disabled">/</span>
      <button className="flex items-center gap-1.5 px-3 py-1.5 text-text-secondary hover:text-text-primary transition-colors">
        <span>3D PIPELINE</span>
      </button>
      <span className="text-text-disabled">/</span>
      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-brand/15 text-brand rounded-sm border border-brand/30">
        <Monitor size={12} />
        <span>3D STUDIO</span>
      </button>
    </div>

    <div className="ml-auto flex items-center gap-2">
      <div className="hidden md:flex items-center gap-2 mr-2">
        <button className="flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1.5 rounded-md bg-surface-2 border border-white/[0.08] text-text-secondary hover:text-text-primary transition-colors">
          <Sun size={10} /> Bake
        </button>
        <button className="flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1.5 rounded-md bg-surface-2 border border-white/[0.08] text-text-secondary hover:text-text-primary transition-colors">
          <Film size={10} /> Export
        </button>
        <button className="flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1.5 rounded-md bg-surface-2 border border-white/[0.08] text-text-secondary hover:text-text-primary transition-colors">
          <Layers size={10} /> Snapshot
        </button>
      </div>
      <button className="bg-brand hover:bg-brand-soft text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors">
        Save Scene
      </button>
      <button className="text-text-secondary hover:text-text-primary text-xs font-medium px-3 py-2 rounded-md border border-white/10 hover:border-white/20 transition-colors">
        Reset
      </button>
      <div className="flex items-center gap-1 ml-1">
        <button className="w-8 h-8 flex items-center justify-center rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors">
          <LayoutGrid size={14} />
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors">
          <RefreshCw size={12} />
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors">
          <Settings size={12} />
        </button>
      </div>
      <button className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-md border border-white/10 hover:border-white/20 text-text-secondary hover:text-text-primary transition-colors">
        <Play size={11} /> Play Seq
      </button>
      <button className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-md bg-success/10 border border-success/30 text-success">
        <Radio size={11} /> Live
      </button>
    </div>
  </div>
);

const StudioSideRail = () => {
  const items = [
    { icon: <Box size={14} />, label: 'MESH', active: true },
    { icon: <Sun size={14} />, label: 'LIGHT' },
    { icon: <Cpu size={14} />, label: 'RENDER' },
    { icon: <Layers size={14} />, label: 'LAYERS' },
    { icon: <Film size={14} />, label: 'ANIMATE' },
  ];

  return (
    <div className="w-9 bg-surface-1 border-r border-white/[0.06] flex flex-col items-center py-2 gap-1 flex-shrink-0">
      {items.map((item, i) => (
        <button
          key={item.label}
          className={`w-full flex flex-col items-center gap-1 py-2.5 cursor-pointer transition-colors relative ${
            item.active ? 'text-brand' : 'text-text-disabled hover:text-text-secondary'
          }`}
        >
          {item.active && (
            <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-brand rounded-r-full"></div>
          )}
          {item.icon}
          <span
            className="text-[7px] font-semibold tracking-widest uppercase"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '6px', letterSpacing: '0.15em' }}
          >
            {item.label}
          </span>
        </button>
      ))}
      <div className="mt-auto mb-1">
        <button className="w-full flex flex-col items-center gap-1 py-2.5 text-text-disabled hover:text-text-secondary transition-colors">
          <Settings size={14} />
        </button>
      </div>
    </div>
  );
};

const StudioSection = () => {
  const [selectedId, setSelectedId] = useState('fuel-head');
  const [rightTab, setRightTab] = useState<RightTab>('properties');

  const selectedLabel = selectedId.replace(/-/g, ' ');

  return (
    <div className="mt-12 pt-12 border-t border-white/[0.06]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-7 h-7 bg-surface-2 border border-white/10 rounded-lg flex items-center justify-center">
          <Cpu size={14} className="text-text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">3D Studio</h2>
          <p className="text-xs text-text-muted">Full scene hierarchy, viewport, animation timeline, PBR render pipeline</p>
        </div>
      </div>

      <div
        className="w-full border border-white/[0.08] bg-surface-1 rounded-xl overflow-hidden panel-shadow-lg"
        style={{ height: 'clamp(560px, 68vh, 780px)' }}
      >
        <StudioTopBar />

        <div className="flex overflow-hidden" style={{ height: 'calc(100% - 56px)' }}>
          <StudioSideRail />

          <ObjectHierarchyPanel selectedId={selectedId} onSelect={setSelectedId} />

          <div className="flex-1 flex flex-col overflow-hidden min-w-0">
            <div className="flex flex-1 overflow-hidden">
              <StudioViewport activeObject={selectedLabel} />
            </div>

            <StudioTimeline />
          </div>

          <div className="w-[240px] xl:w-[280px] bg-surface-1 flex flex-col overflow-hidden border-l border-white/[0.06] flex-shrink-0">
            <div className="flex flex-shrink-0 border-b border-white/[0.06]">
              {rightTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setRightTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[9px] font-bold tracking-wider uppercase border-b-2 transition-colors ${
                    rightTab === tab.id
                      ? 'border-brand text-brand bg-brand/5'
                      : 'border-transparent text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-hidden">
              {rightTab === 'properties' ? (
                <ObjectPropertiesPanel selectedId={selectedId} />
              ) : (
                <RenderSettingsPanel />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudioSection;
