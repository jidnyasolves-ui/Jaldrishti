import React, { useState } from 'react';
import { 
  Radio, 
  AlertOctagon, 
  Droplets, 
  Database, 
  ArrowUpRight, 
  FileText, 
  Download, 
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';
import { StationData, DistrictInfo, NotificationItem, ReportItem } from '../../types';

interface DashboardViewProps {
  onNavigate: (view: string) => void;
  stations: StationData[];
  districts: DistrictInfo[];
  notifications: NotificationItem[];
  reports: ReportItem[];
  onOpenReportModal: () => void;
  onSelectStation: (station: StationData) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  stations,
  districts,
  notifications,
  reports,
  onOpenReportModal,
}) => {
  const { t, tDistrict, tStatus } = useTranslation();
  const [trendPeriod, setTrendPeriod] = useState<'Weekly' | 'Monthly'>('Weekly');
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [selectedMapDistrict, setSelectedMapDistrict] = useState<DistrictInfo>(districts[0]);

  const criticalCount = stations.filter((s) => s.status === 'critical').length;
  const activeSensors = stations.filter((s) => s.status !== 'offline').length;
  const avgLevel = (stations.reduce((acc, s) => acc + s.waterLevel, 0) / stations.length).toFixed(1);

  // 7 days trend data points (in meters bgl)
  const trendPoints = [
    { day: '8 May', level: 9.8 },
    { day: '9 May', level: 10.2 },
    { day: '10 May', level: 11.5 },
    { day: '11 May', level: 12.8 },
    { day: '12 May', level: 10.4 },
    { day: '13 May', level: 9.9 },
    { day: '14 May', level: 10.8 },
  ];

  // Rainfall 24h hourly distribution bars
  const rainfallHours = [
    { hour: '2h', val: 1.2 },
    { hour: '4h', val: 3.5 },
    { hour: '6h', val: 8.4 },
    { hour: '8h', val: 14.8 },
    { hour: '10h', val: 28.6 },
    { hour: '12h', val: 22.1 },
    { hour: '14h', val: 16.0 },
    { hour: '16h', val: 9.5 },
    { hour: '18h', val: 5.2 },
    { hour: '20h', val: 2.1 },
    { hour: '22h', val: 0.8 },
    { hour: '24h', val: 0.0 },
  ];

  return (
    <div className="space-y-5 pb-8">
      {/* 4 Main KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* KPI 1: Monitoring Stations */}
        <div 
          onClick={() => onNavigate('monitoring')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-portal-accent hover:shadow-xs cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold font-mono text-portal-text">158</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-portal-primary/10 text-portal-primary">
              <Database className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">{t.dashboard.kpiMonitoringTitle}</h4>
            <p className="text-[11px] text-portal-secondary">{t.dashboard.kpiMonitoringDesc}</p>
          </div>
        </div>

        {/* KPI 2: Critical Stations (Red Theme) */}
        <div 
          onClick={() => onNavigate('monitoring')}
          className="rounded-xl border border-status-critical/30 bg-portal-card p-4 transition-all hover:border-status-critical hover:shadow-xs cursor-pointer relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-status-critical">{criticalCount}</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-status-critical/15 text-status-critical">
              <AlertOctagon className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-2">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-status-critical animate-pulse" />
              <h4 className="text-xs font-bold text-status-critical">{t.dashboard.kpiCriticalTitle}</h4>
            </div>
            <p className="text-[11px] text-portal-secondary">{t.dashboard.kpiCriticalDesc}</p>
          </div>
        </div>

        {/* KPI 3: Average Water Level */}
        <div 
          onClick={() => onNavigate('forecast')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-portal-accent hover:shadow-xs cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-portal-text">{avgLevel}</span>
              <span className="text-xs font-bold text-portal-secondary">{t.common.mbgl}</span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-portal-accent/15 text-portal-primary">
              <Droplets className="h-4 w-4 fill-current" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">{t.dashboard.kpiWaterLevelTitle}</h4>
            <p className="text-[11px] text-portal-secondary">{t.dashboard.kpiWaterLevelDesc}</p>
          </div>
        </div>

        {/* KPI 4: Active Sensors */}
        <div 
          onClick={() => onNavigate('admin')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-portal-accent hover:shadow-xs cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-2xl sm:text-3xl font-extrabold font-mono text-portal-text">{activeSensors}</span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-status-safe/15 text-status-safe">
              <Radio className="h-4 w-4 animate-pulse" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">{t.dashboard.kpiActiveSensorsTitle}</h4>
            <p className="text-[11px] text-status-safe font-medium">{t.dashboard.kpiActiveSensorsDesc}</p>
          </div>
        </div>
      </div>

      {/* Main Grid: Left 2 Columns (Charts & Maps) + Right 1 Column (Alerts & Reports) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (8 cols): Trend Chart + Geospatial Map + Recharge + Forecast */}
        <div className="lg:col-span-8 space-y-5">
          {/* Row 1: Trend Curve & Live Telemetry Map */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Groundwater Level Trend (Last 7 Days) */}
            <div className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-portal">
                <div>
                  <h3 className="text-xs font-bold text-portal-text">{t.dashboard.trendTitle}</h3>
                  <p className="text-[11px] text-portal-secondary">{t.dashboard.trendSubtitle}</p>
                </div>
                <div className="flex items-center rounded-md border border-portal bg-portal-card-subtle p-0.5 text-[10px]">
                  <button
                    onClick={() => setTrendPeriod('Weekly')}
                    className={`px-2 py-0.5 rounded font-medium transition-colors ${
                      trendPeriod === 'Weekly' ? 'bg-portal-primary text-white font-semibold' : 'text-portal-secondary'
                    }`}
                  >
                    {t.dashboard.weekly}
                  </button>
                  <button
                    onClick={() => setTrendPeriod('Monthly')}
                    className={`px-2 py-0.5 rounded font-medium transition-colors ${
                      trendPeriod === 'Monthly' ? 'bg-portal-primary text-white font-semibold' : 'text-portal-secondary'
                    }`}
                  >
                    {t.dashboard.monthly}
                  </button>
                </div>
              </div>

              {/* Chart SVG */}
              <div className="relative mt-4 h-48 w-full">
                <svg viewBox="0 0 320 180" className="w-full h-full overflow-visible">
                  {/* Grid Lines */}
                  {[0, 40, 80, 120, 160].map((y, i) => (
                    <g key={y}>
                      <line x1="25" y1={y + 10} x2="310" y2={y + 10} stroke="var(--color-border)" strokeDasharray="3 3" strokeWidth="0.8" />
                      <text x="5" y={y + 13} className="fill-portal-secondary text-[8px] font-mono">
                        {16 - i * 4}m
                      </text>
                    </g>
                  ))}

                  {/* Smooth curved gradient area */}
                  <defs>
                    <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Curve Path: normalized values */}
                  <path
                    d="M 35,90 C 70,80 85,60 120,50 C 160,38 180,95 220,90 C 255,85 275,70 300,75 L 300,170 L 35,170 Z"
                    fill="url(#trendGradient)"
                  />
                  <path
                    d="M 35,90 C 70,80 85,60 120,50 C 160,38 180,95 220,90 C 255,85 275,70 300,75"
                    fill="none"
                    stroke="var(--color-primary)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* Data Points */}
                  {trendPoints.map((pt, idx) => {
                    const x = 35 + idx * 44;
                    const yValues = [90, 85, 60, 45, 95, 90, 75];
                    const y = yValues[idx];
                    const isHovered = hoveredDay === idx;

                    return (
                      <g key={pt.day} onMouseEnter={() => setHoveredDay(idx)} onMouseLeave={() => setHoveredDay(null)} className="cursor-pointer">
                        <circle
                          cx={x}
                          cy={y}
                          r={isHovered ? 6 : 4}
                          className="fill-portal-card stroke-portal-primary transition-all"
                          strokeWidth="2"
                        />
                        {isHovered && (
                          <g transform={`translate(${x - 24}, ${y - 25})`}>
                            <rect width="48" height="18" rx="4" className="fill-portal-dark" />
                            <text x="24" y="12" textAnchor="middle" className="fill-white text-[9px] font-mono font-bold">
                              {pt.level} m
                            </text>
                          </g>
                        )}
                        <text x={x} y="178" textAnchor="middle" className="fill-portal-secondary text-[8px]">
                          {pt.day.split(' ')[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* India / Maharashtra Groundwater Status (Live Telemetry Map) */}
            <div className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs">
              <div className="flex items-center justify-between pb-2 border-b border-portal">
                <div>
                  <h3 className="text-xs font-bold text-portal-text">{t.dashboard.mapTitle}</h3>
                  <p className="text-[11px] text-portal-secondary">{t.dashboard.mapSubtitle}</p>
                </div>
                <button
                  onClick={() => onNavigate('maharashtra-map')}
                  className="flex items-center gap-1 text-[11px] font-semibold text-portal-primary hover:underline"
                >
                  <span>{t.common.details}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>

              {/* Interactive Mini Map SVG */}
              <div className="relative mt-2 h-44 w-full rounded-lg bg-portal-card-subtle flex items-center justify-center overflow-hidden border border-portal/50">
                <svg viewBox="0 0 300 180" className="w-full h-full">
                  {/* Maharashtra boundary approximation */}
                  <path
                    d="M 50,60 L 110,35 L 210,25 L 270,55 L 250,135 L 200,165 L 115,165 L 65,145 L 35,100 Z"
                    className="fill-portal-primary/10 stroke-portal-primary/40"
                    strokeWidth="1.2"
                  />

                  {/* Interactive District Pins */}
                  {districts.map((dist) => {
                    const x = dist.coordinates[0] * 0.35 + 20;
                    const y = dist.coordinates[1] * 0.32 + 10;
                    const isSelected = selectedMapDistrict.name === dist.name;

                    const colorClass =
                      dist.status === 'safe'
                        ? 'fill-status-safe'
                        : dist.status === 'moderate'
                        ? 'fill-status-moderate'
                        : dist.status === 'warning'
                        ? 'fill-status-warning'
                        : 'fill-status-critical';

                    return (
                      <g
                        key={dist.name}
                        onClick={() => setSelectedMapDistrict(dist)}
                        className="cursor-pointer group"
                      >
                        {isSelected && <circle cx={x} cy={y} r="10" className={`${colorClass} opacity-30 animate-ping`} />}
                        <circle
                          cx={x}
                          cy={y}
                          r={isSelected ? 6 : 4.5}
                          className={`${colorClass} stroke-portal-card transition-transform group-hover:scale-125`}
                          strokeWidth="1.5"
                        />
                        <text
                          x={x}
                          y={y - 8}
                          textAnchor="middle"
                          className="fill-portal-text text-[7.5px] font-bold pointer-events-none drop-shadow-xs"
                        >
                          {tDistrict(dist.name)}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Selected District Quick Overlay Card */}
                {selectedMapDistrict && (
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-md bg-portal-card/95 backdrop-blur-xs border border-portal px-2.5 py-1 text-[11px] shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-portal-primary" />
                      <span className="font-bold text-portal-text">{tDistrict(selectedMapDistrict.name)}</span>
                      <span className="font-mono text-portal-secondary">({selectedMapDistrict.avgWaterLevel}m bgl)</span>
                    </div>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[10px] font-bold uppercase ${
                        selectedMapDistrict.status === 'safe'
                          ? 'bg-status-safe/20 text-status-safe'
                          : selectedMapDistrict.status === 'critical'
                          ? 'bg-status-critical/20 text-status-critical'
                          : 'bg-status-moderate/20 text-status-moderate'
                      }`}
                    >
                      {tStatus(selectedMapDistrict.status)}
                    </span>
                  </div>
                )}
              </div>

              {/* Status Legend */}
              <div className="flex items-center justify-between text-[10px] pt-2 text-portal-secondary">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-safe" /> {t.common.safe}</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-moderate" /> {t.common.moderate}</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-critical" /> {t.common.critical}</span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-status-offline" /> {t.common.offline}</span>
              </div>
            </div>
          </div>

          {/* Row 2: Recharge Analysis (Today) & Forecast Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Recharge Analysis (Today) */}
            <div 
              onClick={() => onNavigate('recharge')}
              className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs cursor-pointer hover:border-portal-accent transition-all group"
            >
              <div className="flex items-center justify-between pb-2 border-b border-portal">
                <div>
                  <h3 className="text-xs font-bold text-portal-text">{t.dashboard.rechargeTitle}</h3>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-[11px] text-portal-secondary">{t.dashboard.rainfall24h}:</span>
                    <span className="text-xs font-bold font-mono text-portal-primary">28.6 mm</span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-portal-secondary group-hover:text-portal-primary transition-colors" />
              </div>

              {/* 24h Rainfall Bars */}
              <div className="mt-3 flex items-end justify-between h-28 gap-1.5 pt-2">
                {rainfallHours.map((rh) => {
                  const heightPercent = Math.max((rh.val / 28.6) * 100, 6);
                  return (
                    <div key={rh.hour} className="flex-1 flex flex-col items-center gap-1 group/bar">
                      <div className="w-full bg-portal-card-subtle rounded-t flex items-end h-20 overflow-hidden">
                        <div
                          style={{ height: `${heightPercent}%` }}
                          className="w-full bg-portal-primary group-hover/bar:bg-portal-accent transition-all rounded-t"
                          title={`${rh.hour}: ${rh.val} mm`}
                        />
                      </div>
                      <span className="text-[8px] font-mono text-portal-secondary">{rh.hour}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Forecast Overview (Medium Risk in Next 7 Days) */}
            <div 
              onClick={() => onNavigate('forecast')}
              className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs cursor-pointer hover:border-portal-accent transition-all group flex flex-col justify-between"
            >
              <div className="flex items-center justify-between pb-2 border-b border-portal">
                <div>
                  <h3 className="text-xs font-bold text-portal-text">{t.dashboard.forecastOverview}</h3>
                  <div className="mt-1 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-status-warning/15 text-status-warning text-[11px] font-bold">
                    <span className="h-1.5 w-1.5 rounded-full bg-status-warning" />
                    {t.dashboard.mediumRisk7Days}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-portal-secondary group-hover:text-portal-primary transition-colors" />
              </div>

              {/* Risk Visual Curve */}
              <div className="my-2 py-2">
                <div className="relative h-16 w-full flex items-center justify-center">
                  <svg viewBox="0 0 200 60" className="w-full h-full">
                    <path
                      d="M 10,45 C 50,45 80,15 120,20 C 160,25 180,40 190,42"
                      fill="none"
                      stroke="var(--color-warning)"
                      strokeWidth="2.5"
                      strokeDasharray="4 2"
                    />
                    <line x1="10" y1="35" x2="190" y2="35" stroke="var(--color-critical)" strokeWidth="1" strokeDasharray="2 2" />
                    <text x="100" y="32" textAnchor="middle" className="fill-status-critical text-[8px] font-semibold">
                      {t.dashboard.criticalThreshold} 12.0m
                    </text>
                  </svg>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-portal text-xs">
                <span className="text-[11px] text-portal-secondary">{t.dashboard.thresholdLabel}: <strong className="text-portal-text">12.0m</strong></span>
                <span className="font-semibold text-portal-primary group-hover:underline flex items-center gap-0.5">
                  {t.common.details} <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Recent Alerts + Recent Reports */}
        <div className="lg:col-span-4 space-y-5">
          {/* Recent Alerts */}
          <div className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-portal">
              <div className="flex items-center gap-1.5">
                <AlertOctagon className="h-4 w-4 text-status-critical" />
                <h3 className="text-xs font-bold text-portal-text">{t.dashboard.recentAlerts}</h3>
              </div>
              <button
                onClick={() => onNavigate('notifications')}
                className="text-[11px] font-semibold text-portal-primary hover:underline"
              >
                {t.common.viewAll}
              </button>
            </div>

            <div className="divide-y divide-portal">
              {notifications.slice(0, 4).map((alert) => (
                <div
                  key={alert.id}
                  onClick={() => onNavigate('notifications')}
                  className="py-2.5 first:pt-2 last:pb-0 hover:bg-portal-hover/50 cursor-pointer rounded transition-colors px-1"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          alert.type === 'critical'
                            ? 'bg-status-critical'
                            : alert.type === 'warning'
                            ? 'bg-status-warning'
                            : 'bg-status-safe'
                        }`}
                      />
                      <span className={`font-semibold ${alert.type === 'critical' ? 'text-status-critical' : 'text-portal-text'}`}>
                        {alert.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-portal-secondary">{alert.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-portal-secondary mt-0.5 pl-3.5 line-clamp-1">{alert.station}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Reports */}
          <div className="rounded-xl border border-portal bg-portal-card p-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-portal">
              <div className="flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-portal-primary" />
                <h3 className="text-xs font-bold text-portal-text">{t.dashboard.recentReports}</h3>
              </div>
              <button
                onClick={() => onNavigate('reports')}
                className="text-[11px] font-semibold text-portal-primary hover:underline"
              >
                {t.common.viewAll}
              </button>
            </div>

            <div className="divide-y divide-portal">
              {reports.slice(0, 3).map((rep) => (
                <div
                  key={rep.id}
                  className="py-2.5 first:pt-2 last:pb-0 flex items-center justify-between gap-2"
                >
                  <div>
                    <h4 className="text-xs font-bold text-portal-text">{rep.title}</h4>
                    <p className="text-[10px] text-portal-secondary">{rep.date} • {rep.fileSize}</p>
                  </div>
                  <button
                    onClick={onOpenReportModal}
                    className="flex items-center gap-1 rounded border border-portal bg-portal-card-subtle px-2 py-1 text-[10px] font-semibold text-portal-text hover:bg-portal-primary hover:text-white transition-all shadow-2xs"
                  >
                    <Download className="h-3 w-3" />
                    <span>{t.dashboard.pdfDownload}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

