import React from 'react';
import { Radio, X, Battery, Signal, Droplets, MapPin, Activity, Calendar, Shield } from 'lucide-react';
import { StationData } from '../../types';

interface StationDetailsModalProps {
  station: StationData | null;
  onClose: () => void;
}

export const StationDetailsModal: React.FC<StationDetailsModalProps> = ({ station, onClose }) => {
  if (!station) return null;

  const isCritical = station.status === 'critical';
  const isSafe = station.status === 'safe';
  const isWarning = station.status === 'warning';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-xl border border-portal bg-portal-card p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-portal">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                isCritical
                  ? 'bg-status-critical/15 text-status-critical'
                  : isSafe
                  ? 'bg-status-safe/15 text-status-safe'
                  : 'bg-status-moderate/15 text-status-moderate'
              }`}
            >
              <Radio className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-portal-text">{station.name}</h3>
                <span className="font-mono text-xs font-bold text-portal-secondary">({station.id})</span>
              </div>
              <p className="text-xs text-portal-secondary">
                {station.district} • {station.taluka}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-portal-secondary hover:text-portal-text">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 3 Metric Summary Boxes */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
            <span className="text-[10px] font-bold text-portal-secondary uppercase">Water Level</span>
            <div className="text-xl font-extrabold font-mono text-portal-text mt-1">
              {station.waterLevel.toFixed(1)} <span className="text-xs font-normal">m bgl</span>
            </div>
          </div>

          <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
            <span className="text-[10px] font-bold text-portal-secondary uppercase">Battery</span>
            <div className="text-xl font-extrabold font-mono text-status-safe mt-1 flex items-center gap-1">
              <Battery className="h-4 w-4" />
              <span>{station.battery}%</span>
            </div>
          </div>

          <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
            <span className="text-[10px] font-bold text-portal-secondary uppercase">Signal (GSM)</span>
            <div className="text-xl font-extrabold font-mono text-portal-primary mt-1 flex items-center gap-1">
              <Signal className="h-4 w-4" />
              <span>{station.signal}%</span>
            </div>
          </div>
        </div>

        {/* Aquifer Details */}
        <div className="rounded-lg border border-portal bg-portal-card-subtle p-3.5 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-portal-secondary">Aquifer Lithology:</span>
            <strong className="text-portal-text">{station.aquiferType}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-portal-secondary">Sensor Bore Depth Capacity:</span>
            <strong className="text-portal-text font-mono">{station.depthCapacity} meters</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-portal-secondary">Geographical Coordinates:</span>
            <strong className="text-portal-text font-mono">{station.lat}° N, {station.lng}° E</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-portal-secondary">Telemetry Sync:</span>
            <strong className="text-portal-text font-mono">{station.lastUpdated}</strong>
          </div>
        </div>

        {/* 7-Day Historical Trend Bar Line */}
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-portal-secondary">
            7-Day Historical Trend (m bgl)
          </span>
          <div className="mt-2 flex items-end justify-between h-20 bg-portal-card-subtle rounded-lg p-3 border border-portal">
            {station.historical7Days.map((val, idx) => {
              const height = ((val - 6) / 18) * 100;
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div
                    style={{ height: `${Math.min(Math.max(height, 15), 100)}%` }}
                    className="w-4 bg-portal-primary rounded-t"
                  />
                  <span className="text-[8px] font-mono text-portal-secondary">{val}m</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2 border-t border-portal">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-portal-primary text-white text-xs font-semibold hover:opacity-95"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
