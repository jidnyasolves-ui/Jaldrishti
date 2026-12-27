import React, { useState } from 'react';
import { 
  CheckCheck, 
  AlertOctagon, 
  Droplets, 
  Wrench, 
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { NotificationItem } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';

interface NotificationsViewProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onSelectStationName: (stationName: string) => void;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({
  notifications,
  onMarkAllRead,
}) => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'All' | 'Unread' | 'Critical'>('All');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filtered = notifications.filter((n) => {
    if (filter === 'Unread') return !n.read;
    if (filter === 'Critical') return n.type === 'critical';
    return true;
  });

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'critical':
        return <AlertOctagon className="h-5 w-5 text-status-critical" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-status-warning" />;
      case 'maintenance':
        return <Wrench className="h-5 w-5 text-portal-secondary" />;
      case 'info':
      default:
        return <Droplets className="h-5 w-5 text-portal-primary" />;
    }
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.notifications.title}</h2>
          <p className="text-xs text-portal-secondary">{t.notifications.subtitle}</p>
        </div>
        <button
          onClick={onMarkAllRead}
          className="flex items-center gap-1.5 rounded-md border border-portal bg-portal-card px-3 py-1.5 text-xs font-semibold text-portal-text hover:bg-portal-hover transition-colors active:scale-[0.98]"
        >
          <CheckCheck className="h-4 w-4 text-portal-primary" />
          <span>{t.notifications.markAllReadBtn}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setFilter('All')}
          className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
            filter === 'All'
              ? 'bg-status-critical text-white'
              : 'bg-portal-card border border-portal text-portal-secondary hover:text-portal-text'
          }`}
        >
          <span>{t.notifications.allTab}</span>
          <span className="rounded-full bg-white/20 px-1.5 py-0.2 text-[10px] font-mono">
            {notifications.length}
          </span>
        </button>

        <button
          onClick={() => setFilter('Unread')}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
            filter === 'Unread'
              ? 'bg-portal-primary text-white'
              : 'bg-portal-card border border-portal text-portal-secondary hover:text-portal-text'
          }`}
        >
          {t.notifications.unreadTab} ({unreadCount})
        </button>

        <button
          onClick={() => setFilter('Critical')}
          className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
            filter === 'Critical'
              ? 'bg-status-critical text-white'
              : 'bg-portal-card border border-portal text-portal-secondary hover:text-portal-text'
          }`}
        >
          {t.notifications.criticalTab}
        </button>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const isCritical = item.type === 'critical';
          const isWarning = item.type === 'warning';

          return (
            <div
              key={item.id}
              className={`rounded-xl border p-4 shadow-xs flex items-center justify-between gap-4 transition-all ${
                isCritical
                  ? 'border-status-critical/40 bg-status-critical/5'
                  : isWarning
                  ? 'border-status-warning/40 bg-status-warning/5'
                  : 'border-portal bg-portal-card'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isCritical
                      ? 'bg-status-critical/15'
                      : isWarning
                      ? 'bg-status-warning/15'
                      : 'bg-portal-primary/10'
                  }`}
                >
                  {getIcon(item.type)}
                </div>
                <div>
                  <h4
                    className={`text-sm font-bold ${
                      isCritical
                        ? 'text-status-critical'
                        : isWarning
                        ? 'text-status-warning'
                        : 'text-portal-text'
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p className="text-xs text-portal-secondary mt-0.5">{item.station}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-portal-secondary whitespace-nowrap">
                <Clock className="h-3.5 w-3.5" />
                <span>{item.timestamp}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

