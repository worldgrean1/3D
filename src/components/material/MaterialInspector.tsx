import React from 'react';
import { Layers, Sun, Globe, Cloud, Image as ImageIcon, Eye, Trash2 } from 'lucide-react';

const materials = [
  {
    id: 'FUEL_HEAD',
    name: 'Head',
    active: true,
    bg: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0.8) 60%), #181818',
  },
  {
    id: 'FUEL_HEAD_COVER',
    name: 'Cover',
    active: false,
    bg: 'radial-gradient(circle at 30% 30%, #4ade80 0%, #064e3b 60%), #064e3b',
  },
  {
    id: 'HARNESS',
    name: 'Harness',
    active: false,
    bg: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, rgba(15,23,42,0.9) 60%), #0f172a',
  },
  {
    id: 'PROBE',
    name: 'Probe',
    active: false,
    bg: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #6b7280 50%, #111827 100%)',
  },
  {
    id: 'FUEL_TANK',
    name: 'Tank',
    active: false,
    bg: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #6b7280 50%, #111827 100%)',
  },
  {
    id: 'BELT',
    name: 'Belt',
    active: false,
    bg: 'radial-gradient(circle at 30% 30%, #ffffff 0%, #6b7280 50%, #111827 100%)',
  },
];

const MaterialInspector = () => (
  <div className="bg-surface-1 border border-border-default text-text-primary p-6 rounded-xl w-full max-w-[500px] font-ui panel-shadow-lg">
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-sm font-semibold text-text-primary">Material Inspector</h2>
      <div className="border border-border-default bg-surface-2 px-2.5 py-1 rounded-md text-[10px] text-text-muted font-mono">
        ID: S1
      </div>
    </div>

    <div className="bg-surface-2 border border-border-subtle rounded-lg p-1.5 flex items-center gap-4 mb-6">
      <button className="bg-brand hover:bg-brand-dark text-white px-4 py-1.5 rounded-md flex items-center gap-2 font-medium text-xs transition-colors">
        <Layers size={13} /> Materials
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

    <div className="flex gap-5 border-b border-border-subtle mb-6">
      {['Sensor Core', 'Mounting', 'Truck Body', 'Wheels'].map((tab, i) => (
        <div
          key={tab}
          className={`text-xs font-medium pb-2.5 border-b-2 cursor-pointer transition-colors ${
            i === 0
              ? 'border-brand text-text-primary'
              : 'border-transparent text-text-muted hover:text-text-secondary'
          }`}
        >
          {tab}
        </div>
      ))}
    </div>

    <div className="grid grid-cols-3 gap-3 mb-6">
      {materials.map((mat, i) => (
        <div
          key={i}
          className={`bg-surface-2 border rounded-lg p-2 flex flex-col items-center cursor-pointer transition-all ${
            mat.active ? 'border-brand' : 'border-border-subtle hover:border-border-default'
          }`}
        >
          <div
            className="w-full aspect-square rounded-md mb-2.5"
            style={{ background: mat.bg }}
          ></div>
          <div className="text-center">
            <h4 className={`text-xs font-medium ${mat.active ? 'text-text-primary' : 'text-text-secondary'}`}>{mat.name}</h4>
            <p className="text-[9px] text-text-muted font-mono mt-0.5">{mat.id}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="bg-surface-2 border border-border-subtle rounded-lg p-3.5 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-lg border border-border-default"
          style={{ background: materials[0].bg }}
        ></div>
        <div>
          <h4 className="text-sm font-semibold text-text-primary">Head</h4>
          <p className="text-[9px] text-text-muted font-mono mt-0.5">FUEL_HEAD</p>
        </div>
      </div>
      <button className="bg-brand hover:bg-brand-dark text-white px-4 py-1.5 rounded-md font-medium text-xs transition-colors">
        Configure
      </button>
    </div>
  </div>
);

export default MaterialInspector;
