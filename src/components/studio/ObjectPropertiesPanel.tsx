import React, { useState } from 'react';
import { ChevronDown, Eye, Lock, RotateCcw, Maximize2, Move3d as Move3D, Cpu, Palette } from 'lucide-react';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Vec3FieldProps {
  label: string;
  value: Vec3;
  unit?: string;
  accentColor?: string;
}

const Vec3Field = ({ label, value, unit = '', accentColor }: Vec3FieldProps) => (
  <div className="flex items-center gap-2">
    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-20 flex-shrink-0">{label}</span>
    <div className="flex gap-1 flex-1">
      {(['x', 'y', 'z'] as const).map((axis, i) => (
        <div key={axis} className="flex-1 bg-surface-0 border border-white/[0.08] rounded-md px-1.5 py-1 flex items-center gap-1">
          <span className={`text-[8px] font-bold uppercase ${i === 0 ? 'text-danger' : i === 1 ? 'text-success' : 'text-info'}`}>
            {axis}
          </span>
          <span className="text-[10px] font-mono text-text-primary flex-1 text-right">
            {value[axis].toFixed(2)}{unit}
          </span>
        </div>
      ))}
    </div>
  </div>
);

interface SliderFieldProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  color?: string;
  unit?: string;
}

const SliderField = ({ label, value, min = 0, max = 1, color = '#00B2A9', unit = '' }: SliderFieldProps) => {
  const [val, setVal] = useState(value);
  const pct = ((val - min) / (max - min)) * 100;

  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-20 flex-shrink-0">{label}</span>
      <div className="flex-1 relative h-5 bg-surface-0 border border-white/[0.08] rounded-md overflow-hidden cursor-ew-resize"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const newPct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
          setVal(min + newPct * (max - min));
        }}
      >
        <div className="absolute left-0 top-0 h-full rounded-md opacity-70" style={{ width: `${pct}%`, backgroundColor: color }}></div>
        <div className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-sm bg-white/90 border border-white/20 shadow-md" style={{ left: `calc(${pct}% - 5px)` }}></div>
      </div>
      <div className="w-14 bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1 text-center flex-shrink-0">
        <span className="text-[10px] font-mono text-text-primary">{val.toFixed(2)}{unit}</span>
      </div>
    </div>
  );
};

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

interface ObjectPropertiesPanelProps {
  selectedId: string;
}

const ObjectPropertiesPanel = ({ selectedId }: ObjectPropertiesPanelProps) => {
  const objName = selectedId.replace(/-/g, ' ').toUpperCase();

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-3 py-2.5 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
        <span className="text-[10px] font-bold text-text-primary tracking-widest uppercase">OBJECT PROPERTIES</span>
        <div className="bg-surface-3 border border-white/[0.08] px-2 py-0.5 rounded-md">
          <span className="text-[9px] font-mono text-text-muted uppercase truncate max-w-[80px] block">{objName}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <SectionBlock title="TRANSFORM" icon={<Move3D size={10} />}>
          <Vec3Field label="Position" value={{ x: 0.00, y: 1.24, z: -0.50 }} unit="m" />
          <Vec3Field label="Rotation" value={{ x: 0.00, y: 45.0, z: 0.00 }} unit="°" />
          <Vec3Field label="Scale" value={{ x: 1.00, y: 1.00, z: 1.00 }} />
        </SectionBlock>

        <SectionBlock title="GEOMETRY" icon={<Maximize2 size={10} />}>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'VERTS', value: '12,480' },
              { label: 'FACES', value: '24,960' },
              { label: 'EDGES', value: '37,440' },
              { label: 'TRIS', value: '49,920' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-surface-0 border border-white/[0.06] rounded-md px-2 py-1.5">
                <div className="text-[8px] font-mono text-text-muted tracking-widest">{label}</div>
                <div className="text-[11px] font-mono text-info mt-0.5">{value}</div>
              </div>
            ))}
          </div>
        </SectionBlock>

        <SectionBlock title="PHYSICS" icon={<Cpu size={10} />} defaultOpen={false}>
          <SliderField label="MASS" value={1.0} min={0} max={100} color="#ffb020" unit=" kg" />
          <SliderField label="FRICTION" value={0.5} color="#ffb020" />
          <SliderField label="RESTITUTION" value={0.2} color="#ffb020" />
          <div className="flex items-center gap-2 mt-1">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-20 flex-shrink-0">BODY TYPE</span>
            <div className="flex gap-1 flex-1">
              {['RIGID', 'SOFT', 'STATIC'].map((t, i) => (
                <button
                  key={t}
                  className={`flex-1 text-[9px] font-semibold py-1 rounded-sm border transition-colors ${
                    i === 0
                      ? 'bg-warning/10 border-warning/30 text-warning'
                      : 'bg-surface-0 border-white/[0.08] text-text-disabled hover:text-text-muted'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </SectionBlock>

        <SectionBlock title="MATERIAL OVERRIDE" icon={<Palette size={10} />} defaultOpen={false}>
          <SliderField label="METALNESS" value={0.70} color="#00B2A9" />
          <SliderField label="ROUGHNESS" value={0.45} color="#00B2A9" />
          <SliderField label="OPACITY" value={1.00} color="#00B2A9" />
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider w-20 flex-shrink-0">BASE COLOR</span>
            <div className="flex items-center gap-2 flex-1 bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5">
              <div className="w-4 h-4 rounded-sm border border-white/20 flex-shrink-0" style={{ backgroundColor: '#2A2A2A' }}></div>
              <span className="text-[10px] font-mono text-text-primary">#2A2A2A</span>
            </div>
          </div>
        </SectionBlock>

        <div className="px-3 py-3">
          <div className="bg-surface-0/60 border border-white/[0.04] rounded-lg p-3">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="w-1 h-1 rounded-full bg-success animate-pulse"></div>
              <span className="text-[9px] font-semibold text-success tracking-widest uppercase">LIVE DATA</span>
            </div>
            <p className="text-[9px] text-text-muted leading-relaxed">
              <span className="text-brand font-semibold">OBJ:</span> {objName} — selected in scene. Changes are applied in real-time to the render pipeline.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-shrink-0 border-t border-white/[0.06] px-3 py-2 flex items-center gap-2">
        <button className="flex-1 text-[10px] font-semibold py-1.5 rounded-md bg-brand hover:bg-brand-dark text-white transition-colors tracking-wider">
          APPLY
        </button>
        <button className="flex-1 text-[10px] font-semibold py-1.5 rounded-md bg-surface-2 border border-white/[0.08] text-text-secondary hover:text-text-primary transition-colors tracking-wider">
          RESET
        </button>
      </div>
    </div>
  );
};

export default ObjectPropertiesPanel;
