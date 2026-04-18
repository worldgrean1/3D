import React from 'react';

interface FieldRowProps {
  label: string;
  value: string;
  wide?: boolean;
}

const FieldRow = ({ label, value }: FieldRowProps) => (
  <div className="flex items-center gap-2">
    <span className="text-[9px] font-bold text-text-muted uppercase tracking-widest w-[72px] flex-shrink-0 leading-tight">{label}</span>
    <div className="flex-1 min-w-0 bg-surface-0 border border-white/[0.10] rounded-md px-2.5 h-8 flex items-center hover:border-white/20 transition-colors">
      <input
        type="text"
        defaultValue={value}
        className="bg-transparent text-[11px] text-text-primary font-medium w-full outline-none placeholder:text-text-disabled truncate"
        readOnly
      />
    </div>
  </div>
);

export default FieldRow;
