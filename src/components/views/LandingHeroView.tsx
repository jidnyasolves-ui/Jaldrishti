import React from 'react';
import { 
  Droplets, 
  ArrowRight, 
  Play, 
  Activity, 
  AlertOctagon, 
  Radio, 
  Shield, 
  TrendingUp, 
  ChevronRight,
  Database,
  BarChart3,
  MapPin
} from 'lucide-react';
import { StationData } from '../../types';

interface LandingHeroViewProps {
  onNavigate: (view: string) => void;
  stations: StationData[];
}

export const LandingHeroView: React.FC<LandingHeroViewProps> = ({ onNavigate, stations }) => {
  const criticalCount = stations.filter(s => s.status === 'critical').length;
  const activeCount = stations.filter(s => s.status !== 'offline').length;
  const avgLevel = (stations.reduce((acc, s) => acc + s.waterLevel, 0) / stations.length).toFixed(1);

  return (
    <div className="space-y-6 pb-8">
      {/* Top Banner / Hero Card */}
      <div className="relative overflow-hidden rounded-2xl border border-portal bg-portal-card p-6 md:p-10 shadow-lg">
        {/* Subtle decorative background water rings */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-portal-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-1/3 h-64 w-64 rounded-full bg-portal-accent/10 blur-2xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-7 space-y-5">
            {/* Live Telemetry Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-portal bg-portal-card-subtle px-3 py-1 text-xs font-semibold text-portal-text">
              <span className="flex h-2 w-2 rounded-full bg-status-safe animate-ping" />
              <Radio className="h-3.5 w-3.5 text-portal-primary" />
              <span>Government of Maharashtra • Live DWLR Telemetry Network</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-portal-text leading-[1.15]">
              Real-time Groundwater Resource Evaluation <span className="text-portal-primary">using DWLR Data</span>
            </h1>

            {/* Description */}
            <p className="text-sm sm:text-base text-portal-secondary leading-relaxed max-w-2xl">
              An intelligent groundwater monitoring platform for sustainable water resource management, automated depletion alerts, and data-driven decision making across Maharashtra.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('dashboard')}
                className="flex items-center gap-2 rounded-lg bg-portal-primary px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-md hover:opacity-95 transition-all group"
              >
                <span>Explore Dashboard</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('monitoring')}
                className="flex items-center gap-2 rounded-lg border border-portal bg-portal-card px-5 py-3 text-xs sm:text-sm font-semibold text-portal-text hover:bg-portal-hover transition-all"
              >
                <Play className="h-3.5 w-3.5 fill-current text-portal-accent" />
                <span>Live Monitoring</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Visual Map Preview */}
          <div className="lg:col-span-5">
            <div className="relative rounded-xl border border-portal bg-portal-card-subtle p-5 shadow-inner">
              <div className="flex items-center justify-between pb-3 border-b border-portal">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-portal-primary" />
                  <span className="text-xs font-bold text-portal-text">Geospatial Aquifer Network</span>
                </div>
                <span className="text-[11px] font-mono text-portal-secondary">36 Districts Active</span>
              </div>

              {/* Graphical Network Visualization */}
              <div className="relative h-56 w-full flex items-center justify-center my-2">
                <svg viewBox="0 0 300 200" className="w-full h-full">
                  {/* Subtle polygon contours of Maharashtra */}
                  <path
                    d="M 60,70 L 110,40 L 220,30 L 280,60 L 260,140 L 210,180 L 120,180 L 70,160 L 40,110 Z"
                    className="fill-portal-primary/10 stroke-portal-primary/30"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                  {/* District connection lines */}
                  <line x1="90" y1="110" x2="130" y2="80" stroke="var(--color-border)" strokeWidth="1" />
                  <line x1="130" y1="80" x2="180" y2="60" stroke="var(--color-border)" strokeWidth="1" />
                  <line x1="130" y1="80" x2="150" y2="130" stroke="var(--color-border)" strokeWidth="1" />
                  <line x1="150" y1="130" x2="220" y2="120" stroke="var(--color-border)" strokeWidth="1" />
                  <line x1="150" y1="130" x2="120" y2="160" stroke="var(--color-border)" strokeWidth="1" />

                  {/* Pulsing Nodes */}
                  <g transform="translate(90,110)">
                    <circle r="10" className="fill-status-safe/20 animate-ping" />
                    <circle r="5" className="fill-status-safe stroke-white" strokeWidth="1.5" />
                    <text x="8" y="3" className="fill-portal-text text-[9px] font-semibold">Pune (9.4m)</text>
                  </g>
                  <g transform="translate(130,80)">
                    <circle r="12" className="fill-status-critical/20 animate-ping" />
                    <circle r="6" className="fill-status-critical stroke-white" strokeWidth="1.5" />
                    <text x="9" y="3" className="fill-status-critical text-[9px] font-bold">Jalgaon (15.4m)</text>
                  </g>
                  <g transform="translate(180,60)">
                    <circle r="8" className="fill-status-warning/20" />
                    <circle r="5" className="fill-status-warning stroke-white" strokeWidth="1.5" />
                    <text x="8" y="3" className="fill-portal-text text-[9px] font-medium">Nagpur (9.8m)</text>
                  </g>
                  <g transform="translate(150,130)">
                    <circle r="10" className="fill-status-critical/20 animate-ping" />
                    <circle r="5" className="fill-status-critical stroke-white" strokeWidth="1.5" />
                    <text x="8" y="3" className="fill-status-critical text-[9px] font-bold">Solapur (16.2m)</text>
                  </g>
                  <g transform="translate(120,160)">
                    <circle r="7" className="fill-status-safe/20" />
                    <circle r="5" className="fill-status-safe stroke-white" strokeWidth="1.5" />
                    <text x="8" y="3" className="fill-portal-text text-[9px] font-medium">Kolhapur (7.2m)</text>
                  </g>
                </svg>
              </div>

              {/* Status Mini Legend */}
              <div className="flex items-center justify-between text-[11px] pt-2 border-t border-portal text-portal-secondary">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-status-safe" /> Safe Zone</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-status-warning" /> Semi-Critical</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-status-critical" /> Over-Exploited</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Bottom KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Monitoring Stations */}
        <div 
          onClick={() => onNavigate('monitoring')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-portal-accent hover:shadow-md cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-3xl font-extrabold font-mono text-portal-text">158</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-portal-primary/10 text-portal-primary group-hover:scale-110 transition-transform">
              <Database className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">Monitoring Stations</h4>
            <p className="text-[11px] text-portal-secondary">Active Telemetry Across Maharashtra</p>
          </div>
        </div>

        {/* KPI 2: Critical Stations */}
        <div 
          onClick={() => onNavigate('monitoring')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-status-critical hover:shadow-md cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold font-mono text-status-critical">{criticalCount || 12}</span>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-status-critical/15 text-status-critical group-hover:scale-110 transition-transform">
              <AlertOctagon className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">Critical Stations</h4>
            <p className="text-[11px] text-status-critical font-medium">Require Immediate Attention</p>
          </div>
        </div>

        {/* KPI 3: Average Water Level */}
        <div 
          onClick={() => onNavigate('forecast')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-portal-accent hover:shadow-md cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold font-mono text-portal-text">{avgLevel}</span>
              <span className="text-xs font-bold text-portal-secondary">m bgl</span>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-portal-accent/15 text-portal-primary group-hover:scale-110 transition-transform">
              <Droplets className="h-5 w-5 fill-current" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">Average Water Level</h4>
            <p className="text-[11px] text-portal-secondary">Recorded Today Across Basins</p>
          </div>
        </div>

        {/* KPI 4: Active Sensors */}
        <div 
          onClick={() => onNavigate('admin')}
          className="rounded-xl border border-portal bg-portal-card p-4 transition-all hover:border-portal-accent hover:shadow-md cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <span className="text-3xl font-extrabold font-mono text-portal-text">{activeCount || 142}</span>
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-status-safe/15 text-status-safe group-hover:scale-110 transition-transform">
              <Radio className="h-5 w-5 animate-pulse" />
            </div>
          </div>
          <div className="mt-2">
            <h4 className="text-xs font-bold text-portal-text">Active Sensors</h4>
            <p className="text-[11px] text-status-safe font-medium">96.8% Online Telemetry Health</p>
          </div>
        </div>
      </div>

      {/* Quick Access Modules Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
        <div 
          onClick={() => onNavigate('regional')}
          className="rounded-xl border border-portal bg-portal-card p-5 cursor-pointer hover:border-portal-accent transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-portal-primary/10 text-portal-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-portal-text group-hover:text-portal-primary transition-colors">
                Regional Groundwater Status
              </h4>
              <p className="text-xs text-portal-secondary">Taluka & village aquifer vulnerability mapping</p>
            </div>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('forecast')}
          className="rounded-xl border border-portal bg-portal-card p-5 cursor-pointer hover:border-portal-accent transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-portal-accent/20 text-portal-primary">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-portal-text group-hover:text-portal-primary transition-colors">
                7-Day Predictive ML Forecast
              </h4>
              <p className="text-xs text-portal-secondary">Simulate water table curve with monsoon metrics</p>
            </div>
          </div>
        </div>

        <div 
          onClick={() => onNavigate('recharge')}
          className="rounded-xl border border-portal bg-portal-card p-5 cursor-pointer hover:border-portal-accent transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-safe/15 text-status-safe">
              <BarChart3 className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-portal-text group-hover:text-portal-primary transition-colors">
                Recharge & Infiltration Analysis
              </h4>
              <p className="text-xs text-portal-secondary">24h rainfall vs aquifer response evaluation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
