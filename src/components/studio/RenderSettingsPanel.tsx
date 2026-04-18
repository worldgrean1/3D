import React, { useState } from 'react';
import { ChevronDown, Eye, Lock, Cpu, Sun, Sliders } from 'lucide-react';

interface ToggleRowProps {
  label: string;
  active: boolean;
  onToggle: () => void;
}

const ToggleRow = ({ label, active, onToggle }: ToggleRowProps) => (
  <div className="flex items-center gap-2">
    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider flex-1">{label}</span>
    <button
      className={`w-8 h-4 rounded-full border relative transition-all ${
        active ? 'bg-brand border-brand' : 'bg-surface-0 border-white/[0.12]'
      }`}
      onClick={onToggle}
    >
      <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${active ? 'left-[17px]' : 'left-0.5'}`}></div>
    </button>
  </div>
);

interface SelectRowProps {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}

const SelectRow = ({ label, options, value, onChange }: SelectRowProps) => (
  <div className="flex items-center gap-2">
    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-20 flex-shrink-0">{label}</span>
    <div className="flex gap-1 flex-1 flex-wrap">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`text-[9px] font-semibold px-2 py-1 rounded-sm border transition-colors ${
            value === opt
              ? 'bg-brand/15 border-brand/40 text-brand'
              : 'bg-surface-0 border-white/[0.08] text-text-disabled hover:text-text-muted'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

interface SectionBlockProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const SectionBlock = ({ title, icon, children, defaultOpen = true }: SectionBlockProps) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/[0.06]">
      <div
        className="flex items-center gap-2 px-3 py-2.5 cursor-pointer hover:bg-white/[0.02] transition-colors"
        onClick={() => setOpen(!open)}
      >
        <div className="w-0.5 h-3 bg-brand rounded-full flex-shrink-0"></div>
        <ChevronDown size={9} className={`text-text-muted transition-transform flex-shrink-0 ${open ? '' : '-rotate-90'}`} />
        <span className="flex-shrink-0 text-text-muted">{icon}</span>
        <span className="text-[10px] font-bold text-text-secondary tracking-[0.15em] uppercase flex-1">{title}</span>
        <Eye size={10} className="text-text-muted hover:text-text-secondary cursor-pointer transition-colors" />
        <Lock size={10} className="text-text-muted hover:text-text-secondary cursor-pointer transition-colors ml-1" />
      </div>
      {open && (
        <div className="px-3 pb-4 space-y-2.5">
          {children}
        </div>
      )}
    </div>
  );
};

const RenderSettingsPanel = () => {
  const [sampling, setSampling] = useState('HIGH');
  const [lightModel, setLightModel] = useState('PBR');
  const [shadows, setShadows] = useState(true);
  const [ao, setAo] = useState(true);
  const [ssr, setSsr] = useState(false);
  const [bloom, setBloom] = useState(true);
  const [dof, setDof] = useState(false);
  const [motionBlur, setMotionBlur] = useState(false);
  const [outputFormat, setOutputFormat] = useState('EXR');

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-3 py-2.5 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
        <span className="text-[10px] font-bold text-text-primary tracking-widest uppercase">RENDER SETTINGS</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>
          <span className="text-[9px] font-mono text-success">RT ACTIVE</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <SectionBlock title="ENGINE" icon={<Cpu size={10} />}>
          <SelectRow label="QUALITY" options={['LOW', 'MED', 'HIGH', 'MAX']} value={sampling} onChange={setSampling} />
          <SelectRow label="LIGHT" options={['FLAT', 'PHONG', 'PBR', 'PT']} value={lightModel} onChange={setLightModel} />
          <div className="grid grid-cols-2 gap-2 mt-1">
            {[
              { label: 'SAMPLES', value: '512' },
              { label: 'BOUNCES', value: '8' },
              { label: 'TILE W', value: '256px' },
              { label: 'TILE H', value: '256px' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface-0 border border-white/[0.06] rounded-md px-2 py-1.5">
                <div className="text-[8px] font-mono text-text-muted tracking-widest">{label}</div>
                <div className="text-[11px] font-mono text-brand-teal mt-0.5">{value}</div>
              </div>
            ))}
          </div>
        </SectionBlock>

        <SectionBlock title="LIGHTING & SHADOWS" icon={<Sun size={10} />}>
          <ToggleRow label="SHADOWS" active={shadows} onToggle={() => setShadows(!shadows)} />
          <ToggleRow label="AMB. OCCLUSION" active={ao} onToggle={() => setAo(!ao)} />
          <ToggleRow label="SCREEN SPACE REFL." active={ssr} onToggle={() => setSsr(!ssr)} />
          {shadows && (
            <SelectRow label="SHADOW" options={['SOFT', 'HARD', 'PCF', 'PCSS']} value="PCF" onChange={() => {}} />
          )}
        </SectionBlock>

        <SectionBlock title="POST FX" icon={<Sliders size={10} />} defaultOpen={false}>
          <ToggleRow label="BLOOM" active={bloom} onToggle={() => setBloom(!bloom)} />
          <ToggleRow label="DEPTH OF FIELD" active={dof} onToggle={() => setDof(!dof)} />
          <ToggleRow label="MOTION BLUR" active={motionBlur} onToggle={() => setMotionBlur(!motionBlur)} />
          <ToggleRow label="CHROMATIC ABR." active={false} onToggle={() => {}} />
          <ToggleRow label="FILM GRAIN" active={false} onToggle={() => {}} />
        </SectionBlock>

        <SectionBlock title="OUTPUT" icon={<Eye size={10} />} defaultOpen={false}>
          <SelectRow label="FORMAT" options={['PNG', 'EXR', 'WEBP', 'MP4']} value={outputFormat} onChange={setOutputFormat} />
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'WIDTH', value: '3840' },
              { label: 'HEIGHT', value: '2160' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface-0 border border-white/[0.06] rounded-md px-2 py-1.5">
                <div className="text-[8px] font-mono text-text-muted">{label}</div>
                <div className="text-[11px] font-mono text-text-primary mt-0.5">{value}px</div>
              </div>
            ))}
          </div>
          <div className="text-[9px] font-mono text-text-disabled bg-surface-0 border border-white/[0.06] rounded-md px-2 py-1.5">
            CODEC: <span className="text-brand-teal">{outputFormat} · 32-BIT · LINEAR</span>
          </div>
        </SectionBlock>

        <div className="px-3 py-3">
          <button className="w-full py-2 bg-brand hover:bg-brand-dark text-white text-[10px] font-bold tracking-widest uppercase rounded-md transition-colors flex items-center justify-center gap-2">
            <Cpu size={11} />
            RENDER SCENE
          </button>
          <button className="w-full py-2 mt-2 bg-surface-2 border border-white/[0.08] text-text-secondary hover:text-text-primary text-[10px] font-semibold tracking-wider uppercase rounded-md transition-colors">
            RENDER PREVIEW
          </button>
        </div>
      </div>
    </div>
  );
};

export default RenderSettingsPanel;
