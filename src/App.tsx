/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { ReportModal } from './components/common/ReportModal';
import { LogReadingModal } from './components/common/LogReadingModal';
import { NewComplaintModal } from './components/common/NewComplaintModal';
import { StationDetailsModal } from './components/common/StationDetailsModal';

import { LandingHeroView } from './components/views/LandingHeroView';
import { DashboardView } from './components/views/DashboardView';
import { RealTimeMonitoringView } from './components/views/RealTimeMonitoringView';
import { RegionalStatusView } from './components/views/RegionalStatusView';
import { MaharashtraMapView } from './components/views/MaharashtraMapView';
import { ForecastRiskView } from './components/views/ForecastRiskView';
import { RechargeAnalysisView } from './components/views/RechargeAnalysisView';
import { ComplaintsView } from './components/views/ComplaintsView';
import { ReportsView } from './components/views/ReportsView';
import { NotificationsView } from './components/views/NotificationsView';
import { AiAssistantView } from './components/views/AiAssistantView';
import { SettingsView } from './components/views/SettingsView';
import { AdminPortalView } from './components/views/AdminPortalView';

import {
  INITIAL_STATIONS,
  MAHARASHTRA_DISTRICTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_COMPLAINTS,
  INITIAL_REPORTS,
} from './data/groundwaterData';
import { StationData, ComplaintTicket, NotificationItem } from './types';

function MainApp() {
  const [currentView, setCurrentView] = useState<string>('dashboard');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('Mumbai');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Data states
  const [stations, setStations] = useState<StationData[]>(INITIAL_STATIONS);
  const [districts] = useState(MAHARASHTRA_DISTRICTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [complaints, setComplaints] = useState<ComplaintTicket[]>(INITIAL_COMPLAINTS);
  const [reports] = useState(INITIAL_REPORTS);

  // Modals state
  const [isReportModalOpen, setIsReportModalOpen] = useState<boolean>(false);
  const [isLogModalOpen, setIsLogModalOpen] = useState<boolean>(false);
  const [isNewComplaintModalOpen, setIsNewComplaintModalOpen] = useState<boolean>(false);
  const [selectedStationForModal, setSelectedStationForModal] = useState<StationData | null>(null);

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  const handleAddReading = (stationId: string, newLevel: number) => {
    setStations((prev) =>
      prev.map((s) =>
        s.id === stationId
          ? {
              ...s,
              previousLevel: s.waterLevel,
              waterLevel: newLevel,
              lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              status: newLevel > 15 ? 'critical' : newLevel > 11 ? 'moderate' : 'safe',
              historical7Days: [...s.historical7Days.slice(1), newLevel],
            }
          : s
      )
    );
  };

  const handleAddComplaint = (newComplaint: ComplaintTicket) => {
    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const handleResolveComplaint = (id: string) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'Resolved' } : c))
    );
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="flex min-h-screen flex-col bg-portal-bg text-portal-text transition-colors duration-200 selection:bg-blue-700 selection:text-white">
      {/* Top Header */}
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        selectedDistrict={selectedDistrict}
        onSelectDistrict={setSelectedDistrict}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        notifications={notifications}
        onOpenReportModal={() => setIsReportModalOpen(true)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          currentView={currentView}
          onNavigate={setCurrentView}
          unreadCount={unreadNotificationsCount}
          onOpenReportModal={() => setIsReportModalOpen(true)}
        />

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          {currentView === 'hero' && (
            <LandingHeroView onNavigate={setCurrentView} stations={stations} />
          )}

          {currentView === 'dashboard' && (
            <DashboardView
              onNavigate={setCurrentView}
              stations={stations}
              districts={districts}
              notifications={notifications}
              reports={reports}
              onOpenReportModal={() => setIsReportModalOpen(true)}
              onSelectStation={setSelectedStationForModal}
            />
          )}

          {currentView === 'monitoring' && (
            <RealTimeMonitoringView
              stations={stations}
              onOpenLogModal={() => setIsLogModalOpen(true)}
              onSelectStation={setSelectedStationForModal}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )}

          {currentView === 'maharashtra-map' && (
            <MaharashtraMapView
              districts={districts}
              stations={stations}
              onNavigate={setCurrentView}
              onOpenReportModal={() => setIsReportModalOpen(true)}
              onSelectStation={setSelectedStationForModal}
            />
          )}

          {currentView === 'regional' && (
            <RegionalStatusView
              districts={districts}
              stations={stations}
              onOpenReportModal={() => setIsReportModalOpen(true)}
              onSelectStation={setSelectedStationForModal}
            />
          )}

          {currentView === 'critical-stations' && (
            <RealTimeMonitoringView
              stations={stations.filter(s => s.status === 'critical' || s.status === 'warning')}
              onOpenLogModal={() => setIsLogModalOpen(true)}
              onSelectStation={setSelectedStationForModal}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )}

          {currentView === 'forecast' && (
            <ForecastRiskView onOpenReportModal={() => setIsReportModalOpen(true)} />
          )}

          {currentView === 'recharge' && (
            <RechargeAnalysisView onOpenReportModal={() => setIsReportModalOpen(true)} />
          )}

          {currentView === 'complaints' && (
            <ComplaintsView
              complaints={complaints}
              onOpenNewComplaintModal={() => setIsNewComplaintModalOpen(true)}
              onOpenReportModal={() => setIsReportModalOpen(true)}
              onResolveComplaint={handleResolveComplaint}
            />
          )}

          {currentView === 'reports' && (
            <ReportsView
              reports={reports}
              onOpenReportModal={() => setIsReportModalOpen(true)}
            />
          )}

          {currentView === 'notifications' && (
            <NotificationsView
              notifications={notifications}
              onMarkAllRead={handleMarkAllNotificationsRead}
              onSelectStationName={(name) => {
                setSearchQuery(name);
                setCurrentView('monitoring');
              }}
            />
          )}

          {currentView === 'ai-assistant' && <AiAssistantView stations={stations} />}

          {currentView === 'settings' && <SettingsView />}

          {currentView === 'admin' && (
            <AdminPortalView
              onNavigate={setCurrentView}
              onOpenLogModal={() => setIsLogModalOpen(true)}
              onOpenReportModal={() => setIsReportModalOpen(true)}
            />
          )}
        </main>
      </div>

      {/* Global Modals */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />

      <LogReadingModal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        stations={stations}
        onAddReading={handleAddReading}
      />

      <NewComplaintModal
        isOpen={isNewComplaintModalOpen}
        onClose={() => setIsNewComplaintModalOpen(false)}
        onAddComplaint={handleAddComplaint}
      />

      <StationDetailsModal
        station={selectedStationForModal}
        onClose={() => setSelectedStationForModal(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <MainApp />
      </ThemeProvider>
    </LanguageProvider>
  );
}
