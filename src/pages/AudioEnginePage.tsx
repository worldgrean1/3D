import { useState } from 'react';
import TopBar from '../components/cms/TopBar';
import ScrollBar from '../components/cms/ScrollBar';
import AudioSystemPanel from '../components/audio/AudioSystemPanel';
import SpatialAudioInspector from '../components/audio/SpatialAudioInspector';
import MixerTimeline from '../components/audio/MixerTimeline';

const AudioEnginePage = () => {
  const [selectedFeature, setSelectedFeature] = useState('ambient');

  return (
    <div className="flex flex-col overflow-hidden" style={{ height: 'calc(100vh - 84px)' }}>
      <TopBar module="CMS STUDIO" subModule="SPATIAL" activeSection="AUDIO ENGINE" applyLabel="Apply Audio" />

      <div className="flex flex-1 overflow-hidden min-h-0">
        <AudioSystemPanel selectedFeature={selectedFeature} onSelectFeature={setSelectedFeature} />

        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <div className="flex-1 overflow-hidden relative bg-surface-0">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-[10px] font-semibold text-text-disabled tracking-widest uppercase mb-2">
                  AUDIO PREVIEW
                </div>
                <div className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 px-3 py-1 rounded-full mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse"></div>
                  <span className="text-[10px] font-mono text-danger font-semibold tracking-wider">0%</span>
                </div>
                <div className="flex justify-center gap-0.5 mt-2 opacity-30">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1.5 bg-brand/60 rounded-t-sm"
                      style={{ height: `${Math.sin(i * 0.5) * 20 + 24}px` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <MixerTimeline />
        </div>

        <div className="w-[280px] xl:w-[340px] bg-surface-1 flex flex-col overflow-hidden border-l border-white/[0.06] flex-shrink-0">
          <SpatialAudioInspector />
        </div>
      </div>

      <ScrollBar value={0} />
    </div>
  );
};

export default AudioEnginePage;
