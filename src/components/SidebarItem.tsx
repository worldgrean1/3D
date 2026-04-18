import React from 'react';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ icon, label, active = false }: SidebarItemProps) => (
  <div className={`
    flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer transition-all text-sm
    ${active
      ? 'bg-brand/10 text-brand font-medium'
      : 'text-text-secondary hover:text-text-primary hover:bg-surface-3'}
  `}>
    <div className={`flex-shrink-0 ${active ? 'text-brand' : 'text-text-muted'}`}>{icon}</div>
    <span>{label}</span>
  </div>
);

export default SidebarItem;
