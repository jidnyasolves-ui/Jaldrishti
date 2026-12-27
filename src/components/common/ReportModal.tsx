import React, { useState } from 'react';
import { FileText, X, Check, Loader2, Download } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({ isOpen, onClose }) => {
  const { t, tDistrict } = useTranslation();
  const [reportType, setReportType] = useState('Groundwater Level Report');
  const [region, setRegion] = useState('Maharashtra (Statewide)');
  const [frequency, setFrequency] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Monthly');
  const [format, setFormat] = useState<'PDF' | 'CSV' | 'Excel'>('PDF');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsCompleted(true);
      // Trigger virtual file download
      setTimeout(() => {
        const dummyContent = `JALDRISHTI MAHARASHTRA GROUNDWATER TELEMETRY REPORT\nGenerated: ${new Date().toISOString()}\nReport: ${reportType}\nRegion: ${region}\nFrequency: ${frequency}\nFormat: ${format}\n\nStation Data:\nMH-889 Pune: 9.4m (Safe)\nMH-144 Jalgaon: 15.4m (Critical)\nMH-382 Nashik: 12.8m (Moderate)\nMH-512 Solapur: 16.2m (Critical)\n\nInfiltration Rate: 3.4 mm/hr\nRecharge Shaft Yield: 1,240 m3/day\n`;
        const blob = new Blob([dummyContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `JalDrishti_${region.replace(/\s+/g, '_')}_${frequency}_Report.${format.toLowerCase()}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 700);
    }, 1200);
  };

  const handleResetAndClose = () => {
    setIsGenerating(false);
    setIsCompleted(false);
    onClose();
  };

  const regions = [
    'Maharashtra (Statewide)',
    'Pune',
    'Jalgaon',
    'Nashik',
    'Solapur',
    'Chhatrapati Sambhajinagar',
    'Latur',
    'Kolhapur',
    'Nagpur',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-xl border border-portal bg-portal-card p-6 shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-portal">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-portal-primary/15 text-portal-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-portal-text">{t.modals.reportTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.modals.reportSubtitle}</p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="rounded-md p-1 text-portal-secondary hover:bg-portal-hover hover:text-portal-text transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Body */}
        {isCompleted ? (
          <div className="py-8 text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-status-safe/20 text-status-safe">
              <Check className="h-8 w-8" />
            </div>
            <h4 className="text-base font-bold text-portal-text">{t.modals.reportSuccessTitle}</h4>
            <p className="text-xs text-portal-secondary px-4">
              {t.modals.reportSuccessDesc}
            </p>
            <div className="pt-4">
              <button
                onClick={handleResetAndClose}
                className="w-full rounded-md bg-portal-primary py-2 text-xs font-semibold text-white hover:opacity-95 transition-all cursor-pointer"
              >
                {t.modals.doneBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 py-4 text-xs">
            {/* Report Type */}
            <div>
              <label className="block font-semibold text-portal-text mb-1.5">{t.modals.reportTypeLabel}</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
                <option value="Groundwater Level Report">{t.reports.reportTypes.groundwaterLevel}</option>
                <option value="Recharge & Infiltration Evaluation">{t.reports.reportTypes.rechargeInfiltration}</option>
                <option value="Critical Aquifer Depletion Analysis">{t.reports.reportTypes.criticalDepletion}</option>
                <option value="Statewide DWLR Telemetry Raw Logs">{t.reports.reportTypes.statewideTelemetry}</option>
                <option value="7-Day Predictive ML Water Table Horizon">{t.reports.reportTypes.predictiveHorizon}</option>
              </select>
            </div>

            {/* Region / District */}
            <div>
              <label className="block font-semibold text-portal-text mb-1.5">{t.modals.regionLabel}</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
                {regions.map((r) => (
                  <option key={r} value={r}>
                    {tDistrict(r)}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration Frequency */}
            <div>
              <label className="block font-semibold text-portal-text mb-1.5">{t.modals.freqLabel}</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map((freq) => {
                  const labelMap: Record<string, string> = {
                    Daily: t.modals.daily,
                    Weekly: t.modals.weekly,
                    Monthly: t.modals.monthly,
                    Yearly: t.modals.yearly,
                  };
                  return (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`rounded py-1.5 text-center font-medium transition-all cursor-pointer ${
                        frequency === freq
                          ? 'bg-portal-primary text-white font-semibold'
                          : 'bg-portal-card-subtle text-portal-secondary hover:bg-portal-hover hover:text-portal-text'
                      }`}
                    >
                      {labelMap[freq] || freq}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Export Format */}
            <div>
              <label className="block font-semibold text-portal-text mb-1.5">{t.modals.formatLabel}</label>
              <div className="grid grid-cols-3 gap-2">
                {(['PDF', 'CSV', 'Excel'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`rounded py-1.5 text-center font-medium transition-all cursor-pointer ${
                      format === fmt
                        ? 'bg-portal-primary text-white font-semibold'
                        : 'bg-portal-card-subtle text-portal-secondary hover:bg-portal-hover hover:text-portal-text'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-portal">
              <button
                type="button"
                onClick={handleResetAndClose}
                disabled={isGenerating}
                className="rounded-md px-4 py-2 font-medium text-portal-secondary hover:bg-portal-hover transition-colors cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="flex items-center gap-2 rounded-md bg-portal-primary px-5 py-2 font-semibold text-white hover:opacity-95 disabled:opacity-50 transition-all shadow-xs cursor-pointer active:scale-95"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.modals.generating}</span>
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    <span>{t.modals.downloadFormat} {format}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

