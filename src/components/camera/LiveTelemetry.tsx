import React from 'react';
import { Radio } from 'lucide-react';

interface TelemetryField {
  label: string;
  value: string;
}

const fields: TelemetryField[] = [
  { label: 'DIST', value: '0' },
  { label: 'INTER', value: '0°' },
  { label: 'POSIT', value: '0°' },
  { label: 'SCALE', value: '0%' },
];

const LiveTelemetry = () => (
  <div className="border-b border-white/[0.06]">
    <div className="flex items-center gap-2 px-4 py-2.5">
      <Radio size={11} className="text-brand" />
      <span className="text-[10px] font-bold text-text-muted tracking-[0.15em] uppercase">Live Telemetry</span>
    </div>
    <div className="grid grid-cols-2 gap-px bg-white/[0.04] mx-4 mb-4 rounded-lg overflow-hidden border border-white/[0.06]">
      {fields.map((f) => (
        <div key={f.label} className="bg-surface-1 px-3 py-3">
          <div className="text-[9px] font-semibold text-text-muted uppercase tracking-wider mb-1">{f.label}</div>
          <div className="text-sm font-semibold text-text-primary font-mono">{f.value}</div>
        </div>
      ))}
    </div>
  </div>
);

export default LiveTelemetry;
