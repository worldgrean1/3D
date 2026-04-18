import React, { useState } from 'react';
import { Volume2, Music, Layers, Speaker, Activity } from 'lucide-react';

interface FeatureItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  sublabel: string;
  active?: boolean;
}

const features: FeatureItem[] = [
  { id: 'waypoints', icon: <Music size={13} />, label: 'WAYPOINTS', sublabel: 'SCROLL TRIGGERS', active: false },
  { id: 'ambient', icon: <Activity size={13} />, label: 'AMBIENT', sublabel: 'BACKGROUND LOOP', active: true },
  { id: 'volume', icon: <Volume2 size={13} />, label: 'VOLUME', sublabel: 'GLOBAL MASTER', active: false },
  { id: 'spatial', icon: <Layers size={13} />, label: 'SPATIAL DEPTH', sublabel: 'DISTANCE RANGE', active: false },
];

interface AudioSystemPanelProps {
  selectedFeature?: string;
  onSelectFeature?: (id: string) => void;
}

const AudioSystemPanel = ({ selectedFeature = 'ambient', onSelectFeature }: AudioSystemPanelProps) => (
  <div className="w-[160px] xl:w-[190px] 2xl:w-[210px] bg-surface-1 border-r border-white/[0.06] flex flex-col flex-shrink-0 h-full overflow-hidden">
    <div className="px-4 py-3 border-b border-white/[0.06]">
      <span className="text-[10px] font-bold text-brand tracking-[0.2em] uppercase">// Audio System</span>
    </div>

    <div className="p-3 border-b border-white/[0.06]">
      <div className="bg-surface-2 border border-white/[0.08] rounded-lg p-3 cursor-pointer hover:border-white/20 transition-colors">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-6 h-6 bg-brand/10 border border-brand/20 rounded-md flex items-center justify-center">
            <Speaker size={12} className="text-brand" />
          </div>
          <span className="text-[10px] font-bold text-text-primary tracking-wider uppercase">Spatial Audio Engine</span>
        </div>
        <p className="text-[9px] text-text-muted leading-relaxed">Audio waypoints, soundscapes, and scroll triggers synced to 3D.</p>
      </div>
    </div>

    <div className="px-4 py-2 border-b border-white/[0.06]">
      <span className="text-[10px] font-bold text-brand tracking-[0.2em] uppercase">// Features Registry</span>
    </div>

    <div className="flex-1 overflow-y-auto py-1">
      {features.map((f) => (
        <div
          key={f.id}
          className={`flex items-center gap-2.5 px-3 py-2.5 cursor-pointer transition-colors relative ${
            f.id === selectedFeature
              ? 'bg-brand/10 border-l-2 border-brand'
              : 'hover:bg-white/[0.03]'
          }`}
          onClick={() => onSelectFeature && onSelectFeature(f.id)}
        >
          <span className={`flex-shrink-0 ${f.id === selectedFeature ? 'text-brand' : 'text-text-muted'}`}>
            {f.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className={`text-[10px] font-bold tracking-wider uppercase ${f.id === selectedFeature ? 'text-text-primary' : 'text-text-secondary'}`}>
              {f.label}
            </div>
            <div className="text-[9px] text-text-disabled font-mono">{f.sublabel}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default AudioSystemPanel;
