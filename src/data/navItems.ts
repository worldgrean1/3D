import { NavItem } from '../types/navigation';

export const navItems: NavItem[] = [
  {
    id: 'content-editor',
    label: 'Content Editor',
    path: '/content-editor',
    description: 'Visual canvas editor with typography, color picker, and shadow inspector',
    group: 'Content',
  },
  {
    id: 'content-studio',
    label: 'Content Studio',
    path: '/content-studio',
    description: 'Navigation layer tree, live preview, and design token inspector',
    group: 'Content',
  },
  {
    id: 'camera-engine',
    label: 'Camera Engine',
    path: '/camera-engine',
    description: 'Timeline keyframe editor, live telemetry readout, camera animation',
    group: 'Production',
  },
  {
    id: 'scene-master',
    label: 'Scene Master',
    path: '/scene-master',
    description: 'Object mesh hierarchy, PBR material inspector, scene preview',
    group: 'Production',
  },
  {
    id: 'audio-engine',
    label: 'Audio Engine',
    path: '/audio-engine',
    description: 'Spatial audio workstation, mixer timeline, waypoint editor',
    group: 'Production',
  },
  {
    id: '3d-studio',
    label: '3D Studio',
    path: '/3d-studio',
    description: 'Full 3D scene editing, animated viewport, timeline, PBR render pipeline',
    group: 'Production',
  },
];
