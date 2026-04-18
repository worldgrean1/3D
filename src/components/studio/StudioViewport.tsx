import React, { useState } from 'react';
import { Grid3x3 as Grid3X3, Maximize2, RotateCcw, ZoomIn, ZoomOut, Move3d as Move3D, Eye, Sun } from 'lucide-react';

type ViewMode = 'perspective' | 'top' | 'front' | 'right';
type RenderMode = 'solid' | 'wireframe' | 'material' | 'rendered';

const viewModes: ViewMode[] = ['perspective', 'top', 'front', 'right'];
const renderModes: { id: RenderMode; label: string }[] = [
  { id: 'solid', label: 'SOLID' },
  { id: 'wireframe', label: 'WIRE' },
  { id: 'material', label: 'MAT' },
  { id: 'rendered', label: 'PBR' },
];

const GridLines = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid-small" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#4da3ff" strokeWidth="0.4" />
      </pattern>
      <pattern id="grid-large" width="100" height="100" patternUnits="userSpaceOnUse">
        <rect width="100" height="100" fill="url(#grid-small)" />
        <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#4da3ff" strokeWidth="1" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid-large)" />
    <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#ff4d4d" strokeWidth="0.6" opacity="0.5" />
    <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#3ddc97" strokeWidth="0.6" opacity="0.5" />
  </svg>
);

const MeshWireframe = ({ renderMode }: { renderMode: RenderMode }) => {
  const isWire = renderMode === 'wireframe';
  const isMat = renderMode === 'material';
  const isPBR = renderMode === 'rendered';

  return (
    <svg viewBox="0 0 300 260" className="w-full h-full max-w-[340px] max-h-[260px]" style={{ filter: isPBR ? 'drop-shadow(0 0 24px rgba(0,178,169,0.4))' : undefined }}>
      {isPBR && (
        <defs>
          <radialGradient id="pbr-body" cx="40%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#4da3ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0b1326" stopOpacity="0.8" />
          </radialGradient>
          <radialGradient id="pbr-top" cx="50%" cy="20%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#131b2e" stopOpacity="0.6" />
          </radialGradient>
          <radialGradient id="pbr-accent" cx="30%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#3ddc97" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0.0" />
          </radialGradient>
        </defs>
      )}
      {isMat && (
        <defs>
          <linearGradient id="mat-body" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2d3449" />
            <stop offset="100%" stopColor="#131b2e" />
          </linearGradient>
        </defs>
      )}

      <g transform="translate(150, 130)">
        {/* Main body */}
        <polygon
          points="0,-90 70,-50 70,50 0,90 -70,50 -70,-50"
          fill={isPBR ? 'url(#pbr-body)' : isMat ? 'url(#mat-body)' : 'none'}
          stroke={isWire ? '#4da3ff' : isPBR ? '#4da3ff' : '#2d3449'}
          strokeWidth={isWire ? 0.8 : 1}
          strokeOpacity={isWire ? 0.9 : 0.4}
        />
        {/* Top cap */}
        <polygon
          points="0,-90 40,-70 0,-50 -40,-70"
          fill={isPBR ? 'url(#pbr-top)' : isMat ? '#1b2438' : 'none'}
          stroke={isWire ? '#4da3ff' : '#2d3449'}
          strokeWidth={isWire ? 0.8 : 0.5}
          strokeOpacity={0.6}
        />
        {/* Inner detail lines */}
        {isWire && (
          <>
            <line x1="0" y1="-90" x2="0" y2="90" stroke="#4da3ff" strokeWidth="0.4" strokeOpacity="0.4" />
            <line x1="-70" y1="-50" x2="70" y2="50" stroke="#4da3ff" strokeWidth="0.4" strokeOpacity="0.3" />
            <line x1="70" y1="-50" x2="-70" y2="50" stroke="#4da3ff" strokeWidth="0.4" strokeOpacity="0.3" />
            <circle cx="0" cy="0" r="40" fill="none" stroke="#4da3ff" strokeWidth="0.5" strokeOpacity="0.3" strokeDasharray="4,4" />
          </>
        )}
        {/* Accent ring */}
        <circle
          cx="0" cy="0" r="30"
          fill={isPBR ? 'url(#pbr-accent)' : 'none'}
          stroke={isPBR ? '#3ddc97' : '#BF1F2F'}
          strokeWidth={isPBR ? 1 : 0.7}
          strokeOpacity={isPBR ? 0.6 : 0.5}
          strokeDasharray={isPBR ? undefined : '3,3'}
        />
        {/* Center point */}
        <circle cx="0" cy="0" r="3" fill={isPBR ? '#3ddc97' : '#BF1F2F'} opacity="0.8" />
        {/* Sub-elements */}
        <rect x="-15" y="-15" width="30" height="30" rx="2"
          fill={isPBR ? 'rgba(77,163,255,0.15)' : isMat ? 'rgba(45,52,73,0.8)' : 'none'}
          stroke={isWire ? '#4da3ff' : '#2d3449'}
          strokeWidth="0.6"
          strokeOpacity="0.6"
          transform="rotate(45)"
        />
        {/* Arm extensions */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          return (
            <line
              key={angle}
              x1={Math.cos(rad) * 30}
              y1={Math.sin(rad) * 30}
              x2={Math.cos(rad) * 68}
              y2={Math.sin(rad) * 68}
              stroke={angle === 0 ? '#ff4d4d' : angle === 120 ? '#3ddc97' : angle === 240 ? '#4da3ff' : '#2d3449'}
              strokeWidth="0.8"
              strokeOpacity={isWire ? 0.9 : 0.3}
            />
          );
        })}
      </g>
    </svg>
  );
};

