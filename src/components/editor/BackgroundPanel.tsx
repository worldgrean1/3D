import React from 'react';
import { Image, Square } from 'lucide-react';

const BackgroundPanel = () => (
  <div className="space-y-3">
    <div className="flex items-center gap-3">
      <span className="text-[10px] text-text-muted font-semibold uppercase tracking-wider flex-shrink-0">Image &amp; Gradient:</span>
      <div className="flex items-center gap-1 ml-auto">
        {[Image, Square, Square, Square].map((Icon, i) => (
          <button
            key={i}
            className={`w-8 h-7 flex items-center justify-center rounded border transition-colors ${i === 0 ? 'border-brand/40 bg-brand/10 text-brand' : 'border-white/[0.08] hover:border-white/20 text-text-secondary'}`}
          >
            <Icon size={12} />
          </button>
        ))}
      </div>
    </div>

    <button className="w-full bg-surface-3 border border-white/[0.08] rounded-md py-2 text-[11px] text-text-secondary hover:border-white/20 transition-colors">
      None
    </button>

    <div className="flex items-center gap-2">
      {['fill', 'drop'].map((type, i) => (
        <button key={i} className="w-8 h-8 flex items-center justify-center rounded border border-white/[0.08] hover:border-white/20 text-text-secondary transition-colors">
          {i === 0 ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2 L12 9 H2 Z" fill="currentColor" opacity={0.6} />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="9" r="4" fill="currentColor" opacity={0.5} />
              <path d="M7 1 L7 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      ))}
      <div className="flex-1 flex items-center bg-surface-3 border border-white/[0.08] rounded-md px-2 py-1.5 gap-1">
        <span className="text-[11px] text-text-secondary flex-1">Transparent</span>
      </div>
    </div>
  </div>
);

export default BackgroundPanel;
