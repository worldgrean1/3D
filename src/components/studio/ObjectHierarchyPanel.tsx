import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Box, Circle, Triangle, Hexagon, Globe, Layers, Eye, EyeOff, Lock } from 'lucide-react';

interface SceneObject {
  id: string;
  label: string;
  tag: string;
  type: 'mesh' | 'light' | 'camera' | 'group' | 'curve';
  visible?: boolean;
  locked?: boolean;
  children?: SceneObject[];
}

const sceneObjects: SceneObject[] = [
  {
    id: 'scene-root',
    label: 'SCENE ROOT',
    tag: 'WORLD',
    type: 'group',
    children: [
      {
        id: 'lighting-group',
        label: 'LIGHTING RIG',
        tag: 'LGT_GRP',
        type: 'group',
        children: [
          { id: 'key-light', label: 'KEY LIGHT', tag: 'SUN_KEY', type: 'light' },
          { id: 'fill-light', label: 'FILL LIGHT', tag: 'AREA_FILL', type: 'light' },
          { id: 'rim-light', label: 'RIM LIGHT', tag: 'SPOT_RIM', type: 'light' },
        ],
      },
      {
        id: 'camera-group',
        label: 'CAMERAS',
        tag: 'CAM_GRP',
        type: 'group',
        children: [
          { id: 'main-cam', label: 'MAIN CAM', tag: 'PERSP_01', type: 'camera' },
          { id: 'orbit-cam', label: 'ORBIT CAM', tag: 'ORBIT_02', type: 'camera' },
        ],
      },
      {
        id: 'mesh-group',
        label: 'MESH OBJECTS',
        tag: 'GEO_GRP',
        type: 'group',
        children: [
          { id: 'fuel-head', label: 'FUEL HEAD', tag: 'HOUSING', type: 'mesh' },
          { id: 'head-cover', label: 'HEAD COVER', tag: 'CAP_RED', type: 'mesh' },
          { id: 'fuel-tank', label: 'FUEL TANK', tag: 'DATA_CORE', type: 'mesh' },
          { id: 'probe-sensor', label: 'PROBE SENSOR', tag: 'EXT_ARM', type: 'mesh' },
          { id: 'harness', label: 'HARNESS', tag: 'CABLE_BUS', type: 'mesh' },
          { id: 'gear-belt', label: 'GEAR BELT', tag: 'MECH_DRIVE', type: 'mesh' },
          { id: 'mounting-base', label: 'MOUNTING BASE', tag: 'PLATFORM', type: 'mesh', locked: true },
        ],
      },
      {
        id: 'curve-group',
        label: 'CURVE DATA',
        tag: 'CRV_GRP',
        type: 'group',
        children: [
          { id: 'motion-path', label: 'MOTION PATH', tag: 'ANIM_CRV', type: 'curve' },
          { id: 'spline-01', label: 'SPLINE 01', tag: 'NURBS', type: 'curve' },
        ],
      },
    ],
  },
];

const typeIconMap: Record<string, React.ReactNode> = {
  mesh: <Box size={10} />,
  light: <Circle size={10} />,
  camera: <Triangle size={10} />,
  group: <Hexagon size={10} />,
  curve: <Globe size={10} />,
};

const typeColorMap: Record<string, string> = {
  mesh: 'text-info',
  light: 'text-warning',
  camera: 'text-success',
  group: 'text-text-muted',
  curve: 'text-brand-teal',
};

interface ObjItemProps {
  obj: SceneObject;
  depth?: number;
  selectedId: string;
  onSelect: (id: string) => void;
}

const ObjItem = ({ obj, depth = 0, selectedId, onSelect }: ObjItemProps) => {
  const [open, setOpen] = useState(depth < 2);
  const [visible, setVisible] = useState(obj.visible !== false);
  const hasChildren = obj.children && obj.children.length > 0;
  const isSelected = selectedId === obj.id;
  const indent = depth * 14;

  return (
    <div>
      <div
        className={`flex items-center gap-1.5 py-[5px] pr-2 cursor-pointer group transition-colors relative select-none ${
          isSelected
            ? 'bg-brand/10 border-l-2 border-brand'
            : 'hover:bg-white/[0.03] border-l-2 border-transparent'
        }`}
        style={{ paddingLeft: `${indent + (isSelected ? 6 : 8)}px` }}
        onClick={() => {
          if (hasChildren) setOpen(!open);
          onSelect(obj.id);
        }}
      >
        <span className="w-3 flex-shrink-0 text-text-muted">
          {hasChildren ? (
            open ? <ChevronDown size={9} /> : <ChevronRight size={9} />
          ) : null}
        </span>

        <span className={`flex-shrink-0 ${typeColorMap[obj.type]}`}>
          {typeIconMap[obj.type]}
        </span>

        <span className={`text-[10px] font-semibold tracking-wider uppercase flex-1 truncate ${
          isSelected ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'
        }`}>
          {obj.label}
        </span>

        <span className="text-[8px] font-mono text-text-disabled flex-shrink-0 max-w-[52px] truncate mr-1 hidden group-hover:block">
          {obj.tag}
        </span>

        <button
          className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-text-disabled hover:text-text-secondary"
          onClick={(e) => { e.stopPropagation(); setVisible(!visible); }}
        >
          {visible ? <Eye size={10} /> : <EyeOff size={10} className="text-text-disabled" />}
        </button>

        {obj.locked && (
          <Lock size={9} className="flex-shrink-0 text-warning opacity-60 ml-0.5" />
        )}
      </div>

      {open && hasChildren && obj.children!.map((child) => (
        <ObjItem
          key={child.id}
          obj={child}
          depth={depth + 1}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
};

interface ObjectHierarchyPanelProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

const ObjectHierarchyPanel = ({ selectedId, onSelect }: ObjectHierarchyPanelProps) => (
  <div className="w-[160px] xl:w-[190px] 2xl:w-[220px] bg-surface-1 border-r border-white/[0.06] flex flex-col flex-shrink-0 h-full overflow-hidden">
    <div className="px-3 py-2.5 border-b border-white/[0.06] flex items-center justify-between flex-shrink-0">
      <span className="text-[10px] font-bold text-brand tracking-[0.18em] uppercase">// Hierarchy</span>
      <Layers size={11} className="text-text-muted" />
    </div>

    <div className="flex-1 overflow-y-auto py-1">
      {sceneObjects.map((obj) => (
        <ObjItem
          key={obj.id}
          obj={obj}
          depth={0}
          selectedId={selectedId}
          onSelect={onSelect}
        />
      ))}
    </div>

    <div className="flex-shrink-0 border-t border-white/[0.06] px-3 py-2 flex items-center gap-2">
      <span className="text-[9px] font-mono text-text-disabled">16 OBJECTS</span>
      <span className="ml-auto text-[9px] font-mono text-text-disabled">4 GROUPS</span>
    </div>
  </div>
);

export default ObjectHierarchyPanel;
