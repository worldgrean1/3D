import React from 'react';
import { ChevronDown, Eye, Lock } from 'lucide-react';

interface InspectorHeaderProps {
  title: string;
  active: boolean;
}

const InspectorHeader = ({ title, active }: InspectorHeaderProps) => (
  <div className="flex items-center justify-between py-2.5 px-4 border-b border-border-subtle bg-surface-2 hover:bg-surface-3 transition-colors cursor-pointer group">
    {active && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-brand rounded-r-sm"></div>}
    <div className="flex items-center gap-2">
      <ChevronDown size={13} className="text-text-muted group-hover:text-text-secondary transition-colors" />
      <span className="text-xs font-semibold text-text-secondary group-hover:text-text-primary tracking-wide">
        {title}
      </span>
    </div>
    <div className="flex items-center gap-2 text-text-muted">
      <Eye size={13} className="hover:text-text-secondary transition-colors cursor-pointer" />
      <Lock size={13} className="hover:text-text-secondary transition-colors cursor-pointer" />
    </div>
  </div>
);

export default InspectorHeader;
