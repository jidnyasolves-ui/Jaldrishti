import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Download, 
  ThermometerSun,
  Droplets,
  Sprout
} from 'lucide-react';
import { SEVEN_DAY_FORECAST } from '../../data/groundwaterData';
import { useTranslation } from '../../i18n/LanguageContext';

interface ForecastRiskViewProps {
  onOpenReportModal: () => void;
}

export const ForecastRiskView: React.FC<ForecastRiskViewProps> = ({ onOpenReportModal }) => {
  const { t } = useTranslation();
  const [forecastHorizon, setForecastHorizon] = useState<'7-Day' | '30-Day'>('7-Day');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const forecastData = SEVEN_DAY_FORECAST;

  return (
    <div className="space-y-4 pb-8">
      {/* Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.forecast.title}</h2>
          <p className="text-xs text-portal-secondary">{t.forecast.subtitle}</p>
        </div>

        {/* Horizon Toggle */}
        <div className="flex items-center rounded-lg border border-portal bg-portal-card p-1 text-xs font-semibold">
          <button
            onClick={() => setForecastHorizon('7-Day')}
            className={`px-3 py-1 rounded transition-colors ${
              forecastHorizon === '7-Day' ? 'bg-portal-primary text-white font-bold' : 'text-portal-secondary hover:text-portal-text'
            }`}
          >
            {t.forecast.dayModel7}
          </button>
          <button
            onClick={() => setForecastHorizon('30-Day')}
            className={`px-3 py-1 rounded transition-colors ${
              forecastHorizon === '30-Day' ? 'bg-portal-primary text-white font-bold' : 'text-portal-secondary hover:text-portal-text'
            }`}
          >
            {t.forecast.seasonalModel30}
          </button>
        </div>
      </div>

      {/* Main Grid: Forecast Curve (Left) + Risk Summary (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: 7-Day Predictive Water Level Curve */}
        <div className="lg:col-span-8 rounded-xl border border-portal bg-portal-card p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-portal">
            <div>
              <h3 className="text-sm font-bold text-portal-text">{t.forecast.chartTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.forecast.chartSubtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-status-warning/15 text-status-warning text-xs font-bold border border-status-warning/30">
              <span className="h-1.5 w-1.5 rounded-full bg-status-warning" />
              {t.forecast.mediumRiskPill}
            </span>
          </div>

          {/* SVG ML Predictive Chart */}
          <div className="relative my-4 h-72 w-full">
            <svg viewBox="0 0 540 240" className="w-full h-full overflow-visible">
              {/* Horizontal Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 30 + i * 42;
                return (
                  <g key={i}>
                    <line x1="40" y1={y} x2="520" y2={y} stroke="var(--color-border)" strokeDasharray="3 3" strokeWidth="0.8" />
                    <text x="15" y={y + 3} className="fill-portal-secondary text-[10px] font-mono">
                      {8 + i * 2}m
                    </text>
                  </g>
                );
              })}

              {/* Critical Threshold line at 12m */}
              <line x1="40" y1="114" x2="520" y2="114" stroke="var(--color-warning)" strokeDasharray="5 3" strokeWidth="1.5" />
              <text x="450" y="108" className="fill-status-warning text-[9px] font-bold">
                {t.forecast.criticalThresholdLine}
              </text>

              {/* Confidence Band Polygon */}
              <polygon
                points="
                  60,89 130,95 200,99 270,103 340,101 410,97 480,93
                  480,121 410,123 340,127 270,129 200,123 130,117 60,111
                "
                className="fill-portal-primary/10"
              />

              {/* Forecast Sine Curve */}
              <path
                d="M 60,100 C 130,110 200,120 270,122 C 340,118 410,108 480,104"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Interactive Points */}
              {forecastData.map((pt, idx) => {
                const x = 60 + idx * 70;
                // y mapping
                const yValues = [100, 107, 112, 116, 114, 110, 106];
                const y = yValues[idx];
                const isHovered = hoveredIndex === idx;

                return (
                  <g
                    key={pt.day}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isHovered ? 7 : 5}
                      className="fill-portal-card stroke-portal-primary"
                      strokeWidth="2.5"
                    />
                    {isHovered && (
                      <g transform={`translate(${x - 35}, ${y - 32})`}>
                        <rect width="70" height="22" rx="4" className="fill-portal-dark shadow-md" />
                        <text x="35" y="14" textAnchor="middle" className="fill-white text-[10px] font-mono font-bold">
                          {pt.predictedLevel}m bgl
                        </text>
                      </g>
                    )}
                    <text x={x} y="215" textAnchor="middle" className="fill-portal-text text-[10px] font-bold">
                      {pt.day}
                    </text>
                    <text x={x} y="228" textAnchor="middle" className="fill-portal-secondary text-[8.5px]">
                      ({pt.dateStr})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-portal text-xs text-portal-secondary">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-6 rounded bg-portal-primary/20 border border-portal-primary/40 inline-block" />
              {t.forecast.confidenceBand}
            </span>
            <span className="font-mono text-portal-text">{t.forecast.lastUpdatedML}</span>
          </div>
        </div>

        {/* Right: Risk Summary Card */}
        <div className="lg:col-span-4 rounded-xl border border-portal bg-portal-card p-5 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="pb-3 border-b border-portal">
              <h3 className="text-sm font-bold text-portal-text">{t.forecast.riskSummaryTitle}</h3>
              <p className="text-xs text-portal-secondary">{t.forecast.riskSummarySubtitle}</p>
            </div>

            {/* Medium Risk Central Display */}
            <div className="rounded-xl border border-status-warning/30 bg-status-warning/10 p-5 text-center space-y-1.5">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-status-warning/20 text-status-warning">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h4 className="text-base font-extrabold text-portal-text">{t.forecast.riskLevelMedium}</h4>
              <p className="text-xs text-status-warning font-semibold">
                {t.forecast.riskDepletionText}
              </p>
            </div>

            {/* Key Risk Factors List */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-portal-secondary">
                {t.forecast.keyRiskFactors}
              </span>
              <div className="mt-2 divide-y divide-portal text-xs">
                <div className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-3.5 w-3.5 text-portal-secondary" />
                    <span className="text-portal-text font-medium">{t.forecast.factorLowRainfall}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-critical/15 text-status-critical">
                    {t.common.high}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2">
                    <Sprout className="h-3.5 w-3.5 text-portal-secondary" />
                    <span className="text-portal-text font-medium">{t.forecast.factorAgriPumping}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-warning/15 text-status-warning">
                    {t.common.medium}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2">
                    <ThermometerSun className="h-3.5 w-3.5 text-portal-secondary" />
                    <span className="text-portal-text font-medium">{t.forecast.factorRisingTemp}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-status-warning/15 text-status-warning">
                    {t.common.medium}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Export Risk Analysis Button */}
          <button
            onClick={onOpenReportModal}
            className="flex w-full items-center justify-center gap-2 rounded-md bg-portal-primary text-white py-2.5 text-xs font-semibold hover:opacity-95 shadow-xs transition-all active:scale-[0.99]"
          >
            <Download className="h-4 w-4" />
            <span>{t.forecast.exportAnalysisBtn}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

