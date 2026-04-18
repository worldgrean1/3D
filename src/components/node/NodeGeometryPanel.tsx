import React from 'react';
import { Square, ChevronDown } from 'lucide-react';

interface GeomFieldProps {
  label: string;
  value: string;
  unit?: string;
  span?: boolean;
}

const GeomField = ({ label, value, unit = 'PX', span = false }: GeomFieldProps) => (
  <div className={span ? 'col-span-2' : ''}>
    <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">{label}</div>
    <div className="flex items-center bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5 gap-1">
      <input
        type="text"
        defaultValue={value}
        className="bg-transparent text-[11px] font-medium text-text-primary w-full outline-none font-mono"
      />
      {unit && <span className="text-[9px] text-text-disabled flex-shrink-0">{unit}</span>}
    </div>
  </div>
);

const NodeGeometryPanel = () => (
  <div className="border-b border-white/[0.06]">
    <div className="flex items-center justify-between px-4 py-2.5 cursor-pointer hover:bg-white/[0.02] transition-colors">
      <div className="flex items-center gap-2">
        <Square size={11} className="text-info" />
        <span className="text-[10px] font-bold text-text-secondary tracking-wider uppercase">Geometry</span>
      </div>
      <ChevronDown size={11} className="text-text-muted" />
    </div>
    <div className="px-4 pb-4">
      <div className="grid grid-cols-2 gap-2">
        <GeomField label="WIDTH" value="Auto" unit="" />
        <GeomField label="HEIGHT" value="Auto" unit="" />
        <GeomField label="MIN W" value="--" />
        <GeomField label="MIN H" value="--" />
        <GeomField label="MAX W" value="None" />
        <GeomField label="MAX H" value="None" />
        <GeomField label="BORDER RADIUS" value="--" span={true} />
      </div>
    </div>
  </div>
);

export default NodeGeometryPanel;
