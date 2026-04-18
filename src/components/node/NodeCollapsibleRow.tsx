import React from 'react';
import { ChevronRight } from 'lucide-react';

interface NodeCollapsibleRowProps {
  icon: React.ReactNode;
  label: string;
  color?: string;
}

const NodeCollapsibleRow = ({ icon, label, color = 'text-text-muted' }: NodeCollapsibleRowProps) => (
  <div className="flex items-center justify-between px-4 py-2.5 cursor-pointer hover:bg-white/[0.02] transition-colors border-b border-white/[0.06] group">
    <div className="flex items-center gap-2">
      <span className={color}>{icon}</span>
      <span className="text-[10px] font-bold text-text-secondary tracking-wider uppercase group-hover:text-text-primary transition-colors">{label}</span>
    </div>
    <ChevronRight size={11} className="text-text-disabled group-hover:text-text-muted transition-colors" />
  </div>
);

export default NodeCollapsibleRow;
