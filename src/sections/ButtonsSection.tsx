import React from 'react';
import { Plus, FolderOpen, Settings, Search } from 'lucide-react';
import SectionPanel from '../components/SectionPanel';

const ButtonsSection = () => (
  <SectionPanel title="Interactive Buttons">
    <div className="space-y-5">
      <div className="flex flex-col gap-2">
        <span className="text-xs text-text-muted font-medium">Primary</span>
        <button className="bg-brand hover:bg-brand-dark text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-sm">
          <Plus size={16} /> Create Asset
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-text-muted font-medium">Secondary</span>
        <button className="bg-surface-2 border border-border-default hover:bg-surface-3 hover:border-border-strong text-text-primary px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <FolderOpen size={16} /> Manage Assets
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-text-muted font-medium">Ghost</span>
        <button className="bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
          <Settings size={16} /> Configuration
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xs text-text-muted font-medium">Disabled</span>
        <button
          disabled
          className="bg-surface-2 text-text-muted cursor-not-allowed px-4 py-2.5 rounded-lg text-sm font-medium border border-border-subtle flex items-center justify-center gap-2 opacity-60"
        >
          <Search size={16} /> Search Unavailable
        </button>
      </div>
    </div>
  </SectionPanel>
);

export default ButtonsSection;
