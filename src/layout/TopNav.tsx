import { useMatches, NavLink } from 'react-router-dom';
import { Bell, Search, ChevronRight, Radio, Zap, LayoutGrid, PenLine, Monitor, Camera, Box, Headphones, Cpu } from 'lucide-react';
import { RouteHandle } from '../types/navigation';

const navLinks = [
  { path: '/', label: 'Dashboard', icon: <LayoutGrid size={13} />, end: true },
  { path: '/content-editor', label: 'Content Editor', icon: <PenLine size={13} />, end: false },
  { path: '/content-studio', label: 'Content Studio', icon: <Monitor size={13} />, end: false },
  { path: '/camera-engine', label: 'Camera Engine', icon: <Camera size={13} />, end: false },
  { path: '/scene-master', label: 'Scene Master', icon: <Box size={13} />, end: false },
  { path: '/audio-engine', label: 'Audio Engine', icon: <Headphones size={13} />, end: false },
  { path: '/3d-studio', label: '3D Studio', icon: <Cpu size={13} />, end: false },
];

const TopNav = () => {
  const matches = useMatches();
  const currentMatch = matches[matches.length - 1];
  const handle = currentMatch?.handle as RouteHandle | undefined;

  return (
    <div className="flex-shrink-0 bg-surface-1 border-b border-white/[0.06] z-10">
      <div className="h-12 flex items-center px-4 gap-4 border-b border-white/[0.04]">
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-7 h-7 bg-brand rounded-md flex items-center justify-center">
            <Zap size={13} className="text-white" />
          </div>
          <div className="leading-none">
            <div className="text-[12px] font-bold text-text-primary tracking-tight">TRANSLINK</div>
            <div className="text-[8px] font-bold text-brand tracking-[0.2em] uppercase">STUDIO</div>
          </div>
        </div>

        <div className="w-px h-5 bg-white/[0.08] mx-1" />

        <div className="flex items-center gap-1 text-[11px] font-medium text-text-muted">
          <span className="text-text-disabled tracking-widest uppercase font-semibold text-[10px]">TRANSLINK</span>
          {handle?.module && (
            <>
              <ChevronRight size={10} className="text-text-disabled" />
              <span className="tracking-widest uppercase text-[10px]">{handle.module}</span>
            </>
          )}
          {handle?.subModule && (
            <>
              <ChevronRight size={10} className="text-text-disabled" />
              <span className="tracking-widest uppercase text-[10px]">{handle.subModule}</span>
            </>
          )}
          {handle?.crumb && (
            <>
              <ChevronRight size={10} className="text-text-disabled" />
              <span className="text-text-secondary font-semibold text-[10px]">{handle.crumb}</span>
            </>
          )}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <button className="w-7 h-7 rounded-lg border border-white/[0.08] bg-surface-2 flex items-center justify-center text-text-muted hover:text-text-secondary hover:border-white/20 transition-all">
            <Search size={13} />
          </button>
          <button className="w-7 h-7 rounded-lg border border-white/[0.08] bg-surface-2 flex items-center justify-center text-text-muted hover:text-text-secondary hover:border-white/20 transition-all relative">
            <Bell size={13} />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-brand border border-surface-1"></span>
          </button>
          <div className="w-px h-5 bg-white/[0.08] mx-0.5" />
          <div className="flex items-center gap-1.5 bg-success/10 border border-success/20 rounded-md px-2.5 py-1">
            <Radio size={10} className="text-success" />
            <span className="text-[10px] font-semibold text-success tracking-wider">LIVE</span>
          </div>
          <div className="w-px h-5 bg-white/[0.08] mx-0.5" />
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-7 h-7 rounded-lg bg-brand/20 border border-brand/30 flex items-center justify-center flex-shrink-0 group-hover:bg-brand/30 transition-colors">
              <span className="text-[10px] font-bold text-brand">TS</span>
            </div>
            <div className="hidden xl:block">
              <div className="text-[11px] font-semibold text-text-primary leading-none">Operator</div>
              <div className="text-[9px] text-text-muted mt-0.5">Studio Admin</div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-9 flex items-center px-4 gap-1 overflow-x-auto scrollbar-none">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-semibold whitespace-nowrap transition-all flex-shrink-0 ${
                isActive
                  ? 'bg-brand/15 text-brand border border-brand/25'
                  : 'text-text-muted hover:text-text-secondary hover:bg-surface-3'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={isActive ? 'text-brand' : 'text-text-disabled'}>{link.icon}</span>
                {link.label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default TopNav;
