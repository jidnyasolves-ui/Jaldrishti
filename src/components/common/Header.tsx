import React, { useState } from 'react';
import { 
  Sun, 
  Moon, 
  Search, 
  MapPin, 
  Bell, 
  Radio, 
  Globe, 
  User, 
  ChevronDown,
  X,
  AlertTriangle
} from 'lucide-react';
import { useTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../i18n/LanguageContext';
import { NotificationItem } from '../../types';
import { Language } from '../../i18n/types';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  selectedDistrict: string;
  onSelectDistrict: (district: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  notifications: NotificationItem[];
  onOpenReportModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  selectedDistrict,
  onSelectDistrict,
  searchQuery,
  onSearchChange,
  notifications,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t, tDistrict } = useTranslation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showDistMenu, setShowDistMenu] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const districtOptions = [
    'All',
    'Mumbai City',
    'Mumbai Suburban',
    'Thane',
    'Palghar',
    'Raigad',
    'Ratnagiri',
    'Sindhudurg',
    'Nashik',
    'Dhule',
    'Nandurbar',
    'Jalgaon',
    'Ahilyanagar',
    'Pune',
    'Satara',
    'Sangli',
    'Kolhapur',
    'Solapur',
    'Chhatrapati Sambhajinagar',
    'Jalna',
    'Beed',
    'Dharashiv',
    'Latur',
    'Nanded',
    'Parbhani',
    'Hingoli',
    'Amravati',
    'Akola',
    'Buldhana',
    'Washim',
    'Yavatmal',
    'Nagpur',
    'Wardha',
    'Bhandara',
    'Gondia',
    'Chandrapur',
    'Gadchiroli',
  ];

  const getPageTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return { title: t.nav.dashboard, subtitle: t.hero.subtitle };
      case 'monitoring':
        return { title: t.nav.monitoring, subtitle: t.monitoring.subtitle };
      case 'maharashtra-map':
        return { title: t.nav.maharashtraMap, subtitle: 'Real-time Maharashtra GIS and DWLR station telemetry map' };
      case 'regional':
        return { title: t.nav.regional, subtitle: t.regional.subtitle };
      case 'critical-stations':
        return { title: t.nav.criticalStations, subtitle: 'High-risk & critical depletion monitoring stations' };
      case 'forecast':
        return { title: t.nav.forecast, subtitle: t.forecast.subtitle };
      case 'recharge':
        return { title: t.nav.recharge, subtitle: t.recharge.subtitle };
      case 'complaints':
        return { title: t.nav.complaints, subtitle: t.complaints.subtitle };
      case 'reports':
        return { title: t.nav.reports, subtitle: t.reports.subtitle };
      case 'notifications':
        return { title: t.nav.notifications, subtitle: t.notifications.subtitle };
      case 'ai-assistant':
        return { title: t.nav.aiAssistant, subtitle: t.aiAssistant.subtitle };
      case 'settings':
        return { title: t.nav.settings, subtitle: t.settings.subtitle };
      case 'admin':
        return { title: t.nav.admin, subtitle: t.admin.subtitle };
      case 'hero':
        return { title: t.nav.portalName, subtitle: t.nav.subTitle };
      default:
        return { title: t.nav.portalName, subtitle: t.nav.subTitle };
    }
  };

  const { title, subtitle } = getPageTitle();

  const handleLangSelect = (lang: Language) => {
    setLanguage(lang);
    setShowLangMenu(false);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b px-4 lg:px-6 bg-portal-sidebar border-portal transition-colors duration-200 shadow-xs">
      {/* Left: View title & Breadcrumb Context */}
      <div className="flex items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            {currentView === 'maharashtra-map' ? (
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="text-portal-secondary hover:text-portal-primary transition-colors"
                >
                  Dashboard
                </button>
                <span className="text-portal-secondary/70">&gt;</span>
                <span className="font-bold text-portal-text">Maharashtra Map</span>
              </div>
            ) : (
              <h1 className="text-lg font-bold tracking-tight text-portal-text">
                {title}
              </h1>
            )}
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded-full bg-portal-card-subtle text-portal-secondary border border-portal">
              <span className="h-1.5 w-1.5 rounded-full bg-status-safe animate-pulse" />
              {t.nav.dwlrLive}
            </span>
          </div>
          {currentView !== 'maharashtra-map' && (
            <p className="hidden md:block text-xs text-portal-secondary -mt-0.5 max-w-xl truncate">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Center/Right: Search, District quick filter, Live Date */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Bar */}
        <div className="relative hidden md:block w-48 lg:w-64">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-portal-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.nav.searchPlaceholder}
            className="h-8 w-full rounded-md border border-portal-input bg-portal-input pl-8 pr-3 text-xs text-portal-text placeholder:text-portal-secondary/70 focus:outline-none focus:ring-1 focus:ring-portal-primary transition-colors"
          />
          {searchQuery && (
            <button 
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-portal-secondary hover:text-portal-text"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Location Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDistMenu(!showDistMenu)}
            className="flex h-8 items-center gap-1.5 rounded-md border border-portal bg-portal-card px-2.5 text-xs font-medium text-portal-text hover:bg-portal-hover transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 text-portal-accent" />
            <span className="max-w-[100px] truncate">
              {selectedDistrict === 'All' || selectedDistrict === 'Statewide (Maharashtra)' 
                ? t.nav.statewideMH 
                : tDistrict(selectedDistrict)}
            </span>
            <ChevronDown className="h-3 w-3 text-portal-secondary opacity-70" />
          </button>

          {showDistMenu && (
            <div className="absolute right-0 top-9 z-50 w-56 rounded-md border border-portal bg-portal-card p-1 shadow-lg">
              <div className="px-2 py-1 text-[11px] font-semibold text-portal-secondary uppercase tracking-wider">
                {t.nav.selectTelemetryDistrict}
              </div>
              <div className="max-h-56 overflow-y-auto py-1">
                {districtOptions.map((dist) => (
                  <button
                    key={dist}
                    onClick={() => {
                      onSelectDistrict(dist);
                      setShowDistMenu(false);
                    }}
                    className={`w-full text-left px-2 py-1.5 text-xs rounded transition-colors ${
                      selectedDistrict === dist
                        ? 'bg-portal-primary text-white font-medium'
                        : 'text-portal-text hover:bg-portal-hover'
                    }`}
                  >
                    {dist === 'All' ? t.nav.allDistricts : tDistrict(dist)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Date / Live Clock Badge */}
        <div className="hidden xl:flex items-center gap-1.5 rounded-md border border-portal bg-portal-card-subtle px-2.5 py-1 text-xs text-portal-secondary">
          <Radio className="h-3 w-3 text-status-safe animate-pulse" />
          <span className="font-mono font-medium text-portal-text">{t.nav.liveBadge} • 2025</span>
        </div>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex h-8 items-center gap-1.5 rounded-md border border-portal bg-portal-card px-2.5 text-xs font-semibold text-portal-text hover:bg-portal-hover transition-colors"
            title="Switch Language (English / मराठी / हिंदी)"
          >
            <Globe className="h-3.5 w-3.5 text-portal-primary" />
            <span className="font-bold">
              {language === 'en' ? 'English' : language === 'mr' ? 'मराठी' : 'हिंदी'}
            </span>
            <ChevronDown className="h-3 w-3 text-portal-secondary opacity-70" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 top-9 z-50 w-36 rounded-md border border-portal bg-portal-card p-1 shadow-lg text-xs">
              <button
                onClick={() => handleLangSelect('en')}
                className={`w-full text-left px-2.5 py-1.5 rounded font-medium ${language === 'en' ? 'bg-portal-primary text-white font-bold' : 'text-portal-text hover:bg-portal-hover'}`}
              >
                English (EN)
              </button>
              <button
                onClick={() => handleLangSelect('mr')}
                className={`w-full text-left px-2.5 py-1.5 rounded font-medium ${language === 'mr' ? 'bg-portal-primary text-white font-bold' : 'text-portal-text hover:bg-portal-hover'}`}
              >
                मराठी (MR)
              </button>
              <button
                onClick={() => handleLangSelect('hi')}
                className={`w-full text-left px-2.5 py-1.5 rounded font-medium ${language === 'hi' ? 'bg-portal-primary text-white font-bold' : 'text-portal-text hover:bg-portal-hover'}`}
              >
                हिंदी (HI)
              </button>
            </div>
          )}
        </div>

        {/* Instant Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle light and dark mode"
          title={theme === 'dark' ? t.settings.lightModeTitle : t.settings.darkModeTitle}
          className="relative flex h-8 w-8 items-center justify-center rounded-md border border-portal bg-portal-card text-portal-text hover:bg-portal-hover transition-all duration-200 focus:outline-none"
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-status-moderate transition-transform duration-200 rotate-0 hover:rotate-45" />
          ) : (
            <Moon className="h-4 w-4 text-portal-primary transition-transform duration-200 rotate-0 hover:-rotate-12" />
          )}
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative flex h-8 w-8 items-center justify-center rounded-md border border-portal bg-portal-card text-portal-text hover:bg-portal-hover transition-colors"
            title={t.notifications.title}
          >
            <Bell className="h-4 w-4 text-portal-text" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-status-critical px-1 text-[10px] font-bold text-white shadow-xs">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-9 z-50 w-80 rounded-md border border-portal bg-portal-card shadow-xl">
              <div className="flex items-center justify-between border-b border-portal p-3">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4 text-status-warning" />
                  <span className="text-xs font-bold text-portal-text">{t.notifications.title}</span>
                </div>
                <button
                  onClick={() => {
                    onNavigate('notifications');
                    setShowNotifications(false);
                  }}
                  className="text-[11px] font-semibold text-portal-primary hover:underline"
                >
                  {t.common.viewAll}
                </button>
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-portal">
                {notifications.slice(0, 4).map((notif) => (
                  <div 
                    key={notif.id} 
                    className="p-2.5 hover:bg-portal-hover cursor-pointer transition-colors"
                    onClick={() => {
                      onNavigate('notifications');
                      setShowNotifications(false);
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-portal-text">
                      <span className={notif.type === 'critical' ? 'text-status-critical' : 'text-portal-text'}>
                        {notif.title}
                      </span>
                      <span className="text-[10px] text-portal-secondary font-mono">{notif.timestamp}</span>
                    </div>
                    <p className="text-[11px] text-portal-secondary mt-0.5 line-clamp-1">{notif.station}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User / Officer Profile */}
        <div 
          onClick={() => onNavigate('admin')}
          className="hidden sm:flex items-center gap-2 rounded-md border border-portal bg-portal-card px-2.5 py-1 text-xs cursor-pointer hover:bg-portal-hover transition-colors"
          title={t.nav.adminRole}
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-portal-primary text-white font-bold text-[11px]">
            <User className="h-3.5 w-3.5" />
          </div>
          <div className="text-left hidden lg:block">
            <div className="font-semibold text-portal-text leading-tight">{t.nav.administrator}</div>
            <div className="text-[10px] text-portal-secondary leading-none">{t.nav.adminRole}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

