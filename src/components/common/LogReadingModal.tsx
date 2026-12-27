import React, { useState } from 'react';
import { PlusCircle, X, Check } from 'lucide-react';
import { StationData } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface LogReadingModalProps {
  isOpen: boolean;
  onClose: () => void;
  stations: StationData[];
  onAddReading: (stationId: string, newLevel: number) => void;
}

export const LogReadingModal: React.FC<LogReadingModalProps> = ({
  isOpen,
  onClose,
  stations,
  onAddReading,
}) => {
  const { t, tDistrict } = useTranslation();
  const [stationId, setStationId] = useState(stations[0]?.id || 'MH-889');
  const [waterLevel, setWaterLevel] = useState('9.4');
  const [remarks, setRemarks] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseFloat(waterLevel);
    if (!isNaN(num)) {
      onAddReading(stationId, num);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 900);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-xl border border-portal bg-portal-card p-6 shadow-2xl">
        <div className="flex items-start justify-between pb-3 border-b border-portal">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-portal-primary/15 text-portal-primary">
              <PlusCircle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-portal-text">{t.modals.logTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.modals.logSubtitle}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-portal-secondary hover:text-portal-text cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>

        {isSuccess ? (
          <div className="py-6 text-center space-y-2">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-status-safe/20 text-status-safe">
              <Check className="h-6 w-6" />
            </div>
            <h4 className="text-sm font-bold text-portal-text">{t.modals.logSuccessTitle}</h4>
            <p className="text-xs text-portal-secondary">{t.modals.logSuccessDesc} {stationId}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 text-xs">
            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.logStationLabel}</label>
              <select
                value={stationId}
                onChange={(e) => {
                  setStationId(e.target.value);
                  const st = stations.find(s => s.id === e.target.value);
                  if (st) setWaterLevel(st.waterLevel.toString());
                }}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
                {stations.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.id} - {s.name} ({tDistrict(s.district)})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.logDepthLabel}</label>
              <input
                type="number"
                step="0.1"
                required
                value={waterLevel}
                onChange={(e) => setWaterLevel(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text font-mono focus:outline-none focus:ring-1 focus:ring-portal-primary"
                placeholder="e.g. 10.8"
              />
            </div>

            <div>
              <label className="block font-semibold text-portal-text mb-1">{t.modals.logRemarksLabel}</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder={t.modals.logRemarksPlaceholder}
                rows={2}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-portal">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md px-3 py-1.5 font-medium text-portal-secondary hover:bg-portal-hover cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                type="submit"
                className="rounded-md bg-portal-primary px-4 py-1.5 font-semibold text-white hover:opacity-95 shadow-xs cursor-pointer active:scale-95"
              >
                {t.modals.recordTelemetryBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

