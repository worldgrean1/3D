import React, { useState } from 'react';
import { Volume2, Eye, Lock, ChevronDown } from 'lucide-react';

interface GainSliderProps {
  label: string;
  value: number;
}

const GainSlider = ({ label, value }: GainSliderProps) => {
  const [val, setVal] = useState(value);
  const pct = val * 100;

  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-24 flex-shrink-0 truncate">{label}</span>
      <div className="flex-1 relative h-5 bg-surface-0 border border-white/[0.08] rounded-md overflow-hidden cursor-ew-resize">
        <div
          className="absolute left-0 top-0 h-full rounded-md"
          style={{ width: `${pct}%`, backgroundColor: '#4da3ff' }}
        ></div>
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-sm bg-white/90 border border-white/30 shadow-md"
          style={{ left: `calc(${pct}% - 6px)` }}
        ></div>
      </div>
      <div className="w-12 bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1 text-center">
        <span className="text-[11px] font-mono text-text-primary">{val.toFixed(2)}</span>
      </div>
    </div>
  );
};

interface InspectorSectionProps {
  title: string;
  children: React.ReactNode;
}

const InspectorSection = ({ title, children }: InspectorSectionProps) => {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-b border-white/[0.06]">
      <div
        className="flex items-center gap-2 px-4 py-2.5 cursor-pointer hover:bg-white/[0.02] transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="w-0.5 h-3 bg-brand rounded-full flex-shrink-0"></div>
        <ChevronDown
          size={10}
          className={`text-text-muted transition-transform flex-shrink-0 ${open ? '' : '-rotate-90'}`}
        />
        <span className="text-[10px] font-bold text-text-secondary tracking-[0.15em] uppercase flex-1">{title}</span>
        <Eye size={11} className="text-text-muted hover:text-text-secondary cursor-pointer transition-colors" />
        <Lock size={11} className="text-text-muted hover:text-text-secondary cursor-pointer transition-colors" />
      </div>
      {open && (
        <div className="px-4 pb-4 space-y-3">
          {children}
        </div>
      )}
    </div>
  );
};

const SpatialAudioInspector = () => (
  <div className="flex flex-col h-full overflow-hidden">
    <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
      <span className="text-[11px] font-bold text-text-primary tracking-widest uppercase">SPATIAL AUDIO ENGINE</span>
      <div className="bg-surface-3 border border-white/[0.08] px-2 py-1 rounded-md">
        <span className="text-[9px] font-mono text-text-muted">ID: AUD_01</span>
      </div>
    </div>

    <div className="flex-1 overflow-y-auto">
      <div className="px-4 py-4 flex items-center gap-3 border-b border-white/[0.06]">
        <div className="w-8 h-8 bg-brand/10 border border-brand/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <Volume2 size={15} className="text-brand" />
        </div>
        <div>
          <div className="text-[11px] font-bold text-text-primary tracking-wider uppercase">Spatial Audio Engine</div>
          <div className="text-[9px] text-text-muted mt-0.5">Audio waypoints, soundscapes, and scroll triggers synced to 3D.</div>
        </div>
      </div>

      <InspectorSection title="MASTER GAINS">
        <GainSlider label="ENGINE MAS..." value={0.80} />
      </InspectorSection>

      <InspectorSection title="PERSISTENCE">
        <div className="bg-surface-0 border border-white/[0.08] rounded-lg px-4 py-3 flex items-center justify-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-success"></div>
          <span className="text-[11px] font-semibold text-text-secondary tracking-wider">SYNCED</span>
        </div>
      </InspectorSection>

      <div className="px-4 py-4">
        <div className="bg-surface-0/60 border border-white/[0.04] rounded-lg p-3">
          <p className="text-[10px] text-text-muted leading-relaxed">
            <span className="text-brand font-semibold">SYSTEM:</span> Spatial audio parameters are synced to the 3D runtime in real-time. Use the bottom timeline for clip placement.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default SpatialAudioInspector;
