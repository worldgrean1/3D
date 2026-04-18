import React from 'react';
import { Music } from 'lucide-react';

const AudioSystemSection = () => (
  <div className="mt-12 pt-12 border-t border-border-subtle">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-7 h-7 bg-surface-2 border border-border-default rounded-lg flex items-center justify-center">
        <Music size={14} className="text-text-secondary" />
      </div>
      <div>
        <h2 className="text-lg font-semibold text-text-primary">Audio System</h2>
        <p className="text-xs text-text-muted">Waveform viewer and mixer layout</p>
      </div>
    </div>

    <div className="w-full h-[75dvh] min-h-[480px] max-h-[700px] border border-border-default bg-surface-1 flex text-text-secondary font-mono relative rounded-xl overflow-hidden panel-shadow-lg">
      <div style={{ width: '4%' }} className="border-r border-border-subtle flex items-center justify-center bg-surface-2/60 hover:bg-surface-2 transition-colors relative group cursor-pointer">
        <span className="rotate-[-90deg] whitespace-nowrap text-xs font-semibold text-text-muted group-hover:text-text-secondary transition-colors">4%</span>
      </div>

      <div style={{ width: '96%' }} className="flex flex-col h-full bg-surface-1">
        <div style={{ height: '4%', minHeight: '32px' }} className="border-b border-border-subtle flex items-center justify-center bg-surface-2/60 hover:bg-surface-2 transition-colors text-xs font-semibold text-text-muted cursor-pointer">
          4%
        </div>

        <div style={{ height: '60%' }} className="flex overflow-hidden relative">
          <div style={{ width: '16.48%' }} className="border-r border-border-subtle flex items-center justify-center bg-surface-0/20 hover:bg-surface-0/40 transition-colors group cursor-pointer">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xl font-semibold text-text-muted group-hover:text-text-secondary transition-colors">15%</span>
              <span className="text-[9px] uppercase tracking-wider text-text-muted font-medium">Library</span>
            </div>
          </div>

          <div style={{ width: '45.05%' }} className="border-r border-border-subtle flex items-center justify-center bg-surface-1 hover:bg-surface-2/30 transition-colors group cursor-pointer">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-3xl font-bold text-text-primary group-hover:text-white transition-colors">41%</span>
              <span className="text-xs text-brand font-medium">Waveform Viewer</span>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center bg-surface-0/20 hover:bg-surface-0/40 transition-colors group cursor-pointer">
            <div className="flex flex-col items-center gap-1.5">
              <span className="text-xl font-semibold text-text-muted group-hover:text-text-secondary transition-colors">35%</span>
              <span className="text-[9px] uppercase tracking-wider text-text-muted font-medium">Mixer Control</span>
            </div>
          </div>
        </div>

        <div className="flex-1 border-y border-border-subtle bg-surface-0 relative overflow-hidden group cursor-pointer">
          <div className="flex flex-col items-center justify-center h-full gap-3">
            <div className="w-full px-12 opacity-20 group-hover:opacity-40 transition-opacity">
              <div className="h-8 w-full flex items-end gap-1">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className={`flex-1 bg-brand/50 rounded-sm ${i % 5 === 0 ? 'h-full' : 'h-1/2'}`}></div>
                ))}
              </div>
            </div>
            <span className="text-2xl font-bold tracking-[0.2em] text-text-secondary group-hover:text-text-primary transition-colors">
              TIMELINE
            </span>
            <div className="flex items-center gap-4">
              <div className="h-px w-20 bg-border-strong"></div>
              <span className="font-mono text-xs text-text-muted">SEQUENCE_MASTER</span>
              <div className="h-px w-20 bg-border-strong"></div>
            </div>
          </div>
        </div>

        <div style={{ height: '2%', minHeight: '20px' }} className="border-t border-border-subtle flex items-center justify-center bg-surface-2/60 hover:bg-surface-2 transition-colors text-[10px] font-semibold text-text-muted cursor-pointer">
          2%
        </div>
      </div>
    </div>
  </div>
);

export default AudioSystemSection;
