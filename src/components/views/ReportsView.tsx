import React from 'react';
import { FileText, Download, Plus } from 'lucide-react';
import { ReportItem } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface ReportsViewProps {
  reports: ReportItem[];
  onOpenReportModal: () => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ reports, onOpenReportModal }) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.reports.title}</h2>
          <p className="text-xs text-portal-secondary">
            {t.reports.subtitle}
          </p>
        </div>
        <button
          onClick={onOpenReportModal}
          className="flex items-center gap-1.5 rounded-md bg-portal-primary hover:opacity-95 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-all active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>{t.reports.generateReportBtn}</span>
        </button>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((rep) => (
          <div
            key={rep.id}
            className="rounded-xl border border-portal bg-portal-card p-5 shadow-xs flex items-center justify-between gap-4 hover:border-portal-accent transition-all group"
          >
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-portal-primary/10 text-portal-primary group-hover:scale-105 transition-transform">
                <FileText className="h-5 w-5" />
              </div>
              <div className="space-y-0.5">
                <h3 className="text-sm font-bold text-portal-text group-hover:text-portal-primary transition-colors">
                  {rep.title}
                </h3>
                <p className="text-xs text-portal-secondary">{rep.category}</p>
                <div className="flex items-center gap-2 pt-1 text-[11px] font-mono text-portal-secondary">
                  <span>{t.reports.publishedLabel}: {rep.date}</span>
                  <span>•</span>
                  <span>{rep.fileSize}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenReportModal}
              className="flex shrink-0 items-center gap-1.5 rounded-md border border-portal bg-portal-card-subtle px-3 py-2 text-xs font-semibold text-portal-text hover:bg-portal-primary hover:text-white transition-all shadow-2xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.reports.exportBtn}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

