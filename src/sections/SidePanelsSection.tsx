import React from 'react';
import { Search, LayoutGrid as Layout, Database, Layers, Settings } from 'lucide-react';
import SectionPanel from '../components/SectionPanel';
import SidebarItem from '../components/SidebarItem';

const SidePanelsSection = () => (
  <>
    <SectionPanel title="Main Sidebar Component" tight>
      <div className="bg-surface-1 w-full h-[260px] flex flex-col">
        <div className="p-3 border-b border-border-subtle">
          <div className="w-full bg-surface-2 border border-border-default rounded-lg text-text-muted text-xs px-3 py-2 flex items-center gap-2">
            <Search size={12} className="text-text-muted" /> Search workspace...
          </div>
        </div>
        <nav className="flex-1 p-2 overflow-hidden flex flex-col gap-0.5">
          <SidebarItem icon={<Layout size={15} />} label="Dashboard" />
          <SidebarItem icon={<Database size={15} />} label="Asset Library" active />
          <SidebarItem icon={<Layers size={15} />} label="Material Editor" />
          <SidebarItem icon={<Settings size={15} />} label="Project Settings" />
        </nav>
      </div>
    </SectionPanel>

    <SectionPanel title="Inspector Panel Component" tight>
      <div className="bg-surface-1 w-full h-[260px] flex flex-col">
        <div className="px-4 py-3 border-b border-border-subtle flex justify-between items-center">
          <span className="text-xs font-semibold text-text-secondary">Properties</span>
          <span className="w-2 h-2 rounded-full bg-success"></span>
        </div>

        <div className="p-4 space-y-4 flex-1 overflow-y-auto">
          <div className="space-y-2">
            <span className="text-[10px] text-text-muted font-medium uppercase tracking-wider">Transform</span>
            <div className="grid grid-cols-[20px_1fr] gap-2 items-center">
              <span className="text-danger font-mono text-xs text-right font-semibold">X</span>
              <input type="text" defaultValue="0.000" className="bg-surface-2 border border-border-default text-text-primary font-mono text-xs p-1.5 px-2 w-full rounded-md outline-none focus:border-brand-light" />
              <span className="text-success font-mono text-xs text-right font-semibold">Y</span>
              <input type="text" defaultValue="145.200" className="bg-surface-2 border border-border-default text-text-primary font-mono text-xs p-1.5 px-2 w-full rounded-md outline-none focus:border-brand-light" />
              <span className="text-info font-mono text-xs text-right font-semibold">Z</span>
              <input type="text" defaultValue="-20.500" className="bg-surface-2 border border-border-default text-text-primary font-mono text-xs p-1.5 px-2 w-full rounded-md outline-none focus:border-brand-light" />
            </div>
          </div>

          <div className="h-px w-full bg-border-subtle"></div>

          <div className="space-y-2">
            <span className="text-[10px] text-text-muted font-medium uppercase tracking-wider">Surface</span>
            <div className="flex gap-2 items-center">
              <div className="w-6 h-6 rounded-md border border-border-default" style={{backgroundColor: '#EF4444'}}></div>
              <span className="font-mono text-xs text-text-secondary">#EF4444</span>
            </div>
          </div>
        </div>
      </div>
    </SectionPanel>
  </>
);

export default SidePanelsSection;
