import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, ChevronRight, ChevronDown, Circle } from 'lucide-react';

interface TrackKeyframe {
  frame: number;
  type: 'position' | 'rotation' | 'scale' | 'material';
}

interface AnimationTrack {
  id: string;
  label: string;
  type: 'position' | 'rotation' | 'scale' | 'material';
  keyframes: TrackKeyframe[];
  color: string;
}

const tracks: AnimationTrack[] = [
  {
    id: 'pos-track',
    label: 'POSITION',
    type: 'position',
    color: '#ff4d4d',
    keyframes: [
      { frame: 0, type: 'position' },
      { frame: 24, type: 'position' },
      { frame: 60, type: 'position' },
      { frame: 90, type: 'position' },
    ],
  },
  {
    id: 'rot-track',
    label: 'ROTATION',
    type: 'rotation',
    color: '#3ddc97',
    keyframes: [
      { frame: 0, type: 'rotation' },
      { frame: 30, type: 'rotation' },
      { frame: 75, type: 'rotation' },
    ],
  },
  {
    id: 'scale-track',
    label: 'SCALE',
    type: 'scale',
    color: '#4da3ff',
    keyframes: [
      { frame: 10, type: 'scale' },
      { frame: 50, type: 'scale' },
      { frame: 100, type: 'scale' },
    ],
  },
  {
    id: 'mat-track',
    label: 'MATERIAL',
    type: 'material',
    color: '#00B2A9',
    keyframes: [
      { frame: 0, type: 'material' },
      { frame: 45, type: 'material' },
      { frame: 90, type: 'material' },
    ],
  },
];

const TOTAL_FRAMES = 120;
const FRAME_WIDTH = 4;

const StudioTimeline = () => {
  const [currentFrame, setCurrentFrame] = useState(24);
  const [playing, setPlaying] = useState(false);

  const frameToPercent = (frame: number) => (frame / TOTAL_FRAMES) * 100;

  return (
    <div className="flex-shrink-0 border-t border-white/[0.06] bg-surface-1" style={{ height: '160px' }}>
      <div className="flex h-full">
        <div className="w-[160px] xl:w-[190px] 2xl:w-[220px] flex-shrink-0 border-r border-white/[0.06] flex flex-col">
          <div className="h-8 border-b border-white/[0.06] flex items-center px-3 gap-2 flex-shrink-0">
            <span className="text-[9px] font-bold text-brand tracking-[0.18em] uppercase">// Timeline</span>
            <div className="ml-auto flex items-center gap-1">
              <button className="w-5 h-5 flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors" onClick={() => setCurrentFrame(0)}>
                <SkipBack size={9} />
              </button>
              <button
                className={`w-6 h-6 flex items-center justify-center rounded-sm border transition-colors ${
                  playing ? 'bg-brand/20 border-brand/40 text-brand' : 'border-white/[0.08] text-text-muted hover:text-text-secondary'
                }`}
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <Pause size={9} /> : <Play size={9} />}
              </button>
              <button className="w-5 h-5 flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors" onClick={() => setCurrentFrame(TOTAL_FRAMES)}>
                <SkipForward size={9} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-hidden">
            {tracks.map((track) => (
              <div key={track.id} className="h-8 border-b border-white/[0.04] flex items-center px-3 gap-2">
                <div className="w-1 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: track.color }}></div>
                <span className="text-[9px] font-semibold text-text-secondary tracking-wider uppercase flex-1 truncate">
                  {track.label}
                </span>
                <Circle size={8} className="text-text-disabled" />
              </div>
            ))}
          </div>

          <div className="flex-shrink-0 border-t border-white/[0.06] px-3 py-1.5 flex items-center gap-2">
            <span className="text-[9px] font-mono text-text-disabled">FPS: <span className="text-text-muted">24</span></span>
            <span className="text-[9px] font-mono text-text-disabled ml-auto">DUR: <span className="text-text-muted">5.0s</span></span>
          </div>
        </div>

        <div className="flex-1 flex flex-col overflow-hidden relative">
          <div className="h-8 border-b border-white/[0.06] flex-shrink-0 relative overflow-hidden">
            <div className="absolute inset-0 flex items-end pb-1">
              {Array.from({ length: TOTAL_FRAMES / 10 + 1 }, (_, i) => i * 10).map((frame) => (
                <div
                  key={frame}
                  className="absolute bottom-0 flex flex-col items-center"
                  style={{ left: `${frameToPercent(frame)}%` }}
                >
                  <span className="text-[8px] font-mono text-text-disabled">{frame}</span>
                  <div className="w-px h-2 bg-white/[0.08]"></div>
                </div>
              ))}
              {Array.from({ length: TOTAL_FRAMES / 2 }, (_, i) => (i + 1) * 2).filter(f => f % 10 !== 0).map((frame) => (
                <div
                  key={frame}
                  className="absolute bottom-0 w-px h-1 bg-white/[0.04]"
                  style={{ left: `${frameToPercent(frame)}%` }}
                ></div>
              ))}
            </div>
          </div>

          <div
            className="flex-1 overflow-hidden relative cursor-crosshair"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const pct = (e.clientX - rect.left) / rect.width;
              setCurrentFrame(Math.round(pct * TOTAL_FRAMES));
            }}
          >
            {tracks.map((track) => (
              <div key={track.id} className="h-8 border-b border-white/[0.04] relative">
                <div className="absolute inset-y-0 left-0 right-0 flex items-center">
                  <div className="w-full h-px bg-white/[0.04]"></div>
                </div>
                {track.keyframes.map((kf, ki) => (
                  <div
                    key={ki}
                    className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 border cursor-pointer hover:scale-125 transition-transform"
                    style={{
                      left: `calc(${frameToPercent(kf.frame)}% - 4px)`,
                      backgroundColor: track.color,
                      borderColor: track.color,
                    }}
                  ></div>
                ))}
              </div>
            ))}

            <div
              className="absolute top-0 bottom-0 w-px bg-brand z-10 pointer-events-none"
              style={{ left: `${frameToPercent(currentFrame)}%` }}
            >
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-brand rounded-full"></div>
            </div>
          </div>

          <div className="flex-shrink-0 border-t border-white/[0.06] px-3 py-1.5 flex items-center gap-3">
            <span className="text-[9px] font-mono text-brand font-semibold">
              F{String(currentFrame).padStart(3, '0')}
            </span>
            <div className="flex-1 h-1 bg-surface-0 rounded-full relative overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-brand/40 rounded-full transition-all"
                style={{ width: `${frameToPercent(currentFrame)}%` }}
              ></div>
            </div>
            <span className="text-[9px] font-mono text-text-disabled">F{TOTAL_FRAMES}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudioTimeline;
