import React from 'react';
import { FileBox, ArrowRight } from 'lucide-react';

type AssetStatus = 'online' | 'processing' | 'offline';

interface AssetCardProps {
  name: string;
  type: string;
  status: AssetStatus;
  size: string;
}

const statusConfig: Record<AssetStatus, { dot: string; label: string; badge: string }> = {
  online: { dot: 'bg-success', label: 'Synced', badge: 'text-success bg-success/10' },
  processing: { dot: 'bg-warning', label: 'Processing', badge: 'text-warning bg-warning/10' },
  offline: { dot: 'bg-danger', label: 'Missing', badge: 'text-danger bg-danger/10' },
};

const AssetCard = ({ name, type, status, size }: AssetCardProps) => {
  const current = statusConfig[status];

  return (
    <div className="group bg-surface-1 border border-border-default rounded-xl overflow-hidden cursor-pointer hover:border-border-strong transition-all duration-200 panel-shadow hover:panel-shadow-lg flex flex-col">
      <div className="h-28 w-full bg-surface-2 border-b border-border-subtle relative flex items-center justify-center">
        <FileBox size={36} className="text-border-strong group-hover:text-text-muted transition-colors" />
        <div className="absolute top-3 right-3">
          <span className={`inline-flex items-center gap-1.5 text-[10px] font-medium px-2 py-0.5 rounded-full ${current.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${current.dot}`}></span>
            {current.label}
          </span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h4 className="text-sm font-semibold text-text-primary truncate group-hover:text-white transition-colors">{name}</h4>
          <p className="text-xs text-text-muted mt-0.5">{type}</p>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-xs text-text-muted font-mono">{size}</span>
          <span className="text-xs text-brand opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 font-medium">
            Inspect <ArrowRight size={12} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default AssetCard;
