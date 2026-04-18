import React, { useState } from 'react';
import { Eye, Lock, ChevronDown } from 'lucide-react';

interface PBRSliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  color?: string;
}

const PBRSlider = ({ label, value, min = 0, max = 1, color = '#00B2A9' }: PBRSliderProps) => {
  const [val, setVal] = useState(value);
  const pct = ((val - min) / (max - min)) * 100;

  return (
    <div className="flex items-center gap-3">
      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-28 flex-shrink-0">{label}</span>
      <div className="flex-1 relative h-5 bg-surface-0 border border-white/[0.08] rounded-md overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full rounded-md opacity-80"
          style={{ width: `${pct}%`, backgroundColor: color }}
        ></div>
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-sm bg-white/90 border border-white/20 cursor-ew-resize shadow-md"
          style={{ left: `calc(${pct}% - 6px)` }}
        ></div>
      </div>
      <div className="w-12 bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1 text-center">
        <span className="text-[11px] font-mono text-text-primary">{val.toFixed(2)}</span>
      </div>
    </div>
  );
};

interface ColorFieldProps {
  label: string;
  hex: string;
}

const ColorField = ({ label, hex }: ColorFieldProps) => (
  <div className="flex items-center gap-3">
    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-28 flex-shrink-0">{label}</span>
    <div className="flex items-center gap-2 flex-1 bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5">
      <div
        className="w-4 h-4 rounded-sm border border-white/20 flex-shrink-0"
        style={{ backgroundColor: hex }}
      ></div>
      <span className="text-[11px] font-mono text-text-primary">{hex}</span>
    </div>
  </div>
);

interface SectionBlockProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const SectionBlock = ({ title, children, defaultOpen = true }: SectionBlockProps) => {
  const [open, setOpen] = useState(defaultOpen);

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

interface MaterialConfigurePanelProps {
  materialName?: string;
  onBackToLibrary?: () => void;
}

const MaterialConfigurePanel = ({ materialName = 'HEAD', onBackToLibrary }: MaterialConfigurePanelProps) => (
  <div className="flex flex-col h-full overflow-hidden">
    <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] flex-shrink-0">
      <div className="w-0.5 h-4 bg-brand rounded-full"></div>
      <span className="text-[11px] font-bold text-text-primary tracking-wider uppercase">MATERIAL: {materialName}</span>
      <button
        className="ml-auto text-[10px] font-semibold text-text-secondary hover:text-text-primary bg-surface-3 hover:bg-surface-2 border border-white/[0.08] px-3 py-1 rounded-md transition-colors"
        onClick={onBackToLibrary}
      >
        BACK TO LIBRARY
      </button>
      <button className="w-6 h-6 flex items-center justify-center text-text-disabled hover:text-text-secondary border border-white/[0.06] rounded-md transition-colors">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>

    <div className="flex-1 overflow-y-auto">
      <SectionBlock title="SURFACE CONFIG" defaultOpen={true}>
        <ColorField label="Base Tint" hex="#2A2A2A" />
        <PBRSlider label="METALNESS" value={0.70} color="#00B2A9" />
        <PBRSlider label="ROUGHNESS" value={0.45} color="#00B2A9" />
      </SectionBlock>

      <SectionBlock title="OPTICS & REFINEMENT" defaultOpen={true}>
        <PBRSlider label="HDR INTENSITY" value={1.00} color="#00B2A9" />
        <PBRSlider label="TRANSMISSION" value={0.00} color="#00B2A9" />
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-28 flex-shrink-0">Alpha Blend</span>
          <div className="w-8 h-4 bg-surface-3 border border-white/[0.08] rounded-sm flex items-center justify-center">
            <div className="w-3 h-3 bg-surface-0 rounded-sm"></div>
          </div>
        </div>
        <PBRSlider label="OPACITY" value={1.00} color="#00B2A9" />
        <PBRSlider label="CLEARCOAT" value={0.00} color="#00B2A9" />
      </SectionBlock>

      <SectionBlock title="LUMINANCE" defaultOpen={true}>
        <ColorField label="Emissive" hex="#000000" />
        <PBRSlider label="GLOW STREN..." value={0.00} color="#ffb020" />
      </SectionBlock>

      <div className="px-4 py-4">
        <div className="bg-surface-0/60 border border-white/[0.04] rounded-lg p-3">
          <p className="text-[10px] text-text-muted leading-relaxed">
            <span className="text-brand font-semibold">RUNTIME:</span> Changes to PBR properties are processed in real-time. High metallic values depend on environmental HDR quality.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default MaterialConfigurePanel;