interface StudioViewportProps {
  activeObject: string;
}

const StudioViewport = ({ activeObject }: StudioViewportProps) => {
  const [viewMode, setViewMode] = useState<ViewMode>('perspective');
  const [renderMode, setRenderMode] = useState<RenderMode>('solid');
  const [showGrid, setShowGrid] = useState(true);

  return (
    <div className="flex-1 bg-surface-0 relative flex flex-col overflow-hidden">
      <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
        {viewModes.map((m) => (
          <button
            key={m}
            onClick={() => setViewMode(m)}
            className={`text-[9px] font-mono font-semibold tracking-wider px-2 py-1 rounded-sm border transition-colors uppercase ${
              viewMode === m
                ? 'bg-info/20 border-info/40 text-info'
                : 'bg-surface-2/60 border-white/[0.06] text-text-disabled hover:text-text-muted'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
        {renderModes.map((r) => (
          <button
            key={r.id}
            onClick={() => setRenderMode(r.id)}
            className={`text-[9px] font-mono font-semibold tracking-wider px-2 py-1 rounded-sm border transition-colors ${
              renderMode === r.id
                ? 'bg-brand/20 border-brand/40 text-brand'
                : 'bg-surface-2/60 border-white/[0.06] text-text-disabled hover:text-text-muted'
            }`}
          >
            {r.label}
          </button>
        ))}
        <button
          onClick={() => setShowGrid(!showGrid)}
          className={`w-7 h-7 rounded-sm border flex items-center justify-center transition-colors ${
            showGrid ? 'bg-brand-teal/20 border-brand-teal/30 text-brand-teal' : 'bg-surface-2/60 border-white/[0.06] text-text-disabled'
          }`}
        >
          <Grid3X3 size={11} />
        </button>
      </div>

      {showGrid && <GridLines />}

      <div className="flex-1 flex items-center justify-center relative">
        <MeshWireframe renderMode={renderMode} />

        <div className="absolute bottom-4 left-4 flex flex-col gap-1.5">
          {[
            { axis: 'X', color: 'bg-danger' },
            { axis: 'Y', color: 'bg-success' },
            { axis: 'Z', color: 'bg-info' },
          ].map(({ axis, color }) => (
            <div key={axis} className="flex items-center gap-2">
              <div className={`w-5 h-0.5 rounded-full ${color}`}></div>
              <span className="text-[9px] font-mono text-text-disabled">{axis}</span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 right-4 flex flex-col gap-1.5">
          <button className="w-7 h-7 bg-surface-2/80 border border-white/[0.08] rounded-md flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors">
            <ZoomIn size={12} />
          </button>
          <button className="w-7 h-7 bg-surface-2/80 border border-white/[0.08] rounded-md flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors">
            <ZoomOut size={12} />
          </button>
          <button className="w-7 h-7 bg-surface-2/80 border border-white/[0.08] rounded-md flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors">
            <RotateCcw size={12} />
          </button>
          <button className="w-7 h-7 bg-surface-2/80 border border-white/[0.08] rounded-md flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors">
            <Maximize2 size={12} />
          </button>
        </div>

        <div className="absolute top-1/2 left-4 -translate-y-1/2 flex flex-col gap-2">
          {[Move3D, RotateCcw, Eye, Sun].map((Icon, i) => (
            <button
              key={i}
              className={`w-7 h-7 border rounded-md flex items-center justify-center transition-colors ${
                i === 0
                  ? 'bg-brand/20 border-brand/40 text-brand'
                  : 'bg-surface-2/80 border-white/[0.08] text-text-muted hover:text-text-secondary'
              }`}
            >
              <Icon size={12} />
            </button>
          ))}
        </div>
      </div>

      <div className="flex-shrink-0 h-8 border-t border-white/[0.06] bg-surface-1/50 flex items-center px-3 gap-4">
        <span className="text-[9px] font-mono text-text-disabled">
          CAM: <span className="text-text-muted uppercase">{viewMode}</span>
        </span>
        <span className="text-[9px] font-mono text-text-disabled">
          RENDER: <span className="text-text-muted uppercase">{renderMode}</span>
        </span>
        <span className="text-[9px] font-mono text-text-disabled">
          OBJECT: <span className="text-brand uppercase">{activeObject}</span>
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>
          <span className="text-[9px] font-mono text-success">GPU READY</span>
        </div>
      </div>
    </div>
  );
};

export default StudioViewport;
