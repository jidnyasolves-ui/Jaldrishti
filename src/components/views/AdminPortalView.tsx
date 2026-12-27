import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Radio, 
  Users, 
  Activity, 
  Database, 
  Key, 
  MessageSquareWarning, 
  ChevronRight, 
  X,
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface AdminPortalViewProps {
  onNavigate: (view: string) => void;
  onOpenLogModal: () => void;
  onOpenReportModal: () => void;
}

export const AdminPortalView: React.FC<AdminPortalViewProps> = ({
  onNavigate,
  onOpenLogModal,
  onOpenReportModal,
}) => {
  const { t } = useTranslation();
  const [activeAdminModal, setActiveAdminModal] = useState<string | null>(null);

  const adminModules = [
    {
      id: 'stations',
      title: t.admin.moduleStationsTitle,
      description: t.admin.moduleStationsDesc,
      icon: Radio,
      color: 'text-portal-primary',
      bg: 'bg-portal-primary/10',
      action: () => onOpenLogModal(),
    },
    {
      id: 'dispatch',
      title: t.admin.moduleDispatchTitle,
      description: t.admin.moduleDispatchDesc,
      icon: MessageSquareWarning,
      color: 'text-status-warning',
      bg: 'bg-status-warning/15',
      action: () => onNavigate('complaints'),
    },
    {
      id: 'users',
      title: t.admin.moduleUsersTitle,
      description: t.admin.moduleUsersDesc,
      icon: Users,
      color: 'text-portal-accent',
      bg: 'bg-portal-accent/15',
      action: () => setActiveAdminModal('users'),
    },
    {
      id: 'diagnostics',
      title: t.admin.moduleDiagnosticsTitle,
      description: t.admin.moduleDiagnosticsDesc,
      icon: Activity,
      color: 'text-status-safe',
      bg: 'bg-status-safe/15',
      action: () => setActiveAdminModal('diagnostics'),
    },
    {
      id: 'backups',
      title: t.admin.moduleBackupsTitle,
      description: t.admin.moduleBackupsDesc,
      icon: Database,
      color: 'text-portal-secondary',
      bg: 'bg-portal-card-subtle',
      action: () => onOpenReportModal(),
    },
    {
      id: 'api',
      title: t.admin.moduleApiTitle,
      description: t.admin.moduleApiDesc,
      icon: Key,
      color: 'text-status-critical',
      bg: 'bg-status-critical/15',
      action: () => setActiveAdminModal('api'),
    },
  ];

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-portal-primary text-white">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.admin.title}</h2>
        </div>
        <p className="text-xs text-portal-secondary mt-0.5">
          {t.admin.subtitle}
        </p>
      </div>

      {/* 6 Action Modules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {adminModules.map((mod) => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.id}
              onClick={mod.action}
              className="rounded-xl border border-portal bg-portal-card p-5 shadow-xs flex flex-col justify-between hover:border-portal-accent hover:shadow-md cursor-pointer transition-all group min-h-[160px]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${mod.bg} ${mod.color} group-hover:scale-105 transition-transform`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <ChevronRight className="h-4 w-4 text-portal-secondary group-hover:text-portal-primary group-hover:translate-x-1 transition-all" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-portal-text group-hover:text-portal-primary transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-portal-secondary mt-1 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Admin Submodal for Diagnostics & Users */}
      {activeAdminModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-xl border border-portal bg-portal-card p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-portal">
              <h3 className="text-sm font-bold text-portal-text capitalize">
                {activeAdminModal === 'users' && (t.admin.modalUsersTitle)}
                {activeAdminModal === 'diagnostics' && (t.admin.modalDiagTitle)}
                {activeAdminModal === 'api' && (t.admin.modalApiTitle)}
              </h3>
              <button
                onClick={() => setActiveAdminModal(null)}
                className="text-portal-secondary hover:text-portal-text cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {activeAdminModal === 'users' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg border border-portal bg-portal-card-subtle flex items-center justify-between">
                  <div>
                    <strong className="text-portal-text">Dr. V. K. Deshmukh</strong>
                    <p className="text-portal-secondary text-[11px]">Senior Hydrogeologist, GSDA</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-portal-primary text-white font-bold text-[10px]">ADMIN</span>
                </div>
                <div className="p-3 rounded-lg border border-portal bg-portal-card-subtle flex items-center justify-between">
                  <div>
                    <strong className="text-portal-text">S. R. Patil</strong>
                    <p className="text-portal-secondary text-[11px]">Field Telemetry Engineer, WRD</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-portal-card border border-portal text-portal-text font-bold text-[10px]">ANALYST</span>
                </div>
              </div>
            )}

            {activeAdminModal === 'diagnostics' && (
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center p-2 rounded bg-portal-card-subtle">
                  <span>{t.admin.batteryHealth}</span>
                  <strong className="text-status-safe font-mono">94.2%</strong>
                </div>
                <div className="flex justify-between items-center p-2 rounded bg-portal-card-subtle">
                  <span>{t.admin.solarYield}</span>
                  <strong className="text-portal-text font-mono">18.4V Peak</strong>
                </div>
                <div className="flex justify-between items-center p-2 rounded bg-portal-card-subtle">
                  <span>{t.admin.packetLatency}</span>
                  <strong className="text-status-safe font-mono">142 ms</strong>
                </div>
              </div>
            )}

            {activeAdminModal === 'api' && (
              <div className="space-y-3 text-xs">
                <p className="text-portal-secondary">
                  {t.admin.apiStatusConfig}
                </p>
                <div className="p-2.5 rounded bg-portal-card-subtle font-mono text-[11px] text-portal-text border border-portal">
                  {t.admin.apiStatusReady}
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveAdminModal(null)}
                className="px-4 py-1.5 rounded bg-portal-primary text-white text-xs font-semibold hover:opacity-95 cursor-pointer active:scale-95"
              >
                {t.admin.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

