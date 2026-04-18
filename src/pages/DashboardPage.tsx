import { NavLink } from 'react-router-dom';
import {
  PenLine,
  Monitor,
  Camera,
  Box,
  Headphones,
  Cpu,
  ArrowRight,
  Activity,
  Zap,
  Globe,
  Server,
  Radio,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface ModuleCard {
  id: string;
  label: string;
  path: string;
  description: string;
  icon: React.ReactNode;
  group: string;
  status: 'ready' | 'active' | 'processing';
  stat: string;
  statLabel: string;
  accentColor: string;
  bgAccent: string;
}

const modules: ModuleCard[] = [
  {
    id: 'content-editor',
    label: 'Content Editor',
    path: '/content-editor',
    description: 'Visual canvas editor with typography controls, color picker, background and shadow inspector panels.',
    icon: <PenLine size={20} />,
    group: 'Content',
    status: 'ready',
    stat: '14 layers',
    statLabel: 'Active composition',
    accentColor: '#4da3ff',
    bgAccent: 'bg-info/10 border-info/20',
  },
  {
    id: 'content-studio',
    label: 'Content Studio',
    path: '/content-studio',
    description: 'Navigation layer tree, live content preview, and accordion-based design token inspector.',
    icon: <Monitor size={20} />,
    group: 'Content',
    status: 'active',
    stat: '10 sections',
    statLabel: 'Runtime architecture',
    accentColor: '#00B2A9',
    bgAccent: 'bg-brand-teal/10 border-brand-teal/20',
  },
  {
    id: 'camera-engine',
    label: 'Camera Engine',
    path: '/camera-engine',
    description: 'Timeline-based keyframe editor for camera animation with live telemetry and cinematic controls.',
    icon: <Camera size={20} />,
    group: 'Production',
    status: 'ready',
    stat: '5 keyframes',
    statLabel: 'Desktop sequence',
    accentColor: '#ffb020',
    bgAccent: 'bg-warning/10 border-warning/20',
  },
  {
    id: 'scene-master',
    label: 'Scene Master',
    path: '/scene-master',
    description: 'Object mesh hierarchy browser with 3D viewport preview and PBR material configuration.',
    icon: <Box size={20} />,
    group: 'Production',
    status: 'ready',
    stat: '12 meshes',
    statLabel: 'Scene objects',
    accentColor: '#3ddc97',
    bgAccent: 'bg-success/10 border-success/20',
  },
  {
    id: 'audio-engine',
    label: 'Audio Engine',
    path: '/audio-engine',
    description: 'Spatial audio workstation with waypoint editor, animated mixer timeline, and per-source spatial inspector.',
    icon: <Headphones size={20} />,
    group: 'Production',
    status: 'processing',
    stat: '4 tracks',
    statLabel: 'Mixer channels',
    accentColor: '#BF1F2F',
    bgAccent: 'bg-brand/10 border-brand/20',
  },
  {
    id: '3d-studio',
    label: '3D Studio',
    path: '/3d-studio',
    description: 'Full 3D scene editing environment with hierarchy, animated viewport, timeline scrubber and PBR render settings.',
    icon: <Cpu size={20} />,
    group: 'Production',
    status: 'active',
    stat: 'PBR Ready',
    statLabel: 'Render pipeline',
    accentColor: '#D64555',
    bgAccent: 'bg-brand-soft/10 border-brand-soft/20',
  },
];

const statusConfig = {
  ready: { dot: 'bg-success', label: 'Ready', text: 'text-success' },
  active: { dot: 'bg-brand animate-pulse', label: 'Active', text: 'text-brand' },
  processing: { dot: 'bg-warning animate-pulse', label: 'Processing', text: 'text-warning' },
};

const telemetry = [
  { label: 'CPU Load', value: '48%', status: 'normal', icon: <Server size={13} /> },
  { label: 'GPU Temp', value: '72°C', status: 'warning', icon: <Activity size={13} /> },
  { label: 'VRAM Used', value: '12.4 GB', status: 'normal', icon: <Globe size={13} /> },
  { label: 'Active Scenes', value: '3', status: 'normal', icon: <Zap size={13} /> },
];

const recentActivity = [
  { icon: <CheckCircle2 size={12} />, text: 'Scene exported successfully', time: '2m ago', color: 'text-success' },
  { icon: <Activity size={12} />, text: 'Audio Engine synced to 3D runtime', time: '8m ago', color: 'text-info' },
  { icon: <AlertCircle size={12} />, text: 'Camera keyframe 3 adjusted', time: '15m ago', color: 'text-warning' },
  { icon: <CheckCircle2 size={12} />, text: 'PBR material baked: FUEL_HEAD', time: '1h ago', color: 'text-success' },
  { icon: <CheckCircle2 size={12} />, text: 'Content Studio deployed to LIVE', time: '2h ago', color: 'text-success' },
];

const DashboardPage = () => {
  return (
    <div className="p-6 lg:p-8 space-y-8 min-h-full">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono text-brand tracking-[0.2em] uppercase">// System Overview</span>
          </div>
          <h1 className="text-3xl font-bold text-text-primary tracking-tight">TRANSLINK STUDIO</h1>
          <p className="text-sm text-text-muted mt-1.5 max-w-lg">
            Professional content production environment. Select a module below to begin editing, or review system telemetry.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-success/10 border border-success/20 rounded-lg px-3 py-2">
            <Radio size={12} className="text-success" />
            <span className="text-[11px] font-semibold text-success tracking-wider">ALL SYSTEMS OPERATIONAL</span>
          </div>
          <div className="bg-surface-2 border border-white/[0.08] rounded-lg px-3 py-2">
            <span className="text-[11px] font-mono text-text-muted">v4.1.0</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {telemetry.map((item) => (
          <div key={item.label} className="bg-surface-1 border border-white/[0.06] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className={`${item.status === 'warning' ? 'text-warning' : 'text-text-muted'}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-semibold text-text-muted uppercase tracking-wider">{item.label}</span>
            </div>
            <div className={`text-xl font-bold font-mono ${item.status === 'warning' ? 'text-warning' : 'text-text-primary'}`}>
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[10px] font-mono text-text-muted tracking-[0.15em] uppercase">// Production Modules</span>
          <div className="flex-1 h-px bg-white/[0.04]"></div>
          <span className="text-[10px] text-text-disabled font-mono">6 modules</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const st = statusConfig[mod.status];
            return (
              <NavLink
                key={mod.id}
                to={mod.path}
                className="group bg-surface-1 border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.14] transition-all duration-200 panel-shadow hover:panel-shadow-lg flex flex-col"
              >
                <div className="p-5 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-11 h-11 rounded-xl border ${mod.bgAccent} flex items-center justify-center flex-shrink-0`}
                      style={{ color: mod.accentColor }}>
                      {mod.icon}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${st.dot}`}></div>
                      <span className={`text-[10px] font-semibold ${st.text}`}>{st.label}</span>
                    </div>
                  </div>

                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-[9px] font-mono text-text-disabled uppercase tracking-widest">{mod.group}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-text-primary mb-2 group-hover:text-white transition-colors">
                    {mod.label}
                  </h3>
                  <p className="text-[12px] text-text-muted leading-relaxed">{mod.description}</p>
                </div>

                <div className="border-t border-white/[0.06] px-5 py-3 flex items-center justify-between bg-surface-0/30">
                  <div>
                    <div className="text-[11px] font-mono font-semibold text-text-secondary">{mod.stat}</div>
                    <div className="text-[9px] text-text-disabled uppercase tracking-wider">{mod.statLabel}</div>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ color: mod.accentColor }}>
                    Open <ArrowRight size={12} />
                  </div>
                </div>
              </NavLink>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface-1 border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock size={13} className="text-text-muted" />
              <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">Recent Activity</span>
            </div>
            <span className="text-[10px] text-text-disabled font-mono">Live feed</span>
          </div>
          <div className="divide-y divide-white/[0.04]">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                <span className={item.color}>{item.icon}</span>
                <span className="text-[12px] text-text-secondary flex-1">{item.text}</span>
                <span className="text-[10px] font-mono text-text-disabled flex-shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-1 border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-2">
            <TrendingUp size={13} className="text-text-muted" />
            <span className="text-[11px] font-semibold text-text-secondary uppercase tracking-wider">Quick Stats</span>
          </div>
          <div className="p-5 space-y-4">
            {[
              { label: 'Total Scenes', value: '24', bar: 80 },
              { label: 'Assets Synced', value: '147', bar: 60 },
              { label: 'Render Queue', value: '3 jobs', bar: 30 },
              { label: 'Storage Used', value: '42.7 GB', bar: 45 },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] text-text-muted">{stat.label}</span>
                  <span className="text-[11px] font-mono font-semibold text-text-secondary">{stat.value}</span>
                </div>
                <div className="h-1 bg-surface-3 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand/60 rounded-full"
                    style={{ width: `${stat.bar}%` }}
                  ></div>
                </div>
              </div>
            ))}

            <div className="pt-2 border-t border-white/[0.06]">
              <div className="text-[10px] text-text-disabled font-mono text-center">
                SESSION: <span className="text-text-muted">TRANSLINK_STUDIO_v4</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
