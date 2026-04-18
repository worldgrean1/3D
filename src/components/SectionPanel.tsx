import React from 'react';

interface SectionPanelProps {
  title: string;
  children: React.ReactNode;
  tight?: boolean;
}

const SectionPanel = ({ title, children, tight = false }: SectionPanelProps) => (
  <div className="bg-surface-1 border border-border-default rounded-xl flex flex-col overflow-hidden panel-shadow">
    <div className="border-b border-border-subtle px-5 py-3 flex items-center justify-between bg-surface-2/50">
      <h3 className="text-xs font-semibold text-text-muted tracking-wide uppercase">{title}</h3>
      <div className="flex gap-1.5">
        <div className="w-2 h-2 rounded-full bg-border-strong"></div>
        <div className="w-2 h-2 rounded-full bg-border-default"></div>
      </div>
    </div>
    <div className={`${tight ? 'p-0' : 'p-5'} flex-1`}>
      {children}
    </div>
  </div>
);

export default SectionPanel;
