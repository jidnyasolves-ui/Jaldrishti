import React, { useState } from 'react';
import { 
  Radio, 
  Search, 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
} from 'lucide-react';
import { StationData } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { MAHARASHTRA_DISTRICTS } from '../../data/maharashtraGeoData';

interface RealTimeMonitoringViewProps {
  stations: StationData[];
  onOpenLogModal: () => void;
  onSelectStation: (station: StationData) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const RealTimeMonitoringView: React.FC<RealTimeMonitoringViewProps> = ({
  stations,
  onOpenLogModal,
  onSelectStation,
  searchQuery,
  onSearchChange,
}) => {
  const { t, tDistrict, tStatus } = useTranslation();
  const [selectedStatus, setSelectedStatus] = useState<string>('All Status');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All Districts');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Filter logic
  const filteredStations = stations.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.district.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatus === 'All Status' ||
      (selectedStatus === 'Critical' && s.status === 'critical') ||
      (selectedStatus === 'Moderate' && s.status === 'moderate') ||
      (selectedStatus === 'Safe' && s.status === 'safe') ||
      (selectedStatus === 'Warning' && s.status === 'warning') ||
      (selectedStatus === 'Offline' && s.status === 'offline');

    const matchesDistrict =
      selectedDistrict === 'All Districts' ||
      s.district.toLowerCase() === selectedDistrict.toLowerCase();

    return matchesSearch && matchesStatus && matchesDistrict;
  });

  const totalPages = Math.ceil(filteredStations.length / itemsPerPage) || 1;
  const paginatedStations = filteredStations.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-4 pb-8">
      {/* Title & Top Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.monitoring.title}</h2>
          <p className="text-xs text-portal-secondary">{t.monitoring.subtitle}</p>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search box */}
          <div className="relative min-w-[200px] flex-1 sm:flex-none">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-portal-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.monitoring.searchPlaceholder}
              className="h-8 w-full rounded-md border border-portal-input bg-portal-input pl-8 pr-3 text-xs text-portal-text placeholder:text-portal-secondary/70 focus:outline-none focus:ring-1 focus:ring-portal-primary"
            />
          </div>

          {/* Status Filter Dropdown */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="h-8 rounded-md border border-portal-input bg-portal-input px-2.5 text-xs text-portal-text font-medium focus:outline-none focus:ring-1 focus:ring-portal-primary"
          >
            <option value="All Status">{t.monitoring.allStatus}</option>
            <option value="Critical">{t.common.critical}</option>
            <option value="Warning">{t.common.warning}</option>
            <option value="Moderate">{t.common.moderate}</option>
            <option value="Safe">{t.common.safe}</option>
            <option value="Offline">{t.common.offline}</option>
          </select>

          {/* District Filter Dropdown */}
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="h-8 rounded-md border border-portal-input bg-portal-input px-2.5 text-xs text-portal-text font-medium focus:outline-none focus:ring-1 focus:ring-portal-primary"
          >
            <option value="All Districts">{t.monitoring.allDistricts}</option>
            {MAHARASHTRA_DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>
                {tDistrict(d.name)}
              </option>
            ))}
          </select>

          {/* Log Reading Button */}
          <button
            onClick={onOpenLogModal}
            className="flex h-8 items-center gap-1.5 rounded-md bg-portal-primary hover:opacity-95 text-white px-3 text-xs font-semibold shadow-xs transition-all active:scale-[0.98]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.monitoring.logReadingBtn}</span>
          </button>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="rounded-xl border border-portal bg-portal-card shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-portal bg-portal-card-subtle text-[11px] font-bold text-portal-secondary uppercase tracking-wider">
                <th className="px-4 py-3">{t.monitoring.tableStationId}</th>
                <th className="px-4 py-3">{t.monitoring.tableStationName}</th>
                <th className="px-4 py-3">{t.monitoring.tableDistrict}</th>
                <th className="px-4 py-3">{t.monitoring.tableWaterLevel}</th>
                <th className="px-4 py-3">{t.monitoring.tableStatus}</th>
                <th className="px-4 py-3">{t.monitoring.tableLastUpdated}</th>
                <th className="px-4 py-3 text-right">{t.monitoring.tableActions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-portal">
              {paginatedStations.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-portal-secondary">
                    {t.monitoring.noStationsFound}
                  </td>
                </tr>
              ) : (
                paginatedStations.map((st) => {
                  const isCritical = st.status === 'critical';
                  const isSafe = st.status === 'safe';
                  const isModerate = st.status === 'moderate';
                  const isWarning = st.status === 'warning';

                  return (
                    <tr
                      key={st.id}
                      onClick={() => onSelectStation(st)}
                      className={`hover:bg-portal-hover/70 transition-colors cursor-pointer ${
                        isCritical ? 'bg-status-critical/5' : ''
                      }`}
                    >
                      {/* Station ID with Live Radio Icon */}
                      <td className="px-4 py-3 font-mono font-bold text-portal-text whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Radio className={`h-3.5 w-3.5 ${isCritical ? 'text-status-critical animate-pulse' : 'text-portal-secondary'}`} />
                          <span>{st.id}</span>
                        </div>
                      </td>

                      {/* Station Name */}
                      <td className="px-4 py-3 font-semibold text-portal-text whitespace-nowrap">
                        {st.name}
                      </td>

                      {/* District */}
                      <td className="px-4 py-3 text-portal-secondary whitespace-nowrap">
                        {tDistrict(st.district)}
                      </td>

                      {/* Water Level with meter unit */}
                      <td className="px-4 py-3 font-mono font-bold whitespace-nowrap">
                        <span className={isCritical ? 'text-status-critical' : isSafe ? 'text-status-safe' : 'text-portal-text'}>
                          {st.waterLevel.toFixed(1)} {t.common.mbgl}
                        </span>
                      </td>

                      {/* Status Pill Badge */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            isCritical
                              ? 'bg-status-critical/15 text-status-critical border border-status-critical/30'
                              : isSafe
                              ? 'bg-status-safe/15 text-status-safe border border-status-safe/30'
                              : isWarning
                              ? 'bg-status-warning/15 text-status-warning border border-status-warning/30'
                              : 'bg-status-moderate/15 text-status-moderate border border-status-moderate/30'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isCritical
                                ? 'bg-status-critical'
                                : isSafe
                                ? 'bg-status-safe'
                                : isWarning
                                ? 'bg-status-warning'
                                : 'bg-status-moderate'
                            }`}
                          />
                          {tStatus(st.status)}
                        </span>
                      </td>

                      {/* Last Updated */}
                      <td className="px-4 py-3 text-portal-secondary font-mono whitespace-nowrap">
                        {st.lastUpdated}
                      </td>

                      {/* Actions */}
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectStation(st);
                          }}
                          className="px-2 py-1 rounded text-[11px] font-semibold text-portal-primary hover:bg-portal-hover transition-colors"
                        >
                          {t.common.viewGraph}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-portal bg-portal-card-subtle text-xs text-portal-secondary">
          <div>
            {t.common.showing} <strong className="text-portal-text">{paginatedStations.length}</strong> {t.common.of}{' '}
            <strong className="text-portal-text">{filteredStations.length}</strong> {t.common.stations}
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="flex h-7 w-7 items-center justify-center rounded border border-portal bg-portal-card text-portal-text disabled:opacity-40 hover:bg-portal-hover"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="px-2 font-mono text-[11px] text-portal-text">
              {currentPage} / {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex h-7 w-7 items-center justify-center rounded border border-portal bg-portal-card text-portal-text disabled:opacity-40 hover:bg-portal-hover"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

