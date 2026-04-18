import React, { useState } from 'react';
import { Type, MousePointerClick, SlidersHorizontal, PanelLeft, LayoutGrid, Layers, Grid3x3 as Grid3X3, Volume2, AudioLines, Globe, Film, Video, ScanSearch, PencilRuler, Cpu, ChevronRight, Hash } from 'lucide-react';

interface IndexEntry {
  id: string;
  label: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  group: string;
}

const entries: IndexEntry[] = [
  {
    id: 'typography',
    label: 'Typography Scale',
    description: 'Display, heading, body, label, and code text styles with annotated size and weight metadata.',
    tags: ['font', 'scale', 'text', 'heading'],
    icon: <Type size={14} />,
    group: 'Primitives',
  },
  {
    id: 'buttons',
    label: 'Interactive Buttons',
    description: 'Primary, secondary, ghost, and disabled button variants with consistent sizing and state handling.',
    tags: ['action', 'cta', 'state', 'disabled'],
    icon: <MousePointerClick size={14} />,
    group: 'Primitives',
  },
  {
    id: 'form-controls',
    label: 'Form Inputs & Controls',
    description: 'Text inputs, numeric steppers, dropdowns, and toggle switches paired with live system telemetry blocks.',
    tags: ['input', 'select', 'toggle', 'telemetry'],
    icon: <SlidersHorizontal size={14} />,
    group: 'Primitives',
  },
  {
    id: 'side-panels',
    label: 'Side Panels',
    description: 'Main sidebar with search and navigation items, and a companion inspector panel with transform inputs and surface controls.',
    tags: ['sidebar', 'inspector', 'navigation', 'panel'],
    icon: <PanelLeft size={14} />,
    group: 'Layout',
  },
  {
    id: 'asset-cards',
    label: 'Asset Cards',
    description: 'Four-column grid of asset cards with status indicators for online, processing, and offline states.',
    tags: ['grid', 'card', 'asset', 'status'],
    icon: <LayoutGrid size={14} />,
    group: 'Layout',
  },
  {
    id: 'grid-layout',
    label: 'Grid Layout Structure',
    description: 'Application layout proportions diagram showing the sidebar-to-main-area split and nested column ratios.',
    tags: ['layout', 'columns', 'structure', 'proportions'],
    icon: <Grid3X3 size={14} />,
    group: 'Layout',
  },
  {
    id: 'inspector-components',
    label: 'Inspector Components',
    description: 'Advanced inspector panel with precision slider rows, numeric handles, and collapsible property groups.',
    tags: ['slider', 'precision', 'inspector', 'handle'],
    icon: <Layers size={14} />,
    group: 'Inspector',
  },
  {
    id: 'node-inspector',
    label: 'Node Inspector Editor',
    description: 'Tabbed node editor covering geometry, layout, styles, interactions, and widget bindings with collapsible sub-panels.',
    tags: ['node', 'geometry', 'layout', 'bindings'],
    icon: <ScanSearch size={14} />,
    group: 'Inspector',
  },
  {
    id: 'audio-system',
    label: 'Audio System',
    description: 'High-level waveform viewer and mixer layout showing the full audio workspace with library, waveform, and mixer columns.',
    tags: ['audio', 'waveform', 'mixer', 'layout'],
    icon: <AudioLines size={14} />,
    group: 'Audio',
  },
  {
    id: 'audio-engine',
    label: 'Audio Engine',
    description: 'Spatial audio workstation with waypoint editor, animated mixer timeline, and per-source spatial inspector.',
    tags: ['spatial', 'timeline', 'waypoint', 'inspector'],
    icon: <Volume2 size={14} />,
    group: 'Audio',
  },
  {
    id: 'scene-master',
    label: 'Scene Master',
    description: 'Object mesh hierarchy browser with a 3D viewport preview, PBR material inspector, and material configuration panel.',
    tags: ['scene', 'mesh', 'pbr', 'material'],
    icon: <Globe size={14} />,
    group: '3D',
  },
  {
    id: 'camera-engine',
    label: 'Camera Engine',
    description: 'Timeline-based keyframe editor for camera animation with live telemetry readout and ENTRY/TRANSITION/FOCUS/EXIT cards.',
    tags: ['camera', 'keyframe', 'timeline', 'telemetry'],
    icon: <Video size={14} />,
    group: '3D',
  },
  {
    id: 'studio',
    label: '3D Studio',
    description: 'Full 3D scene editing environment with object hierarchy, animated viewport, timeline scrubber, and PBR render settings.',
    tags: ['studio', '3d', 'render', 'hierarchy', 'pbr'],
    icon: <Cpu size={14} />,
    group: '3D',
  },
  {
    id: 'content-studio',
    label: 'Content Studio',
    description: 'Navigation layer tree, live content preview, and accordion-based design token inspector for composition and layout.',
    tags: ['content', 'layers', 'design tokens', 'accordion'],
    icon: <Film size={14} />,
    group: 'Content',
  },
  {
    id: 'content-editor',
    label: 'Content Editor',
    description: 'Visual canvas editor with a typography rail, color picker, background, border, and drop-shadow inspector panels.',
    tags: ['editor', 'canvas', 'typography', 'color'],
    icon: <PencilRuler size={14} />,
    group: 'Content',
  },
];

