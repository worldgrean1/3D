import React from 'react';
import { Camera, Plus, RefreshCw, Link, Layers } from 'lucide-react';
import TopBar from '../components/cms/TopBar';
import VerticalSideRail from '../components/cms/VerticalSideRail';
import ScrollBar from '../components/cms/ScrollBar';
import CameraNavigationTree from '../components/camera/CameraNavigationTree';
import LiveTelemetry from '../components/camera/LiveTelemetry';
import KeyframeCard, { CollapsedKeyframe } from '../components/camera/KeyframeCard';

const CameraEngineSection = () => (
  <div className="mt-12 pt-12 border-t border-white/[0.06]">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-7 h-7 bg-surface-2 border border-white/10 rounded-lg flex items-center justify-center">
        <Camera size={14} className="text-text-secondary" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Camera Engine</h2>
        <p className="text-xs text-text-muted">Timeline sequence, keyframe editor, live telemetry</p>
      </div>
    </div>

    <div className="w-full border border-white/[0.08] bg-surface-1 rounded-xl overflow-hidden panel-shadow-lg" style={{ height: 'clamp(520px, 62vh, 700px)' }}>
      <TopBar module="CMS STUDIO" subModule="INTELLIGENCE" activeSection="CAMERA ENGINE" applyLabel="Apply Camera" />

      <div className="flex h-[calc(100%-56px-36px)] overflow-hidden">
        <VerticalSideRail />

        <CameraNavigationTree />

        <div className="flex-1 min-w-0 bg-surface-0 border-r border-white/[0.06] flex items-center justify-center relative overflow-hidden">
          <div className="text-center">
            <div className="text-xs font-semibold text-text-disabled tracking-widest uppercase mb-2">CAMERA PREVIEW</div>
            <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 px-3 py-1 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse"></div>
              <span className="text-[10px] font-mono text-brand font-semibold tracking-wider">0% SCROLL</span>
            </div>
          </div>
        </div>

        <div className="w-[280px] xl:w-[360px] bg-surface-1 flex flex-col overflow-hidden flex-shrink-0">
          <div className="px-4 py-2.5 border-b border-white/[0.06] flex items-center gap-2">
            <Camera size={12} className="text-brand" />
            <span className="text-[11px] font-bold text-text-primary tracking-widest uppercase">Camera Architect</span>
          </div>

          <div className="flex-1 overflow-y-auto">
            <LiveTelemetry />

            <div className="border-b border-white/[0.06]">
              <div className="flex items-center justify-between px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Layers size={11} className="text-brand" />
                  <span className="text-[10px] font-bold text-text-muted tracking-[0.15em] uppercase">Timeline (Desktop)</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1 bg-brand hover:bg-brand-soft text-white text-[10px] font-semibold px-2 py-1 rounded-md transition-colors">
                    <Plus size={9} /> Keyframe
                  </button>
                  <button className="w-6 h-6 flex items-center justify-center text-text-muted hover:text-text-secondary border border-white/[0.08] rounded-md hover:border-white/20 transition-colors">
                    <RefreshCw size={10} />
                  </button>
                </div>
              </div>

              <KeyframeCard
                index={1}
                tag="ENTRY"
                title="Wide Hero Pose"
                expanded={true}
                scroll="0"
                orbit="260"
                pitch="85"
                dist="7"
                fov="50"
                ease="DRAMATIC"
                target="center (Scene Offline)"
                vel="VEL: 1.4x"
                push="PUSH: 70%"
                catmull="CATMULL-ROM"
              />

              <CollapsedKeyframe
                index={2}
                tag="TRANSITION"
                title="Slow Dolly Forward"
                s="3%"
                o="5.9"
                dist="276°"
                target="center"
              />
              <CollapsedKeyframe
                index={3}
                tag="TRANSITION"
                title="Subtle Orbit"
                s="5%"
                o="6.9"
                dist="300°"
                target="center"
              />
              <CollapsedKeyframe
                index={4}
                tag="FOCUS"
                title="Focus Detail"
                s="8%"
                o="2.5"
                dist="289°"
                target="Fuel_head"
              />
              <CollapsedKeyframe
                index={5}
                tag="EXIT"
                title="Transition to S2"
                s="9%"
                o="6.8"
                dist="300°"
                target="Fuel_head"
              />
            </div>

            <div className="border-b border-white/[0.06]">
              <div className="flex items-center gap-2 px-4 py-2.5">
                <Link size={11} className="text-brand" />
                <span className="text-[10px] font-bold text-text-muted tracking-[0.15em] uppercase">Overlay Analytics Integration</span>
              </div>
              <div className="px-4 pb-3 space-y-2">
                <div className="flex items-center justify-between bg-surface-0/50 rounded-md px-3 py-2 border border-white/[0.04]">
                  <span className="text-[10px] font-semibold text-brand">HERO_OVERLAY (Z6)</span>
                  <span className="text-[9px] text-text-muted font-mono">S1 PRIMARY</span>
                </div>
                <div className="bg-surface-0/50 rounded-md px-3 py-2 border border-white/[0.04]">
                  <span className="text-[10px] font-semibold text-text-secondary">3D ATTACHMENT ANCHOR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ScrollBar value={0} />
    </div>
  </div>
);

export default CameraEngineSection;
