import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Copy, Eye, X, Plus, RefreshCw } from 'lucide-react';

type KeyframeType = 'ENTRY' | 'TRANSITION' | 'FOCUS' | 'EXIT';

const tagColors: Record<KeyframeType, string> = {
  ENTRY: 'bg-success/20 text-success border-success/30',
  TRANSITION: 'bg-warning/20 text-warning border-warning/30',
  FOCUS: 'bg-info/20 text-info border-info/30',
  EXIT: 'bg-danger/20 text-danger border-danger/30',
};

interface KeyframeCardProps {
  index: number;
  tag: KeyframeType;
  title: string;
  expanded?: boolean;
  scroll?: string;
  orbit?: string;
  pitch?: string;
  dist?: string;
  fov?: string;
  ease?: string;
  target?: string;
  vel?: string;
  push?: string;
  catmull?: string;
}

interface CollapsedKeyframeProps {
  index: number;
  tag: KeyframeType;
  title: string;
  s?: string;
  o?: string;
  dist?: string;
  deg?: string;
  target?: string;
}

export const CollapsedKeyframe = ({ index, tag, title, s, o, dist, deg, target }: CollapsedKeyframeProps) => (
  <div className="flex items-center gap-2 px-3 py-2 hover:bg-white/[0.03] transition-colors cursor-pointer border-b border-white/[0.04]">
    <span className="text-[10px] font-mono text-text-muted w-4 flex-shrink-0">{index}</span>
    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm border ${tagColors[tag]} flex-shrink-0`}>{tag}</span>
    <span className="text-[10px] font-semibold text-text-secondary flex-1 truncate">{title}</span>
    <div className="flex items-center gap-2 text-[9px] font-mono text-text-disabled flex-shrink-0">
      {s && <span>S: {s}</span>}
      {o && <span>O: {o}</span>}
      {dist && <span>{dist}</span>}
      {deg && <span>{deg}°</span>}
      {target && <span className="text-info">{target}</span>}
    </div>
    <div className="flex items-center gap-1 ml-1">
      <button className="w-5 h-5 flex items-center justify-center text-text-disabled hover:text-text-secondary transition-colors">
        <Copy size={9} />
      </button>
      <button className="w-5 h-5 flex items-center justify-center text-text-disabled hover:text-text-secondary transition-colors">
        <Eye size={9} />
      </button>
    </div>
  </div>
);

const SubSection = ({ label, value, active = false }: { label: string; value: string; active?: boolean }) => (
  <div className={`flex items-center justify-between px-3 py-2 rounded-md cursor-pointer transition-colors ${active ? 'bg-brand/10 border border-brand/20' : 'bg-surface-0/50 hover:bg-surface-0/80 border border-white/[0.04]'}`}>
    <div className="flex items-center gap-1.5">
      <ChevronRight size={10} className={active ? 'text-brand' : 'text-text-muted'} />
      <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'text-brand' : 'text-text-secondary'}`}>{label}</span>
      {active && <span className="w-1.5 h-1.5 rounded-full bg-brand"></span>}
    </div>
    <span className="text-[9px] font-mono text-text-muted">{value}</span>
  </div>
);

const KeyframeCard = ({
  index, tag, title, expanded = false,
  scroll = '0', orbit = '260', pitch = '85', dist = '7', fov = '50', ease = 'DRAMATIC',
  target = 'center (Scene Offline)', vel = 'VEL: 1.4x', push = 'PUSH: 70%', catmull = 'CATMULL-ROM'
}: KeyframeCardProps) => {
  const [open, setOpen] = useState(expanded);

  return (
    <div className={`border-b border-white/[0.06] ${open ? 'bg-brand/[0.04]' : ''}`}>
      <div
        className="flex items-center gap-2 px-3 py-2.5 cursor-pointer hover:bg-white/[0.03] transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="text-[10px] font-mono text-text-muted w-4 flex-shrink-0">{index}</span>
        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm border ${tagColors[tag]} flex-shrink-0`}>{tag}</span>
        <span className="text-xs font-semibold text-text-primary flex-1">{title}</span>
        <div className="flex items-center gap-1">
          <button className="w-5 h-5 flex items-center justify-center text-text-disabled hover:text-text-secondary">
            <Copy size={9} />
          </button>
          <button className="w-5 h-5 flex items-center justify-center text-text-disabled hover:text-text-secondary">
            <Eye size={9} />
          </button>
          <button className="w-5 h-5 flex items-center justify-center text-text-disabled hover:text-danger">
            <X size={9} />
          </button>
        </div>
      </div>

      {open && (
        <div className="px-3 pb-3 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">SCROLL</div>
              <div className="flex items-center gap-1 mb-1">
                {['0', '25', '50', '75', '100'].map((v) => (
                  <button key={v} className={`text-[8px] px-1 py-0.5 rounded border transition-colors ${v === '0' ? 'bg-brand/20 border-brand/40 text-brand' : 'border-white/10 text-text-disabled hover:text-text-secondary'}`}>{v}</button>
                ))}
              </div>
              <div className="flex items-center bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5">
                <input type="text" defaultValue={scroll} className="bg-transparent text-xs font-mono text-text-primary w-full outline-none" />
                <span className="text-[9px] text-text-muted">%</span>
              </div>
            </div>
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">DIST</div>
              <div className="bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5 mt-[18px]">
                <input type="text" defaultValue={dist} className="bg-transparent text-xs font-mono text-text-primary w-full outline-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">ORBIT</div>
              <div className="flex items-center bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5">
                <input type="text" defaultValue={orbit} className="bg-transparent text-xs font-mono text-text-primary w-full outline-none" />
                <span className="text-[9px] text-text-muted">°</span>
              </div>
            </div>
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">PITCH</div>
              <div className="flex items-center bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5">
                <input type="text" defaultValue={pitch} className="bg-transparent text-xs font-mono text-text-primary w-full outline-none" />
                <span className="text-[9px] text-text-muted">°</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">FOV</div>
              <div className="bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5">
                <input type="text" defaultValue={fov} className="bg-transparent text-xs font-mono text-text-primary w-full outline-none" />
              </div>
            </div>
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">EASE</div>
              <div className="flex items-center justify-between bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5 cursor-pointer">
                <span className="text-xs font-medium text-text-primary">{ease}</span>
                <ChevronDown size={10} className="text-text-muted" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">KEYFRAME TAG</div>
              <div className="flex items-center justify-between bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5 cursor-pointer">
                <span className="text-xs font-medium text-text-primary">ENTRY</span>
                <ChevronDown size={10} className="text-text-muted" />
              </div>
            </div>
            <div>
              <div className="text-[9px] text-text-muted uppercase tracking-wider mb-1">TARGET TRANSFORM</div>
              <div className="flex items-center justify-between bg-surface-0 border border-white/[0.08] rounded-md px-2 py-1.5 cursor-pointer">
                <span className="text-[10px] text-text-secondary truncate">{target}</span>
                <ChevronDown size={10} className="text-text-muted flex-shrink-0 ml-1" />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <SubSection label="Motion Dynamics" value={vel} active={true} />
            <SubSection label="Cinematic Effects" value={push} active={true} />
            <SubSection label="Advanced Easing" value={catmull} active={false} />
          </div>
        </div>
      )}
    </div>
  );
};

export default KeyframeCard;
