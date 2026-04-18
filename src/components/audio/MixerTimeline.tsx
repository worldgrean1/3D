import React, { useState } from 'react';
import { Play, Square, Volume2 } from 'lucide-react';

interface AudioClip {
  id: string;
  startPct: number;
  widthPct: number;
  color: string;
  label: string;
}

interface AudioTrack {
  id: string;
  name: string;
  filename: string;
  clips: AudioClip[];
}

const tracks: AudioTrack[] = [
  {
    id: 'scroll-1',
    name: 'SCROLL TRANSIT...',
    filename: 'swoosh_01.mp3',
    clips: [
      { id: 'c1', startPct: 0, widthPct: 2, color: '#00B2A9', label: 'SYNC' },
      { id: 'c2', startPct: 28, widthPct: 5, color: '#BF1F2F', label: 'SWOO...' },
    ],
  },
  {
    id: 'scroll-2',
    name: 'SCROLL TRANSIT...',
    filename: 'swoosh_02.mp3',
    clips: [
      { id: 'c3', startPct: 50, widthPct: 3, color: '#4da3ff', label: '' },
    ],
  },
  {
    id: 'scroll-3',
    name: 'SCROLL TRANSIT...',
    filename: 'swoosh_03.mp3',
    clips: [],
  },
  {
    id: 'ambient',
    name: 'MASTER AMB',
    filename: 'ambient_loop.mp3',
    clips: [
      { id: 'c4', startPct: 0, widthPct: 100, color: '#4da3ff', label: 'AMBIENT_LOOP.MP3' },
    ],
  },
];

const pctMarkers = ['0%', '10%', '20%', '30%', '40%', '50%', '60%', '70%', '80%', '90%', '100%'];

const MixerTimeline = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="border-t border-white/[0.06] flex flex-col bg-surface-0 flex-shrink-0" style={{ height: '240px' }}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            className="w-7 h-7 flex items-center justify-center border border-white/[0.08] rounded-md text-text-secondary hover:text-text-primary hover:border-white/20 transition-colors"
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Square size={11} /> : <Play size={11} />}
          </button>
          <button className="w-7 h-7 flex items-center justify-center border border-white/[0.08] rounded-md text-text-secondary hover:text-text-primary hover:border-white/20 transition-colors">
            <Square size={11} />
          </button>
          <span className="text-[10px] font-semibold text-text-muted tracking-wider uppercase ml-1">
            STUDIO RUNTIME READY
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-text-muted">MONITOR:</span>
          <span className="text-[9px] font-mono text-info font-semibold">150%</span>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-40 flex-shrink-0 border-r border-white/[0.06]">
          <div className="h-6 border-b border-white/[0.06] flex items-center px-3">
            <span className="text-[9px] font-bold text-text-muted uppercase tracking-wider">MIXER HUD</span>
          </div>
          {tracks.map((track) => (
            <div key={track.id} className="flex items-center gap-2 px-3 py-2 border-b border-white/[0.04] h-12">
              <button className="w-5 h-5 flex items-center justify-center border border-white/[0.08] rounded-sm text-text-muted hover:text-text-secondary transition-colors flex-shrink-0">
                <Play size={8} />
              </button>
              <div className="w-2 h-2 rounded-full bg-info flex-shrink-0"></div>
              <div className="min-w-0">
                <div className="text-[9px] font-bold text-text-secondary uppercase tracking-wider truncate">{track.name}</div>
                <div className="text-[8px] font-mono text-text-disabled truncate">{track.filename}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-hidden relative">
          <div className="min-w-full relative" style={{ minWidth: '600px' }}>
            <div className="h-6 border-b border-white/[0.06] flex items-center px-2 bg-surface-1/50">
              <div className="w-full flex">
                {pctMarkers.map((m, i) => (
                  <div key={m} className="flex-1 flex items-center">
                    <span className="text-[8px] font-mono text-text-disabled">{m}</span>
                  </div>
                ))}
              </div>
            </div>

            {tracks.map((track) => (
              <div
                key={track.id}
                className="relative border-b border-white/[0.04] h-12 bg-surface-0"
              >
                {track.clips.map((clip) => (
                  <div
                    key={clip.id}
                    className="absolute top-1 bottom-1 rounded-sm flex items-center px-1.5 cursor-pointer hover:brightness-110 transition-all overflow-hidden"
                    style={{
                      left: `${clip.startPct}%`,
                      width: `${Math.max(clip.widthPct, 2)}%`,
                      backgroundColor: clip.color + (clip.widthPct > 10 ? '30' : '80'),
                      borderLeft: `2px solid ${clip.color}`,
                    }}
                  >
                    {clip.label && (
                      <span className="text-[8px] font-bold text-white/80 truncate tracking-wider">
                        {clip.label}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MixerTimeline;
