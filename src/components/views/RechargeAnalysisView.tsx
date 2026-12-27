import React from 'react';
import { Download } from 'lucide-react';
import { HOURLY_RAINFALL_24H } from '../../data/groundwaterData';
import { useTranslation } from '../../i18n/LanguageContext';

interface RechargeAnalysisViewProps {
  onOpenReportModal: () => void;
}

export const RechargeAnalysisView: React.FC<RechargeAnalysisViewProps> = ({ onOpenReportModal }) => {
  const { t } = useTranslation();
  const data = HOURLY_RAINFALL_24H;

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.recharge.title}</h2>
        <p className="text-xs text-portal-secondary">{t.recharge.subtitle}</p>
      </div>

      {/* Main Grid: Telemetry Dual Chart (Left) + Recharge Metrics (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Rainfall vs Groundwater Level (24h Telemetry) */}
        <div className="lg:col-span-8 rounded-xl border border-portal bg-portal-card p-5 shadow-xs flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-portal">
            <div>
              <h3 className="text-sm font-bold text-portal-text">{t.recharge.chartTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.recharge.chartSubtitle}</p>
            </div>
            <div className="flex items-baseline gap-1.5 px-3 py-1 rounded-md bg-portal-card-subtle border border-portal">
              <span className="text-xs text-portal-secondary font-medium">{t.recharge.totalRainfall}:</span>
              <span className="text-sm font-extrabold font-mono text-portal-primary">28.6 {t.common.mm}</span>
            </div>
          </div>

          {/* Dual Bar + Line Chart */}
          <div className="relative my-4 h-72 w-full">
            <svg viewBox="0 0 540 240" className="w-full h-full overflow-visible">
              {/* Horizontal Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 30 + i * 40;
                return (
                  <g key={i}>
                    <line x1="45" y1={y} x2="500" y2={y} stroke="var(--color-border)" strokeDasharray="3 3" strokeWidth="0.8" />
                    {/* Left Axis: Rainfall mm */}
                    <text x="15" y={y + 4} className="fill-portal-secondary text-[9px] font-mono">
                      {30 - i * 7.5}mm
                    </text>
                  </g>
                );
              })}

              {/* Rainfall Bars */}
              {data.map((item, idx) => {
                const x = 55 + idx * 37;
                const barHeight = (item.rainfall / 30) * 160;
                const barY = 190 - barHeight;

                return (
                  <g key={item.hour} className="group cursor-pointer">
                    <rect
                      x={x}
                      y={barY}
                      width="18"
                      height={Math.max(barHeight, 2)}
                      rx="3"
                      className="fill-portal-primary hover:fill-portal-accent transition-colors"
                    />
                    <text
                      x={x + 9}
                      y="215"
                      textAnchor="middle"
                      className="fill-portal-secondary text-[9px] font-mono"
                    >
                      {item.hour}
                    </text>
                  </g>
                );
              })}

              {/* Water Level Overlay Trend Line */}
              <path
                d="M 64,130 C 138,130 212,120 286,100 C 360,95 434,90 471,90"
                fill="none"
                stroke="var(--color-accent)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Line Point Circles */}
              {[
                { x: 64, y: 130 },
                { x: 138, y: 130 },
                { x: 212, y: 120 },
                { x: 286, y: 100 },
                { x: 360, y: 95 },
                { x: 434, y: 90 },
                { x: 471, y: 90 },
              ].map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="4"
                  className="fill-portal-card stroke-portal-accent"
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>

          {/* Chart Legend */}
          <div className="flex items-center justify-center gap-6 pt-3 border-t border-portal text-xs text-portal-secondary">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-portal-primary inline-block" />
              <strong className="text-portal-text">{t.recharge.legendRainfall}</strong>
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-6 rounded bg-portal-accent inline-block" />
              <strong className="text-portal-text">{t.recharge.legendWaterLevel}</strong>
            </span>
          </div>
        </div>

        {/* Right: Aquifer Recharge Metrics Card */}
        <div className="lg:col-span-4 rounded-xl border border-portal bg-portal-card p-5 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="pb-3 border-b border-portal">
              <h3 className="text-sm font-bold text-portal-text">{t.recharge.metricsTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.recharge.metricsSubtitle}</p>
            </div>

            {/* Metric 1: Estimated Infiltration Rate */}
            <div className="rounded-xl border border-portal bg-portal-card-subtle p-4 space-y-1">
              <span className="text-[11px] font-semibold text-portal-secondary">{t.recharge.infiltrationRateTitle}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold font-mono text-portal-text">3.4</span>
                <span className="text-xs font-bold text-portal-secondary">{t.common.mmhr}</span>
              </div>
              <p className="text-[10px] text-status-safe font-medium">{t.recharge.infiltrationRateDesc}</p>
            </div>

            {/* Metric 2: Artificial Recharge Shaft Yield */}
            <div className="rounded-xl border border-portal bg-portal-card-subtle p-4 space-y-1">
              <span className="text-[11px] font-semibold text-portal-secondary">{t.recharge.shaftYieldTitle}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold font-mono text-portal-text">1,240</span>
                <span className="text-xs font-bold text-portal-secondary">{t.common.m3day}</span>
              </div>
              <p className="text-[10px] text-portal-secondary">{t.recharge.shaftYieldDesc}</p>
            </div>

            {/* Metric 3: Specific Yield Efficiency */}
            <div className="rounded-xl border border-portal bg-portal-card-subtle p-4 space-y-1">
              <span className="text-[11px] font-semibold text-portal-secondary">{t.recharge.specificYieldTitle}</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold font-mono text-status-safe">82.4%</span>
              </div>
              <div className="w-full bg-portal-border h-1.5 rounded-full overflow-hidden mt-1">
                <div className="bg-status-safe h-full rounded-full" style={{ width: '82.4%' }} />
              </div>
            </div>
          </div>

          {/* Download Recharge Report Button */}
          <button
            onClick={onOpenReportModal}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-portal-primary text-white py-2.5 text-xs font-semibold hover:opacity-95 shadow-xs transition-all active:scale-[0.99]"
          >
            <Download className="h-4 w-4" />
            <span>{t.recharge.downloadReportBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

