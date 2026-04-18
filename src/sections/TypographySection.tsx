import React from 'react';
import SectionPanel from '../components/SectionPanel';

const TypographySection = () => (
  <SectionPanel title="Typography Scale">
    <div className="space-y-6">
      <div>
        <h1 className="text-5xl font-bold text-text-primary tracking-tight">Display</h1>
        <p className="font-mono text-xs text-brand mt-1.5 pl-3 border-l-2 border-brand/40">5xl / Bold / Inter</p>
      </div>
      <div>
        <h2 className="text-3xl font-semibold text-text-primary">Section Title</h2>
        <p className="font-mono text-xs text-brand mt-1.5 pl-3 border-l-2 border-brand/40">3xl / Semibold / Inter</p>
      </div>
      <div>
        <p className="text-base text-text-secondary leading-relaxed">
          This is standard body copy used throughout the CMS panels. It provides high legibility against the surface background.
        </p>
        <p className="font-mono text-xs text-brand mt-1.5 pl-3 border-l-2 border-brand/40">Base / Regular / Inter</p>
      </div>
      <div>
        <label className="text-xs font-medium text-text-muted uppercase tracking-wider">Metadata Label</label>
        <p className="font-mono text-xs text-brand mt-1.5 pl-3 border-l-2 border-brand/40">xs / Uppercase / Inter</p>
      </div>
      <div className="bg-surface-2 p-4 border border-border-subtle rounded-lg">
        <p className="font-mono text-sm text-text-secondary">
          <span className="text-info">const</span> activeColor ={' '}
          <span className="text-success">"#2563EB"</span>;
        </p>
        <p className="font-mono text-xs text-brand mt-2 pl-3 border-l-2 border-brand/40">
          sm / Regular / JetBrains Mono
        </p>
      </div>
    </div>
  </SectionPanel>
);

export default TypographySection;
