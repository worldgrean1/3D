import React from 'react';
import { LayoutGrid } from 'lucide-react';

import ComponentIndex from './components/ComponentIndex';
import TypographySection from './sections/TypographySection';
import ButtonsSection from './sections/ButtonsSection';
import FormControlsSection from './sections/FormControlsSection';
import SidePanelsSection from './sections/SidePanelsSection';
import AssetCardsSection from './sections/AssetCardsSection';
import AdvancedInspectorSection from './sections/AdvancedInspectorSection';
import GridLayoutSection from './sections/GridLayoutSection';
import AudioSystemSection from './sections/AudioSystemSection';
import AudioEngineSection from './sections/AudioEngineSection';
import ContentStudioSection from './sections/ContentStudioSection';
import SceneMasterSection from './sections/SceneMasterSection';
import CameraEngineSection from './sections/CameraEngineSection';
import NodeInspectorSection from './sections/NodeInspectorSection';
import ContentEditorSection from './sections/ContentEditorSection';
import StudioSection from './sections/StudioSection';

const App = () => (
  <div className="min-h-screen cms-bg text-text-primary font-ui pb-24">
    <div className="min-h-screen w-full px-6 md:px-10 xl:px-14 py-8">

      <header className="mb-10 border-b border-white/[0.08] pb-7 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand rounded-md flex items-center justify-center flex-shrink-0">
            <LayoutGrid size={16} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-text-primary tracking-tight">
              CMS Studio <span className="text-text-muted font-normal">/ UI Library</span>
            </h1>
            <p className="text-xs text-text-muted mt-0.5">Component system v4.1.0</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span className="flex items-center gap-2 text-sm text-text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></span>
            All systems operational
          </span>
          <span className="text-xs bg-surface-2 border border-white/[0.08] px-3 py-1.5 rounded-md font-mono text-text-muted">v4.1.0</span>
        </div>
      </header>

      <ComponentIndex />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        <div id="section-typography" className="scroll-mt-6 space-y-6">
          <TypographySection />
        </div>

        <div id="section-buttons" className="scroll-mt-6 space-y-6">
          <ButtonsSection />
        </div>

        <div id="section-form-controls" className="scroll-mt-6 space-y-6">
          <FormControlsSection />
        </div>
      </div>

      <div id="section-side-panels" className="scroll-mt-6">
        <SidePanelsSection />
      </div>

      <div id="section-asset-cards" className="scroll-mt-6">
        <AssetCardsSection />
      </div>

      <div id="section-inspector-components" className="scroll-mt-6">
        <AdvancedInspectorSection />
      </div>

      <div id="section-grid-layout" className="scroll-mt-6">
        <GridLayoutSection />
      </div>

      <div id="section-audio-system" className="scroll-mt-6">
        <AudioSystemSection />
      </div>

      <div id="section-audio-engine" className="scroll-mt-6">
        <AudioEngineSection />
      </div>

      <div id="section-scene-master" className="scroll-mt-6">
        <SceneMasterSection />
      </div>

      <div id="section-content-studio" className="scroll-mt-6">
        <ContentStudioSection />
      </div>

      <div id="section-camera-engine" className="scroll-mt-6">
        <CameraEngineSection />
      </div>

      <div id="section-node-inspector" className="scroll-mt-6">
        <NodeInspectorSection />
      </div>

      <div id="section-content-editor" className="scroll-mt-6">
        <ContentEditorSection />
      </div>

      <div id="section-studio" className="scroll-mt-6">
        <StudioSection />
      </div>

    </div>
  </div>
);

export default App;
