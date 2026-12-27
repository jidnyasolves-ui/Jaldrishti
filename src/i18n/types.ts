export type Language = 'en' | 'mr' | 'hi';

export interface TranslationDictionary {
  // Navigation & Shell
  nav: {
    dashboard: string;
    monitoring: string;
    maharashtraMap: string;
    regional: string;
    forecast: string;
    recharge: string;
    criticalStations: string;
    complaints: string;
    reports: string;
    notifications: string;
    aiAssistant: string;
    settings: string;
    admin: string;
    downloadReport: string;
    logoutHome: string;
    portalName: string;
    subTitle: string;
    stateTag: string;
    dwlrLive: string;
    searchPlaceholder: string;
    selectDistrict: string;
    selectTelemetryDistrict: string;
    statewideMH: string;
    allDistricts: string;
    allTalukas: string;
    liveBadge: string;
    administrator: string;
    adminRole: string;
  };

  // Common UI words
  common: {
    safe: string;
    moderate: string;
    warning: string;
    critical: string;
    offline: string;
    low: string;
    medium: string;
    high: string;
    open: string;
    inProgress: string;
    resolved: string;
    closed: string;
    waterLevel: string;
    mbgl: string;
    mm: string;
    mmhr: string;
    m3day: string;
    days: string;
    date: string;
    status: string;
    actions: string;
    battery: string;
    signal: string;
    lastUpdated: string;
    viewDetails: string;
    viewGraph: string;
    cancel: string;
    submit: string;
    save: string;
    saved: string;
    close: string;
    download: string;
    export: string;
    filter: string;
    search: string;
    all: string;
    unread: string;
    total: string;
    showing: string;
    of: string;
    stations: string;
    details: string;
    viewAll: string;
    reset: string;
    fullscreen: string;
    exitFullscreen: string;
    zoomIn: string;
    zoomOut: string;
    legend: string;
    layers: string;
    noData: string;
    loading: string;
    error: string;
    done: string;
    generating: string;
    published: string;
  };

  // Landing Hero View
  hero: {
    liveNetwork: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    exploreDashboard: string;
    liveMonitoring: string;
    geospatialNetwork: string;
    districtsActive: string;
    monitoringStations: string;
    activeTelemetry: string;
    criticalStations: string;
    requireAttention: string;
    avgWaterLevel: string;
    recordedToday: string;
    activeSensors: string;
    onlineHealth: string;
    regionalStatusCardTitle: string;
    regionalStatusCardDesc: string;
    forecastCardTitle: string;
    forecastCardDesc: string;
    rechargeCardTitle: string;
    rechargeCardDesc: string;
  };

  // Dashboard View
  dashboard: {
    kpiMonitoringTitle: string;
    kpiMonitoringDesc: string;
    kpiCriticalTitle: string;
    kpiCriticalDesc: string;
    kpiWaterLevelTitle: string;
    kpiWaterLevelDesc: string;
    kpiActiveSensorsTitle: string;
    kpiActiveSensorsDesc: string;
    trendTitle: string;
    trendSubtitle: string;
    weekly: string;
    monthly: string;
    mapTitle: string;
    mapSubtitle: string;
    expand: string;
    rechargeTitle: string;
    rainfall24h: string;
    forecastOverview: string;
    mediumRisk7Days: string;
    criticalThreshold: string;
    thresholdLabel: string;
    recentAlerts: string;
    recentReports: string;
    pdfDownload: string;
  };

