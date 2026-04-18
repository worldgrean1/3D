import React, { useState } from 'react';
import { Box } from 'lucide-react';
import TopBar from '../components/cms/TopBar';
import VerticalSideRail from '../components/cms/VerticalSideRail';
import ScrollBar from '../components/cms/ScrollBar';
import SceneNavigationTree from '../components/scene/SceneNavigationTree';
import SceneMaterialInspector from '../components/scene/SceneMaterialInspector';

const SceneMasterSection = () => {
  const [selectedMesh, setSelectedMesh] = useState('fuel-head');

  return (
    <div className="mt-12 pt-12 border-t border-white/[0.06]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-7 h-7 bg-surface-2 border border-white/10 rounded-lg flex items-center justify-center">
          <Box size={14} className="text-text-secondary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-text-primary">Scene Master</h2>
          <p className="text-xs text-text-muted">Object mesh hierarchy, material inspector, PBR configuration</p>
        </div>
      </div>

      <div
        className="w-full border border-white/[0.08] bg-surface-1 rounded-xl overflow-hidden panel-shadow-lg"
        style={{ height: 'clamp(520px, 62vh, 700px)' }}
      >
        <TopBar
          module="CMS STUDIO"
          subModule="MATERIALS"
          activeSection="SCENE MASTER"
          applyLabel="Apply Scene"
        />

        <div className="flex h-[calc(100%-56px-36px)] overflow-hidden">
          <VerticalSideRail />

          <SceneNavigationTree
            selectedId={selectedMesh}
            onSelect={setSelectedMesh}
          />

          <div className="flex-1 min-w-0 bg-surface-0 border-r border-white/[0.06] flex items-center justify-center relative overflow-hidden">
            <div className="text-center">
              <div className="text-xs font-semibold text-text-disabled tracking-widest uppercase mb-2">
                3D SCENE PREVIEW
              </div>
              <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 px-3 py-1 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></div>
                <span className="text-[10px] font-mono text-brand font-semibold tracking-wider">
                  0% SCROLL
                </span>
              </div>
            </div>

            <div className="absolute bottom-4 left-4 flex flex-col gap-1.5">
              {['X', 'Y', 'Z'].map((axis) => (
                <div key={axis} className="flex items-center gap-2">
                  <div
                    className={`w-4 h-0.5 rounded-full ${
                      axis === 'X' ? 'bg-danger' : axis === 'Y' ? 'bg-success' : 'bg-info'
                    }`}
                  ></div>
                  <span className="text-[9px] font-mono text-text-disabled">{axis}</span>
                </div>
              ))}
            </div>

            <div className="absolute top-4 right-4 flex flex-col gap-1 text-[9px] font-mono text-text-disabled">
              <div>CAM: PERSPECTIVE</div>
              <div>RENDER: PBR</div>
            </div>
          </div>

          <div className="w-[260px] xl:w-[340px] bg-surface-1 flex flex-col overflow-hidden border-l border-white/[0.06] flex-shrink-0">
            <SceneMaterialInspector />
          </div>
        </div>

        <ScrollBar value={0} />
      </div>
    </div>
  );
};

export default SceneMasterSection;
