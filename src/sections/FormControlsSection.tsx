import React, { useState } from 'react';
import { Type, Cpu, ChevronDown, ChevronUp } from 'lucide-react';
import SectionPanel from '../components/SectionPanel';
import TelemetryBlock from '../components/TelemetryBlock';

const FormControlsSection = () => {
  const [toggleState, setToggleState] = useState(true);

  return (
    <>
      <SectionPanel title="Form Inputs & Controls">
        <div className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-secondary flex items-center justify-between">
              Project Name
              <span className="text-[10px] text-danger font-medium">Required</span>
            </label>
            <div className="relative">
              <Type className="absolute left-3 top-2.5 text-text-muted" size={14} />
              <input
                type="text"
                defaultValue="Ares_Core_Environment_v2"
                className="w-full bg-surface-2 border border-border-default focus:border-brand-light outline-none text-text-primary pl-9 pr-3 py-2.5 text-sm rounded-lg transition-colors focus:ring-1 focus:ring-brand/20"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-secondary">Coordinate Z</label>
            <div className="flex items-center bg-surface-2 border border-border-default rounded-lg focus-within:border-brand-light focus-within:ring-1 focus-within:ring-brand/20 transition-all overflow-hidden">
              <input
                type="text"
                defaultValue="1024.00"
                className="bg-transparent text-text-primary font-mono text-sm px-3 py-2.5 w-full outline-none"
              />
              <div className="flex flex-col border-l border-border-subtle w-7 flex-shrink-0">
                <button className="h-4 hover:bg-surface-3 text-text-muted hover:text-text-secondary flex items-center justify-center transition-colors">
                  <ChevronUp size={11} />
                </button>
                <button className="h-4 hover:bg-surface-3 text-text-muted hover:text-text-secondary flex items-center justify-center border-t border-border-subtle transition-colors">
                  <ChevronDown size={11} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-text-secondary">Rendering Engine</label>
            <button className="w-full flex justify-between items-center bg-surface-2 border border-border-default hover:border-border-strong rounded-lg px-3 py-2.5 text-sm text-text-primary transition-colors">
              <span className="flex items-center gap-2">
                <Cpu size={14} className="text-brand" /> Raytracer V9
              </span>
              <ChevronDown size={14} className="text-text-muted" />
            </button>
          </div>

          <div className="flex items-center justify-between p-3.5 border border-border-default bg-surface-2 rounded-lg">
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-text-primary">Real-time Shadows</span>
              <span className="text-xs text-text-muted">Performance impact: High</span>
            </div>
            <button
              onClick={() => setToggleState(!toggleState)}
              className={`w-10 h-5.5 relative rounded-full transition-colors ${
                toggleState ? 'bg-brand' : 'bg-surface-3'
              }`}
              style={{ height: '22px', width: '40px' }}
            >
              <div
                className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${
                  toggleState ? 'left-[20px]' : 'left-[3px]'
                }`}
              ></div>
            </button>
          </div>
        </div>
      </SectionPanel>

      <SectionPanel title="System Telemetry" tight>
        <div className="grid grid-cols-2">
          <TelemetryBlock label="CPU Load" value="48%" status="normal" />
          <TelemetryBlock label="GPU Temp" value="72°C" status="warning" />
          <TelemetryBlock label="VRAM" value="12.4 GB" status="normal" />
          <TelemetryBlock label="Network" value="Offline" status="error" />
        </div>
      </SectionPanel>
    </>
  );
};

export default FormControlsSection;
