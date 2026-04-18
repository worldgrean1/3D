import { NavLink } from 'react-router-dom';
import {
  LayoutGrid,
  PenLine,
  Monitor,
  Camera,
  Box,
  Headphones,
  Cpu,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
} from 'lucide-react';

interface SidebarNavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  group: string;
}

const navItems: SidebarNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/', icon: <LayoutGrid size={16} />, group: 'main' },
  { id: 'content-editor', label: 'Content Editor', path: '/content-editor', icon: <PenLine size={16} />, group: 'content' },
  { id: 'content-studio', label: 'Content Studio', path: '/content-studio', icon: <Monitor size={16} />, group: 'content' },
  { id: 'camera-engine', label: 'Camera Engine', path: '/camera-engine', icon: <Camera size={16} />, group: 'production' },
  { id: 'scene-master', label: 'Scene Master', path: '/scene-master', icon: <Box size={16} />, group: 'production' },
  { id: 'audio-engine', label: 'Audio Engine', path: '/audio-engine', icon: <Headphones size={16} />, group: 'production' },
  { id: '3d-studio', label: '3D Studio', path: '/3d-studio', icon: <Cpu size={16} />, group: 'production' },
];

const groups = [
  { id: 'main', label: null },
  { id: 'content', label: 'CONTENT' },
  { id: 'production', label: 'PRODUCTION' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar = ({ collapsed, onToggle }: SidebarProps) => {
  return (
    <div
      className={`flex flex-col bg-surface-1 border-r border-white/[0.06] flex-shrink-0 transition-all duration-300 h-full relative ${
        collapsed ? 'w-14' : 'w-[220px]'
      }`}
    >
      <div className={`flex items-center gap-3 px-3 py-4 border-b border-white/[0.06] ${collapsed ? 'justify-center' : ''}`}>
        <div className="w-8 h-8 bg-brand rounded-md flex items-center justify-center flex-shrink-0">
          <Zap size={15} className="text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <div className="text-sm font-bold text-text-primary tracking-tight leading-none">TRANSLINK</div>
            <div className="text-[10px] font-semibold text-brand tracking-[0.15em] uppercase mt-0.5">STUDIO</div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-3 px-2">
        {groups.map((group) => {
          const groupItems = navItems.filter((item) => item.group === group.id);
          return (
            <div key={group.id} className="mb-4">
              {group.label && !collapsed && (
                <div className="px-2 mb-1.5">
                  <span className="text-[9px] font-bold text-text-disabled tracking-[0.2em] uppercase">{group.label}</span>
                </div>
              )}
              {group.label && collapsed && (
                <div className="h-px bg-white/[0.06] mx-2 mb-3" />
              )}
              <div className="space-y-0.5">
                {groupItems.map((item) => (
                  <NavLink
                    key={item.id}
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-all duration-150 relative group ${
                        isActive
                          ? 'bg-brand/10 text-brand'
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface-3'
                      } ${collapsed ? 'justify-center' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-brand rounded-r-full" />
                        )}
                        <span className={`flex-shrink-0 transition-colors ${isActive ? 'text-brand' : 'text-text-muted group-hover:text-text-secondary'}`}>
                          {item.icon}
                        </span>
                        {!collapsed && (
                          <span className={`text-[13px] font-medium truncate ${isActive ? 'text-brand' : ''}`}>
                            {item.label}
                          </span>
                        )}
                        {collapsed && (
                          <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-surface-3 border border-white/[0.12] rounded-md text-[11px] font-medium text-text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-elevation-md">
                            {item.label}
                          </div>
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="border-t border-white/[0.06] px-2 py-3 space-y-0.5">
        <button
          className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface-3 transition-all ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <Settings size={15} className="text-text-muted flex-shrink-0" />
          {!collapsed && <span className="text-[13px] font-medium">Settings</span>}
        </button>

        {!collapsed && (
          <div className="flex items-center gap-2 px-2.5 py-2">
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse flex-shrink-0" />
            <span className="text-[10px] text-text-muted font-mono">v4.1.0 · All systems</span>
          </div>
        )}
      </div>

      <button
        onClick={onToggle}
        className="absolute -right-3 top-[72px] w-6 h-6 rounded-full bg-surface-2 border border-white/[0.12] flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-surface-3 transition-all z-10 shadow-elevation-low"
      >
        {collapsed ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
      </button>
    </div>
  );
};

export default Sidebar;