const groups = ['Primitives', 'Layout', 'Inspector', 'Audio', '3D', 'Content'];

const groupColors: Record<string, string> = {
  Primitives: 'text-info bg-info/10 border-info/20',
  Layout: 'text-brand-teal bg-brand-teal/10 border-brand-teal/20',
  Inspector: 'text-warning bg-warning/10 border-warning/20',
  Audio: 'text-success bg-success/10 border-success/20',
  '3D': 'text-brand-soft bg-brand/10 border-brand/20',
  Content: 'text-text-secondary bg-surface-3/40 border-border-default',
};

const groupDot: Record<string, string> = {
  Primitives: 'bg-info',
  Layout: 'bg-brand-teal',
  Inspector: 'bg-warning',
  Audio: 'bg-success',
  '3D': 'bg-brand-soft',
  Content: 'bg-text-secondary',
};

export default function ComponentIndex() {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const filtered = entries.filter((e) => {
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      e.label.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.tags.some((t) => t.includes(q));
    const matchesGroup = !activeGroup || e.group === activeGroup;
    return matchesQuery && matchesGroup;
  });

  const visibleGroups = groups.filter((g) => filtered.some((e) => e.group === g));

  const scrollTo = (id: string) => {
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mb-10 rounded-xl border border-border-subtle bg-surface-1 overflow-hidden">
      <div className="px-6 py-5 border-b border-border-subtle flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Hash size={13} className="text-text-muted" />
            <span className="text-xs font-mono text-text-muted uppercase tracking-widest">Component Index</span>
          </div>
          <p className="text-sm text-text-secondary">
            {entries.length} components across {groups.length} groups
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Search components…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-52 bg-surface-2 border border-border-subtle rounded-md px-3 py-1.5 text-sm text-text-primary placeholder-text-muted outline-none focus:border-border-default transition-colors font-ui"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors text-xs"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 px-6 py-3 border-b border-border-subtle">
        <button
          onClick={() => setActiveGroup(null)}
          className={`text-xs px-2.5 py-1 rounded-md border transition-colors font-ui ${
            !activeGroup
              ? 'bg-surface-3 border-border-default text-text-primary'
              : 'bg-transparent border-border-subtle text-text-muted hover:text-text-secondary hover:border-border-default'
          }`}
        >
          All
        </button>
        {groups.map((g) => (
          <button
            key={g}
            onClick={() => setActiveGroup(activeGroup === g ? null : g)}
            className={`text-xs px-2.5 py-1 rounded-md border transition-colors font-ui flex items-center gap-1.5 ${
              activeGroup === g
                ? groupColors[g]
                : 'bg-transparent border-border-subtle text-text-muted hover:text-text-secondary hover:border-border-default'
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${groupDot[g]}`} />
            {g}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="px-6 py-10 text-center text-text-muted text-sm">
          No components match <span className="text-text-secondary font-mono">"{query}"</span>
        </div>
      ) : (
        <div className="divide-y divide-border-subtle">
          {visibleGroups.map((group) => {
            const groupEntries = filtered.filter((e) => e.group === group);
            return (
              <div key={group} className="px-6 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${groupDot[group]}`} />
                  <span className="text-xs font-mono uppercase tracking-widest text-text-muted">{group}</span>
                  <span className="text-xs text-text-disabled ml-auto">{groupEntries.length}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
                  {groupEntries.map((entry) => (
                    <button
                      key={entry.id}
                      onClick={() => scrollTo(entry.id)}
                      className="group text-left rounded-lg border border-border-subtle bg-surface-0 hover:bg-surface-2 hover:border-border-default transition-all px-4 py-3 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-text-muted group-hover:text-text-secondary transition-colors">
                            {entry.icon}
                          </span>
                          <span className="text-sm font-medium text-text-primary">{entry.label}</span>
                        </div>
                        <ChevronRight
                          size={12}
                          className="text-text-disabled group-hover:text-text-muted transition-colors flex-shrink-0"
                        />
                      </div>
                      <p className="text-xs text-text-muted leading-relaxed line-clamp-2 pl-5">
                        {entry.description}
                      </p>
                      <div className="flex flex-wrap gap-1 pl-5">
                        {entry.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-surface-3/60 text-text-disabled border border-border-subtle"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
