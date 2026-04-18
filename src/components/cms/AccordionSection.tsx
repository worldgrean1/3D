import React, { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

interface AccordionSectionProps {
  title: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
  defaultOpen?: boolean;
  rightBadge?: string;
}

const AccordionSection = ({ title, icon, children, defaultOpen = false, rightBadge }: AccordionSectionProps) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-white/[0.06]">
      <button
        className="w-full flex items-center gap-2 px-4 py-3 text-left hover:bg-white/[0.03] transition-colors"
        onClick={() => setOpen(!open)}
      >
        {icon && <span className="text-text-muted">{icon}</span>}
        <span className="text-xs font-semibold text-text-secondary tracking-wide flex-1">{title}</span>
        {rightBadge && (
          <span className="text-[10px] text-text-muted font-mono mr-2">{rightBadge}</span>
        )}
        {open ? (
          <ChevronDown size={12} className="text-text-muted flex-shrink-0" />
        ) : (
          <ChevronRight size={12} className="text-text-muted flex-shrink-0" />
        )}
      </button>
      {open && children && (
        <div className="px-3 pb-3 pt-1">
          {children}
        </div>
      )}
    </div>
  );
};

export default AccordionSection;
