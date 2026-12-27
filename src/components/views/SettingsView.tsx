import React, { useState } from 'react';
import { 
  Save, 
  Check, 
  Moon, 
  Sun, 
  Palette,
  Bell,
} from 'lucide-react';
import { useTheme } from '../../theme/ThemeContext';
import { useTranslation } from '../../i18n/LanguageContext';
import { Language } from '../../i18n/types';

export const SettingsView: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { t, language, setLanguage } = useTranslation();
  const [syncInterval, setSyncInterval] = useState('5min');
  const [emailDigest, setEmailDigest] = useState(true);
  const [criticalSms, setCriticalSms] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.settings.title}</h2>
          <p className="text-xs text-portal-secondary">{t.settings.subtitle}</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 rounded-md bg-portal-primary hover:opacity-95 text-white px-4 py-2 text-xs font-semibold shadow-xs transition-all active:scale-[0.98]"
        >
          {savedSuccess ? (
            <>
              <Check className="h-4 w-4 text-white" />
              <span>{t.settings.savedSuccessBtn}</span>
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              <span>{t.settings.saveChangesBtn}</span>
            </>
          )}
        </button>
      </div>

      {/* Main Grid of Settings Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Panel 1: Appearance & Localization */}
        <div className="rounded-xl border border-portal bg-portal-card p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-portal">
            <Palette className="h-4 w-4 text-portal-primary" />
            <h3 className="text-sm font-bold text-portal-text">{t.settings.appearanceHeading}</h3>
          </div>

          {/* Color Theme Selector (Hydro Blue) */}
          <div>
            <label className="block text-xs font-semibold text-portal-text mb-1.5">
              {t.settings.colorThemeLabel}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  theme === 'light'
                    ? 'border-portal-primary bg-portal-card-subtle ring-1 ring-portal-primary'
                    : 'border-portal bg-portal-card hover:bg-portal-hover'
                }`}
              >
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-portal-text flex items-center gap-1.5">
                    <Sun className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    {t.settings.lightModeTitle}
                  </span>
                  <span className="block text-[10px] text-portal-secondary">
                    #1D4ED8 • #F4F7FB
                  </span>
                </div>
                {theme === 'light' && <Check className="h-4 w-4 text-portal-primary" />}
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  theme === 'dark'
                    ? 'border-portal-primary bg-portal-card-subtle ring-1 ring-portal-primary'
                    : 'border-portal bg-portal-card hover:bg-portal-hover'
                }`}
              >
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-portal-text flex items-center gap-1.5">
                    <Moon className="h-3.5 w-3.5 text-[#60A5FA]" />
                    {t.settings.darkModeTitle}
                  </span>
                  <span className="block text-[10px] text-portal-secondary">
                    #0B192C • #081322
                  </span>
                </div>
                {theme === 'dark' && <Check className="h-4 w-4 text-portal-primary" />}
              </button>
            </div>
          </div>

          {/* Interface Language */}
          <div>
            <label className="block text-xs font-semibold text-portal-text mb-1.5">
              {t.settings.languageLabel}
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-xs text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
            >
              <option value="en">English (English)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
          </div>

          {/* Sensor Sync Interval */}
          <div>
            <label className="block text-xs font-semibold text-portal-text mb-1.5">
              {t.settings.syncIntervalLabel}
            </label>
            <select
              value={syncInterval}
              onChange={(e) => setSyncInterval(e.target.value)}
              className="w-full rounded-md border border-portal-input bg-portal-input px-3 py-2 text-xs text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
            >
              <option value="5min">{t.settings.min5}</option>
              <option value="15min">{t.settings.min15}</option>
              <option value="30min">{t.settings.min30}</option>
              <option value="1hr">{t.settings.hour1}</option>
            </select>
          </div>
        </div>

        {/* Panel 2: Telemetry Alarm Settings */}
        <div className="rounded-xl border border-portal bg-portal-card p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-portal">
            <Bell className="h-4 w-4 text-portal-primary" />
            <h3 className="text-sm font-bold text-portal-text">{t.settings.alarmHeading}</h3>
          </div>

          {/* Email Digest */}
          <div className="flex items-start justify-between p-3 rounded-lg border border-portal bg-portal-card-subtle">
            <div>
              <h4 className="text-xs font-bold text-portal-text">{t.settings.emailDigestTitle}</h4>
              <p className="text-[11px] text-portal-secondary">{t.settings.emailDigestDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={emailDigest}
              onChange={(e) => setEmailDigest(e.target.checked)}
              className="h-4 w-4 rounded accent-[#1D4ED8] cursor-pointer mt-1"
            />
          </div>

          {/* Critical SMS Alerts */}
          <div className="flex items-start justify-between p-3 rounded-lg border border-portal bg-portal-card-subtle">
            <div>
              <h4 className="text-xs font-bold text-portal-text">{t.settings.smsAlarmsTitle}</h4>
              <p className="text-[11px] text-portal-secondary">{t.settings.smsAlarmsDesc}</p>
            </div>
            <input
              type="checkbox"
              checked={criticalSms}
              onChange={(e) => setCriticalSms(e.target.checked)}
              className="h-4 w-4 rounded accent-[#1D4ED8] cursor-pointer mt-1"
            />
          </div>

          {/* Threshold alert note */}
          <div className="p-3 rounded-lg bg-portal-card border border-portal space-y-1 text-xs">
            <span className="font-semibold text-portal-text">{t.settings.thresholdHeading}</span>
            <p className="text-[11px] text-portal-secondary">
              {t.settings.thresholdDesc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

