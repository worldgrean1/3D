import React from 'react';

type TelemetryStatus = 'normal' | 'warning' | 'error';

interface TelemetryBlockProps {
  label: string;
  value: string;
  status: TelemetryStatus;
}

const statusColors: Record<TelemetryStatus, string> = {
  normal: 'text-info',
  warning: 'text-warning',
  error: 'text-danger',
};

const TelemetryBlock = ({ label, value, status }: TelemetryBlockProps) => (
  <div className="bg-surface-1 p-4 flex flex-col gap-1.5 border border-border-subtle">
    <span className="text-[10px] font-medium text-text-muted uppercase tracking-wide">{label}</span>
    <span className={`font-mono text-sm font-semibold ${statusColors[status]}`}>{value}</span>
  </div>
);

export default TelemetryBlock;