  // Real-Time Monitoring View
  monitoring: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allStatus: string;
    allDistricts: string;
    logReadingBtn: string;
    tableStationId: string;
    tableStationName: string;
    tableDistrict: string;
    tableWaterLevel: string;
    tableStatus: string;
    tableLastUpdated: string;
    tableActions: string;
    noStationsFound: string;
    showingStations: string;
  };

  // Regional Status View & Map
  regional: {
    title: string;
    subtitle: string;
    stateRegion: string;
    district: string;
    taluka: string;
    village: string;
    mapHeading: string;
    layerActive: string;
    selectedLocation: string;
    avgWaterLevel: string;
    rainfall30d: string;
    aquiferStatus: string;
    depletionRisk: string;
    viewReportBtn: string;
    alertTitle: string;
    alertDesc: string;
    safeZone: string;
    semiCriticalZone: string;
    criticalZone: string;
    resetView: string;
    toggleBoundaries: string;
    toggleStations: string;
    villageSector: string;
  };

  // Forecast & Risk View
  forecast: {
    title: string;
    subtitle: string;
    dayModel7: string;
    seasonalModel30: string;
    chartTitle: string;
    chartSubtitle: string;
    mediumRiskPill: string;
    criticalThresholdLine: string;
    confidenceBand: string;
    lastUpdatedML: string;
    riskSummaryTitle: string;
    riskSummarySubtitle: string;
    riskLevelMedium: string;
    riskDepletionText: string;
    keyRiskFactors: string;
    factorLowRainfall: string;
    factorAgriPumping: string;
    factorRisingTemp: string;
    exportAnalysisBtn: string;
  };

  // Recharge Analysis View
  recharge: {
    title: string;
    subtitle: string;
    chartTitle: string;
    chartSubtitle: string;
    totalRainfall: string;
    legendRainfall: string;
    legendWaterLevel: string;
    metricsTitle: string;
    metricsSubtitle: string;
    infiltrationRateTitle: string;
    infiltrationRateDesc: string;
    shaftYieldTitle: string;
    shaftYieldDesc: string;
    specificYieldTitle: string;
    downloadReportBtn: string;
  };

  // Complaints View
  complaints: {
    title: string;
    subtitle: string;
    newTicketBtn: string;
    totalComplaints: string;
    openTickets: string;
    inProgressTickets: string;
    resolvedTickets: string;
    searchPlaceholder: string;
    exportPdfBtn: string;
    tableId: string;
    tableDistrict: string;
    tableDescription: string;
    tableStatus: string;
    tableDate: string;
    tableAction: string;
    complainantLabel: string;
    resolveBtn: string;
    closedLabel: string;
  };

  // Reports View
  reports: {
    title: string;
    subtitle: string;
    generateReportBtn: string;
    exportBtn: string;
    publishedLabel: string;
    reportTypes: {
      groundwaterLevel: string;
      rechargeInfiltration: string;
      criticalDepletion: string;
      statewideTelemetry: string;
      predictiveHorizon: string;
    };
  };

  // Notifications View
  notifications: {
    title: string;
    subtitle: string;
    markAllReadBtn: string;
    allTab: string;
    unreadTab: string;
    criticalTab: string;
  };

  // AI Assistant View
  aiAssistant: {
    title: string;
    subtitle: string;
    welcomeMsg: string;
    inputPlaceholder: string;
    analyzingMsg: string;
    promptChip1: string;
    promptChip2: string;
    promptChip3: string;
    promptChip4: string;
  };

  // Settings View
  settings: {
    title: string;
    subtitle: string;
    saveChangesBtn: string;
    savedSuccessBtn: string;
    appearanceHeading: string;
    colorThemeLabel: string;
    lightModeTitle: string;
    darkModeTitle: string;
    languageLabel: string;
    syncIntervalLabel: string;
    min5: string;
    min15: string;
    min30: string;
    hour1: string;
    alarmHeading: string;
    emailDigestTitle: string;
    emailDigestDesc: string;
    smsAlarmsTitle: string;
    smsAlarmsDesc: string;
    thresholdHeading: string;
    thresholdDesc: string;
  };

  // Admin Portal View
  admin: {
    title: string;
    subtitle: string;
    moduleStationsTitle: string;
    moduleStationsDesc: string;
    moduleDispatchTitle: string;
    moduleDispatchDesc: string;
    moduleUsersTitle: string;
    moduleUsersDesc: string;
    moduleDiagnosticsTitle: string;
    moduleDiagnosticsDesc: string;
    moduleBackupsTitle: string;
    moduleBackupsDesc: string;
    moduleApiTitle: string;
    moduleApiDesc: string;
    modalUsersTitle: string;
    modalDiagTitle: string;
    modalApiTitle: string;
    batteryHealth: string;
    solarYield: string;
    packetLatency: string;
    apiStatusConfig: string;
    apiStatusReady: string;
    closeBtn: string;
  };

  // Modals
  modals: {
    reportTitle: string;
    reportSubtitle: string;
    reportTypeLabel: string;
    regionLabel: string;
    freqLabel: string;
    formatLabel: string;
    generating: string;
    downloadFormat: string;
    reportSuccessTitle: string;
    reportSuccessDesc: string;
    doneBtn: string;
    daily: string;
    weekly: string;
    monthly: string;
    yearly: string;

    logTitle: string;
    logSubtitle: string;
    logStationLabel: string;
    logDepthLabel: string;
    logRemarksLabel: string;
    logRemarksPlaceholder: string;
    logSuccessTitle: string;
    logSuccessDesc: string;
    recordTelemetryBtn: string;

    complaintTitle: string;
    complaintSubtitle: string;
    complaintDistrictLabel: string;
    complaintComplainantLabel: string;
    complaintComplainantPlaceholder: string;
    complaintDescLabel: string;
    complaintDescPlaceholder: string;
    complaintPriorityLabel: string;
    complaintSuccessTitle: string;
    complaintSuccessDesc: string;
    submitTicketBtn: string;

    stationDetailsTitle: string;
    stationWaterLevel: string;
    stationBattery: string;
    stationSignal: string;
    stationLithology: string;
    stationDepthCapacity: string;
    stationCoordinates: string;
    stationTelemetrySync: string;
    stationTrendTitle: string;
    stationCloseBtn: string;
  };

  // Map Component Specific
  map: {
    title: string;
    subtitle: string;
    districtBoundaries: string;
    dwlrStations: string;
    allStations: string;
    selectDistrict: string;
    selectTaluka: string;
    searchStation: string;
    resetView: string;
    fullscreen: string;
    exitFullscreen: string;
    clickToInspect: string;
    waterLevelLabel: string;
    statusLabel: string;
    batteryLabel: string;
    signalLabel: string;
    aquiferLabel: string;
    depthLabel: string;
    lastSyncLabel: string;
    viewStationDetails: string;
    activeNodes: string;
    criticalNodes: string;
    avgDepth: string;
    layerSatellite: string;
    layerStandard: string;
  };

  // Districts and talukas translation map
  districts: Record<string, string>;
}
