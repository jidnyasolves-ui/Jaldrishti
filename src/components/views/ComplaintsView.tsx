import React, { useState } from 'react';
import { 
  Plus, 
  Download, 
  Search, 
} from 'lucide-react';
import { ComplaintTicket } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface ComplaintsViewProps {
  complaints: ComplaintTicket[];
  onOpenNewComplaintModal: () => void;
  onOpenReportModal: () => void;
  onResolveComplaint: (id: string) => void;
}

export const ComplaintsView: React.FC<ComplaintsViewProps> = ({
  complaints,
  onOpenNewComplaintModal,
  onOpenReportModal,
  onResolveComplaint,
}) => {
  const { t, tDistrict } = useTranslation();
  const [filterTab, setFilterTab] = useState<'All' | 'Open' | 'In-Progress' | 'Resolved'>('All');
  const [search, setSearch] = useState('');

  const totalCount = complaints.length;
  const openCount = complaints.filter((c) => c.status === 'Open').length;
  const inProgressCount = complaints.filter((c) => c.status === 'In-Progress').length;
  const resolvedCount = complaints.filter((c) => c.status === 'Resolved').length;

  const filtered = complaints.filter((c) => {
    const matchesTab = filterTab === 'All' || c.status === filterTab;
    const matchesSearch =
      c.id.toLowerCase().includes(search.toLowerCase()) ||
      c.district.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getTabLabel = (tab: 'All' | 'Open' | 'In-Progress' | 'Resolved') => {
    switch (tab) {
      case 'All':
        return t.common.all;
      case 'Open':
        return t.common.open;
      case 'In-Progress':
        return t.common.inProgress;
      case 'Resolved':
        return t.common.resolved;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'Open':
        return t.common.open;
      case 'In-Progress':
        return t.common.inProgress;
      case 'Resolved':
        return t.common.resolved;
      default:
        return status;
    }
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.complaints.title}</h2>
          <p className="text-xs text-portal-secondary">{t.complaints.subtitle}</p>
        </div>
        <button
          onClick={onOpenNewComplaintModal}
          className="flex items-center gap-1.5 rounded-md bg-portal-primary hover:opacity-95 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-all active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          <span>{t.complaints.newTicketBtn}</span>
        </button>
      </div>

      {/* 4 Top Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total */}
        <div className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs">
          <span className="text-xs font-semibold text-portal-secondary">{t.complaints.totalComplaints}</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-portal-text mt-1">
            {totalCount}
          </div>
        </div>

        {/* Open */}
        <div className="rounded-xl border border-status-critical/30 bg-portal-card p-4 shadow-xs">
          <span className="text-xs font-semibold text-status-critical">{t.complaints.openTickets}</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-status-critical mt-1">
            {openCount}
          </div>
        </div>

        {/* In-Progress */}
        <div className="rounded-xl border border-status-warning/30 bg-portal-card p-4 shadow-xs">
          <span className="text-xs font-semibold text-status-warning">{t.complaints.inProgressTickets}</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-status-warning mt-1">
            {inProgressCount}
          </div>
        </div>

        {/* Resolved */}
        <div className="rounded-xl border border-status-safe/30 bg-portal-card p-4 shadow-xs">
          <span className="text-xs font-semibold text-status-safe">{t.complaints.resolvedTickets}</span>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-status-safe mt-1">
            {resolvedCount}
          </div>
        </div>
      </div>

      {/* Filter Tabs & Export Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-1.5">
          {(['All', 'Open', 'In-Progress', 'Resolved'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterTab(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                filterTab === tab
                  ? 'bg-portal-primary text-white'
                  : 'bg-portal-card border border-portal text-portal-secondary hover:bg-portal-hover hover:text-portal-text'
              }`}
            >
              {getTabLabel(tab)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-portal-secondary" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.complaints.searchPlaceholder}
              className="h-8 w-44 rounded-md border border-portal-input bg-portal-input pl-8 pr-2.5 text-xs text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
            />
          </div>
          <button
            onClick={onOpenReportModal}
            className="flex h-8 items-center gap-1.5 rounded-md border border-portal bg-portal-card px-3 text-xs font-semibold text-portal-text hover:bg-portal-hover transition-colors"
          >
            <Download className="h-3.5 w-3.5 text-portal-secondary" />
            <span>{t.complaints.exportPdfBtn}</span>
          </button>
        </div>
      </div>

      {/* Complaints Table */}
      <div className="rounded-xl border border-portal bg-portal-card shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-portal bg-portal-card-subtle text-[11px] font-bold text-portal-secondary uppercase tracking-wider">
                <th className="px-4 py-3">{t.complaints.tableId}</th>
                <th className="px-4 py-3">{t.complaints.tableDistrict}</th>
                <th className="px-4 py-3">{t.complaints.tableDescription}</th>
                <th className="px-4 py-3">{t.complaints.tableStatus}</th>
                <th className="px-4 py-3">{t.complaints.tableDate}</th>
                <th className="px-4 py-3 text-right">{t.complaints.tableAction}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-portal">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-portal-hover/60 transition-colors">
                  <td className="px-4 py-3 font-mono font-bold text-portal-text whitespace-nowrap">
                    {item.id}
                  </td>
                  <td className="px-4 py-3 font-semibold text-portal-text whitespace-nowrap">
                    {tDistrict(item.district)}
                  </td>
                  <td className="px-4 py-3 text-portal-secondary max-w-md">
                    <p className="line-clamp-1">{item.description}</p>
                    <span className="text-[10px] text-portal-secondary/70">{t.complaints.complainantLabel}: {item.complainant}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'Open'
                          ? 'bg-status-critical/15 text-status-critical border border-status-critical/30'
                          : item.status === 'In-Progress'
                          ? 'bg-status-warning/15 text-status-warning border border-status-warning/30'
                          : 'bg-status-safe/15 text-status-safe border border-status-safe/30'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.status === 'Open'
                            ? 'bg-status-critical'
                            : item.status === 'In-Progress'
                            ? 'bg-status-warning'
                            : 'bg-status-safe'
                        }`}
                      />
                      {getStatusLabel(item.status)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-portal-secondary whitespace-nowrap">
                    {item.date}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    {item.status !== 'Resolved' ? (
                      <button
                        onClick={() => onResolveComplaint(item.id)}
                        className="px-2 py-1 rounded text-[10px] font-semibold text-portal-primary hover:bg-portal-primary hover:text-white border border-portal transition-all"
                      >
                        {t.complaints.resolveBtn}
                      </button>
                    ) : (
                      <span className="text-[10px] font-semibold text-status-safe">{t.complaints.closedLabel}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

