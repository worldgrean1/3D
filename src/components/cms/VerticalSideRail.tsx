import React from 'react';
import { FileText, Camera, Box, Layers, Music, Wrench, Cpu, Settings } from 'lucide-react';

interface RailItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const items: RailItem[] = [
  { icon: <FileText size={14} />, label: 'CONTENT', active: true },
  { icon: <Camera size={14} />, label: 'CAMERA' },
  { icon: <Box size={14} />, label: 'SCENE' },
  { icon: <Layers size={14} />, label: 'LAYERS' },
  { icon: <Music size={14} />, label: 'AUDIO' },
  { icon: <Wrench size={14} />, label: 'TOOLS' },
  { icon: <Cpu size={14} />, label: '3D STUDIO' },
];

const VerticalSideRail = () => (
  <div className="w-9 bg-surface-1 border-r border-white/[0.06] flex flex-col items-center py-2 gap-1 flex-shrink-0">
    {items.map((item) => (
      <button
        key={item.label}
        className={`w-full flex flex-col items-center gap-1 py-2.5 cursor-pointer transition-colors relative ${
          item.active
            ? 'text-brand'
            : 'text-text-disabled hover:text-text-secondary'
        }`}
      >
        {item.active && (
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-brand rounded-r-full"></div>
        )}
        {item.icon}
        <span
          className="text-[7px] font-semibold tracking-widest uppercase"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontSize: '6px', letterSpacing: '0.15em' }}
        >
          {item.label}
        </span>
      </button>
    ))}
    <div className="mt-auto mb-1">
      <button className="w-full flex flex-col items-center gap-1 py-2.5 text-text-disabled hover:text-text-secondary transition-colors">
        <Settings size={14} />
      </button>
    </div>
  </div>
);

export default VerticalSideRail;
