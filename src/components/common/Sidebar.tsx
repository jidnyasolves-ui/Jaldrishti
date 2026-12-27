import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Map, 
  TrendingUp, 
  Droplets, 
  AlertTriangle,
  MessageSquareWarning, 
  FileText, 
  Bell, 
  Bot, 
  Settings, 
  ShieldCheck, 
  Download, 
  LogOut,
  Radio,
  Compass
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  unreadCount: number;
  onOpenReportModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  unreadCount,
  onOpenReportModal,
}) => {
  const { t } = useTranslation();

  const navItems = [
    { id: 'dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { id: 'monitoring', label: t.nav.monitoring, icon: Activity },
    { id: 'maharashtra-map', label: t.nav.maharashtraMap, icon: Map },
    { id: 'regional', label: t.nav.regional, icon: Compass },
    { id: 'forecast', label: t.nav.forecast, icon: TrendingUp },
    { id: 'recharge', label: t.nav.recharge, icon: Droplets },
    { id: 'critical-stations', label: t.nav.criticalStations, icon: AlertTriangle },
    { id: 'complaints', label: t.nav.complaints, icon: MessageSquareWarning },
    { id: 'notifications', label: t.nav.notifications, icon: Bell, badge: unreadCount || 12 },
    { id: 'reports', label: t.nav.reports, icon: FileText },
    { id: 'admin', label: t.nav.admin, icon: ShieldCheck },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col justify-between border-r border-portal-sidebar-border bg-portal-sidebar transition-colors duration-200 min-h-[calc(100vh-4rem)]">
      {/* Top Branding & Nav items */}
      <div className="p-3">
        {/* Portal Emblem / Brand */}
        <div 
          onClick={() => onNavigate('hero')}
          className="mb-4 flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-portal-card border border-portal cursor-pointer hover:border-portal-primary transition-all group shadow-2xs"
        >
          {/* Government Water Drop Emblem */}
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-portal-primary text-white shadow-xs group-hover:scale-105 transition-transform">
            <Droplets className="h-5 w-5 fill-current" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm text-portal-text tracking-tight">{t.nav.portalName}</span>
            </div>
            <p className="text-[10px] text-portal-secondary font-medium leading-tight">
              Maharashtra Groundwater Intelligence Portal
            </p>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`group flex w-full items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-portal-primary text-white shadow-xs font-bold'
                    : 'text-portal-text/80 hover:bg-portal-hover hover:text-portal-text'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-portal-secondary group-hover:text-portal-primary'}`} />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? 'bg-white text-portal-primary' : 'bg-portal-primary text-white'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions & Status */}
      <div className="p-3 border-t border-portal-sidebar-border space-y-3">
        {/* Download Report Button */}
        <button
          onClick={onOpenReportModal}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-portal-primary hover:bg-portal-primary/90 text-white px-3 py-2.5 text-xs font-bold shadow-xs transition-all active:scale-[0.99]"
        >
          <Download className="h-4 w-4" />
          <span>{t.nav.downloadReport}</span>
        </button>

        {/* Water Slogan Bottom Banner */}
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-portal-card-subtle border border-portal text-portal-primary">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-portal-primary text-white flex-shrink-0">
            <Droplets className="h-3.5 w-3.5 fill-current" />
          </div>
          <div className="text-[11px] leading-tight">
            <p className="font-bold text-portal-text">जल हे जीवन आहे</p>
            <p className="text-[10px] text-portal-secondary">Save Water, Secure Future</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
