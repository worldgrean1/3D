import React, { useState } from 'react';
import { Layers, Sun, Globe, Cloud, Image as ImageIcon, Eye, Trash2 } from 'lucide-react';
import MaterialConfigurePanel from './MaterialConfigurePanel';

interface SceneMaterial {
  id: string;
  name: string;
  meshId: string;
  active?: boolean;
  bg: string;
}

const materials: SceneMaterial[] = [
  {
    id: 'HEAD',
    name: 'Head',
    meshId: 'FUEL_HEAD',
    active: true,
    bg: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.8) 60%), #181818',
  },
  {
    id: 'COVER',
    name: 'Cover',
    meshId: 'FUEL_HEAD_COVER',
    bg: 'radial-gradient(circle at 30% 30%, #4ade80 0%, #064e3b 60%), #064e3b',
  },
  {
    id: 'HARNESS',
    name: 'Harness',
    meshId: 'HARNESS',
    bg: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, rgba(15,23,42,0.9) 60%), #0f172a',
  },
  {
    id: 'PROBE',
    name: 'Probe',
    meshId: 'PROBE',
    bg: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #6b7280 50%, #111827 100%)',
  },
  {
    id: 'TANK',
    name: 'Tank',
    meshId: 'FUEL_TANK',
    bg: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #6b7280 50%, #111827 100%)',
  },
  {
    id: 'BELT',
    name: 'Belt',
    meshId: 'BELT',
    bg: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #6b7280 50%, #111827 100%)',
  },
];

const tabs = ['Sensor Core', 'Mounting', 'Truck Body', 'Wheels'];

const SceneMaterialInspector = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [activeMaterial, setActiveMaterial] = useState(0);
  const [configureMode, setConfigureMode] = useState(false);

  const mat = materials[activeMaterial];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
        <span className="text-[11px] font-bold text-text-primary tracking-widest uppercase">MATERIAL INSPECTOR EDITOR</span>
        <div className="bg-surface-3 border border-white/[0.08] px-2 py-1 rounded-md">
          <span className="text-[9px] font-mono text-text-muted">ID: S1</span>
        </div>
      </div>

      {configureMode ? (
        <MaterialConfigurePanel
          materialName={mat.id}
          onBackToLibrary={() => setConfigureMode(false)}
        />
      ) : (
        <div className="flex-1 overflow-y-auto">
          <div className="px-4 pt-4 pb-3">
            <div className="bg-surface-2 border border-border-subtle rounded-lg p-1.5 flex items-center gap-4 mb-5">
              <button className="bg-brand hover:bg-brand-dark text-white px-4 py-1.5 rounded-md flex items-center gap-2 font-medium text-xs transition-colors">
                <Layers size={13} /> MATERIALS
              </button>
              <div className="flex items-center gap-3 text-text-muted">
                <Sun size={14} className="hover:text-text-secondary cursor-pointer transition-colors" />
                <Globe size={14} className="hover:text-text-secondary cursor-pointer transition-colors" />
                <Cloud size={14} className="hover:text-text-secondary cursor-pointer transition-colors" />
                <ImageIcon size={14} className="hover:text-text-secondary cursor-pointer transition-colors" />
                <Eye size={14} className="hover:text-text-secondary cursor-pointer transition-colors" />
                <Trash2 size={14} className="hover:text-danger cursor-pointer transition-colors" />
              </div>
            </div>

            <div className="flex gap-4 border-b border-border-subtle mb-5">
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`text-xs font-medium pb-2.5 border-b-2 cursor-pointer transition-colors ${
                    i === activeTab
                      ? 'border-brand text-text-primary'
                      : 'border-transparent text-text-muted hover:text-text-secondary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              {materials.map((m, i) => (
                <div
                  key={m.id}
                  className={`bg-surface-2 border rounded-lg p-2 flex flex-col items-center cursor-pointer transition-all ${
                    i === activeMaterial ? 'border-brand' : 'border-border-subtle hover:border-border-default'
                  }`}
                  onClick={() => setActiveMaterial(i)}
                >
                  <div
                    className="w-full aspect-square rounded-md mb-2"
                    style={{ background: m.bg }}
                  ></div>
                  <h4 className={`text-xs font-medium ${i === activeMaterial ? 'text-text-primary' : 'text-text-secondary'}`}>
                    {m.name}
                  </h4>
                  <p className="text-[9px] text-text-muted font-mono mt-0.5">{m.meshId}</p>
                </div>
              ))}
            </div>

            <div className="bg-surface-2 border border-border-subtle rounded-lg p-3 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-lg border border-border-default"
                  style={{ background: mat.bg }}
                ></div>
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">{mat.name}</h4>
                  <p className="text-[9px] text-text-muted font-mono mt-0.5">ID: {mat.meshId}</p>
                </div>
              </div>
              <button
                className="bg-brand hover:bg-brand-dark text-white px-4 py-1.5 rounded-md font-medium text-xs transition-colors uppercase tracking-wider"
                onClick={() => setConfigureMode(true)}
              >
                Configure
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SceneMaterialInspector;
