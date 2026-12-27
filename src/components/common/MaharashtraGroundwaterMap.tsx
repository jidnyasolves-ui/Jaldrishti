import React, { useEffect, useRef, useState, useMemo } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Maximize2, 
  Minimize2, 
  RotateCcw, 
  Layers, 
  Search, 
  MapPin, 
  Radio, 
  Battery, 
  Signal, 
  Droplets,
  Eye,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  Compass,
  X,
  FileText,
  TrendingDown,
  TrendingUp,
  Activity,
  Layers as LayersIcon,
  Tag
} from 'lucide-react';
import { StationData } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { 
  MAHARASHTRA_BOUNDS, 
  MAHARASHTRA_CENTER, 
  MAHARASHTRA_DISTRICTS, 
  DistrictGeoInfo 
} from '../../data/maharashtraGeoData';

interface MaharashtraGroundwaterMapProps {
  stations: StationData[];
  onSelectStation?: (station: StationData) => void;
  selectedDistrict?: string;
  onDistrictChange?: (district: string) => void;
  heightClass?: string;
  showFilters?: boolean;
}

export const MaharashtraGroundwaterMap: React.FC<MaharashtraGroundwaterMapProps> = ({
  stations,
  onSelectStation,
  selectedDistrict: initialDistrict = 'All',
  onDistrictChange,
  heightClass = 'h-[520px]',
  showFilters = true,
}) => {
  const { t, language, tDistrict, tStatus } = useTranslation();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const districtLayersRef = useRef<L.LayerGroup | null>(null);
  const labelLayersRef = useRef<L.LayerGroup | null>(null);
  const stationMarkersRef = useRef<L.LayerGroup | null>(null);

  const [selectedDistrict, setSelectedDistrict] = useState<string>(initialDistrict);
  const [selectedTaluka, setSelectedTaluka] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [showDistrictsLayer, setShowDistrictsLayer] = useState<boolean>(true);
  const [showLabelsLayer, setShowLabelsLayer] = useState<boolean>(true);
  const [showStationsLayer, setShowStationsLayer] = useState<boolean>(true);
  const [selectedStationInfo, setSelectedStationInfo] = useState<StationData | null>(null);
  const [inspectDistrictInfo, setInspectDistrictInfo] = useState<DistrictGeoInfo | null>(null);

  // Sync external district changes
  useEffect(() => {
    if (initialDistrict && initialDistrict !== selectedDistrict) {
      setSelectedDistrict(initialDistrict);
      setSelectedTaluka('All');
      if (initialDistrict !== 'All') {
        const found = MAHARASHTRA_DISTRICTS.find(
          (d) => d.name.toLowerCase() === initialDistrict.toLowerCase() || d.id === initialDistrict.toLowerCase()
        );
        if (found) {
          setInspectDistrictInfo(found);
        }
      }
    }
  }, [initialDistrict]);

  // Color mapping based on status
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'safe':
        return '#2E8B57'; // Safe Green
      case 'moderate':
        return '#D4A017'; // Moderate Yellow/Gold
      case 'warning':
      case 'semi-critical':
        return '#E58A26'; // Warning Orange
      case 'critical':
      case 'over-exploited':
        return '#C83B3B'; // Critical Red
      case 'offline':
      default:
        return '#6B7470'; // Offline Gray
    }
  };

  // Get available talukas for currently selected district
  const availableTalukas = useMemo(() => {
    if (selectedDistrict === 'All') {
      const all: string[] = [];
      MAHARASHTRA_DISTRICTS.forEach((d) => all.push(...d.talukas));
      return Array.from(new Set(all)).sort();
    }
    const dist = MAHARASHTRA_DISTRICTS.find(
      (d) => d.name.toLowerCase() === selectedDistrict.toLowerCase() || d.id === selectedDistrict.toLowerCase()
    );
    return dist ? dist.talukas : [];
  }, [selectedDistrict]);

  // Filtered stations based on district, taluka, status, search
  const filteredStations = useMemo(() => {
    return stations.filter((s) => {
      const matchDistrict =
        selectedDistrict === 'All' ||
        s.district.toLowerCase() === selectedDistrict.toLowerCase() ||
        (selectedDistrict.toLowerCase() === 'ahmednagar' && s.district.toLowerCase() === 'ahilyanagar') ||
        (selectedDistrict.toLowerCase() === 'ahilyanagar' && s.district.toLowerCase() === 'ahmednagar') ||
        (selectedDistrict.toLowerCase() === 'mumbai' && (s.district.toLowerCase().includes('mumbai')));

      const matchTaluka =
        selectedTaluka === 'All' ||
        s.taluka.toLowerCase().includes(selectedTaluka.toLowerCase());

      const matchStatus =
        statusFilter === 'All' || s.status.toLowerCase() === statusFilter.toLowerCase();

      const matchSearch =
        !searchQuery ||
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.taluka.toLowerCase().includes(searchQuery.toLowerCase());

      return matchDistrict && matchTaluka && matchStatus && matchSearch;
    });
  }, [stations, selectedDistrict, selectedTaluka, statusFilter, searchQuery]);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Create Map strictly restricted to Maharashtra geographic boundaries
    const map = L.map(mapContainerRef.current, {
      center: MAHARASHTRA_CENTER,
      zoom: 7,
      minZoom: 6,
      maxZoom: 14,
      maxBounds: [
        [15.2, 72.0], // South-West limit (Sindhudurg / Sea boundary)
        [22.5, 81.5], // North-East limit (Gondia / Gadchiroli boundary)
      ],
      maxBoundsViscosity: 0.9,
      zoomControl: false,
      attributionControl: false,
    });

    // JalDrishti Clean Cream & Forest GIS Base Layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    // Zoom control in top-right
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Initialize layer groups
    districtLayersRef.current = L.layerGroup().addTo(map);
    labelLayersRef.current = L.layerGroup().addTo(map);
    stationMarkersRef.current = L.layerGroup().addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Render District Polygons and Labels
  useEffect(() => {
    const map = mapInstanceRef.current;
    const districtLayer = districtLayersRef.current;
    const labelLayer = labelLayersRef.current;
    if (!map || !districtLayer || !labelLayer) return;

    districtLayer.clearLayers();
    labelLayer.clearLayers();

    if (!showDistrictsLayer) return;

    MAHARASHTRA_DISTRICTS.forEach((dist) => {
      const isSelected = selectedDistrict.toLowerCase() === dist.name.toLowerCase() ||
        (selectedDistrict.toLowerCase() === 'ahmednagar' && dist.name.toLowerCase() === 'ahilyanagar') ||
        (selectedDistrict.toLowerCase() === 'ahilyanagar' && dist.name.toLowerCase() === 'ahmednagar');
      
      const color = getStatusColor(dist.status);

      // District Polygon: Ice Blue + Hydro Blue scheme
      const polygon = L.polygon(dist.polygon, {
        color: isSelected ? '#0F2942' : '#1D4ED8',
        weight: isSelected ? 3.5 : 1.5,
        opacity: isSelected ? 1 : 0.8,
        fillColor: isSelected ? '#0F2942' : color,
        fillOpacity: isSelected ? 0.42 : 0.14,
        dashArray: isSelected ? undefined : '3, 3',
      });

      // Localized name & status
      const localizedName = language === 'mr' ? dist.marathiName : language === 'hi' ? dist.hindiName : dist.name;
      const statusText = tStatus(dist.status);

      // Tooltip on Hover
      polygon.bindTooltip(
        `<div style="font-family: Plus Jakarta Sans, sans-serif; padding: 4px 6px; background: #F4F7FB; color: #0F1F35; border-radius: 6px; border: 1px solid #DCE5F0; box-shadow: 0 4px 12px rgba(15,41,66,0.12);">
          <div style="font-size: 12px; font-weight: 800; color: #0F2942;">${localizedName}</div>
          <div style="font-size: 11px; color: #475569; margin-top: 2px;">
            ${t.common.waterLevel}: <b style="font-family: monospace; color: #0F2942;">${dist.avgWaterLevel} ${t.common.mbgl}</b>
          </div>
          <div style="display: flex; align-items: center; gap: 4px; margin-top: 3px;">
            <span style="display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: ${color};"></span>
            <span style="font-size: 10px; font-weight: 700; color: ${color};">${statusText}</span>
          </div>
          <div style="font-size: 9px; color: #64748B; margin-top: 3px; border-top: 1px solid #DCE5F0; padding-top: 2px;">
            ${t.map.clickToInspect}
          </div>
        </div>`,
        { sticky: true, direction: 'top', className: 'portal-map-tooltip' }
      );

      // District Click Handler -> Opens District Groundwater Summary & Zooms
      polygon.on('click', () => {
        handleDistrictSelect(dist.name);
        setInspectDistrictInfo(dist);
        map.fitBounds(polygon.getBounds(), { padding: [50, 50], maxZoom: 10 });
      });

      polygon.on('mouseover', () => {
        polygon.setStyle({
          weight: 2.8,
          fillOpacity: 0.3,
          color: '#0F2942',
        });
      });

      polygon.on('mouseout', () => {
        if (!isSelected) {
          polygon.setStyle({
            weight: 1.5,
            fillOpacity: 0.14,
            color: '#1D4ED8',
          });
        }
      });

      districtLayer.addLayer(polygon);

      // District Name Centroid Label
      if (showLabelsLayer) {
        const labelIcon = L.divIcon({
          className: 'district-centroid-label',
          iconSize: [100, 20],
          iconAnchor: [50, 10],
          html: `
            <div style="
              text-align: center; 
              font-family: Plus Jakarta Sans, sans-serif; 
              font-size: 11px; 
              font-weight: 700; 
              color: ${isSelected ? '#0F2942' : '#1D4ED8'}; 
              background: ${isSelected ? 'rgba(244, 247, 251, 0.96)' : 'rgba(255, 255, 255, 0.88)'}; 
              padding: 1px 5px; 
              border-radius: 4px; 
              border: 1px solid ${isSelected ? '#0F2942' : 'rgba(29, 78, 216, 0.25)'}; 
              box-shadow: 0 1px 3px rgba(15,41,66,0.1); 
              white-space: nowrap; 
              pointer-events: none;
              cursor: pointer;
            ">
              ${localizedName}
            </div>
          `,
        });

        const labelMarker = L.marker(dist.center, { icon: labelIcon, interactive: true });
        labelMarker.on('click', () => {
          handleDistrictSelect(dist.name);
          setInspectDistrictInfo(dist);
          map.fitBounds(polygon.getBounds(), { padding: [50, 50], maxZoom: 10 });
        });
        labelLayer.addLayer(labelMarker);
      }
    });
  }, [selectedDistrict, showDistrictsLayer, showLabelsLayer, language, t, tStatus]);

  // Render Station Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const stationLayer = stationMarkersRef.current;
    if (!map || !stationLayer) return;

    stationLayer.clearLayers();

    if (!showStationsLayer) return;

    filteredStations.forEach((station) => {
      const color = getStatusColor(station.status);
      const isCritical = station.status === 'critical';
      const isWarning = station.status === 'warning';
      const isOffline = station.status === 'offline';

      // Custom pulsing SVG marker icon matching JalDrishti theme
      const customIcon = L.divIcon({
        className: 'custom-station-pin',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -16],
        html: `
          <div style="position: relative; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
            ${(isCritical || isWarning) ? `
              <div style="position: absolute; width: 30px; height: 30px; border-radius: 50%; background-color: ${color}; opacity: 0.35; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
            ` : ''}
            <div style="
              width: 19px; 
              height: 19px; 
              border-radius: 50%; 
              background-color: ${color}; 
              border: 2.5px solid #F4F7FB; 
              box-shadow: 0 2px 8px rgba(15,41,66,0.35); 
              display: flex; 
              align-items: center; 
              justify-content: center;
              transition: transform 0.2s ease;
            ">
              <div style="width: 5px; height: 5px; border-radius: 50%; background-color: #F4F7FB;"></div>
            </div>
          </div>
        `,
      });

      const marker = L.marker([station.lat, station.lng], { icon: customIcon });

      // Custom localized popup
      const localizedDist = tDistrict(station.district);
      const statusText = tStatus(station.status);

      const popupContent = document.createElement('div');
      popupContent.className = 'station-popup-card';
      popupContent.style.cssText = 'min-width: 230px; font-family: Plus Jakarta Sans, sans-serif; padding: 4px; background: #F4F7FB;';
      popupContent.innerHTML = `
        <div style="border-bottom: 1px solid #DCE5F0; padding-bottom: 6px; margin-bottom: 8px;">
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 4px;">
            <strong style="font-size: 13px; color: #0F2942; font-weight: 800;">${station.name}</strong>
            <span style="font-size: 10px; font-family: monospace; font-weight: bold; background: #FFFFFF; border: 1px solid #DCE5F0; padding: 1px 5px; border-radius: 4px; color: #1D4ED8;">${station.id}</span>
          </div>
          <p style="font-size: 11px; color: #51647A; margin: 2px 0 0 0;">${localizedDist} • ${station.taluka}</p>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px;">
          <div style="background: #FFFFFF; padding: 6px; border-radius: 6px; border: 1px solid #DCE5F0;">
            <span style="font-size: 9px; text-transform: uppercase; color: #51647A; font-weight: 700;">${t.common.waterLevel}</span>
            <div style="font-size: 15px; font-weight: 800; color: #0F2942; font-family: monospace;">${station.waterLevel.toFixed(1)} <span style="font-size: 9px; font-weight: normal;">${t.common.mbgl}</span></div>
          </div>
          <div style="background: #FFFFFF; padding: 6px; border-radius: 6px; border: 1px solid #DCE5F0;">
            <span style="font-size: 9px; text-transform: uppercase; color: #51647A; font-weight: 700;">${t.common.status}</span>
            <div style="font-size: 11px; font-weight: 800; color: ${color}; margin-top: 2px;">${statusText}</div>
          </div>
        </div>

        <div style="font-size: 11px; color: #475569; margin-bottom: 8px; line-height: 1.45;">
          <div>⚡ <b>${t.common.battery}:</b> ${station.battery}% | 📶 <b>${t.common.signal}:</b> ${station.signal}%</div>
          <div>🪨 <b>${t.modals.stationLithology}:</b> ${station.aquiferType || 'Deccan Basalt'}</div>
          <div>🕒 <b>${t.common.lastUpdated}:</b> ${station.lastUpdated}</div>
        </div>

        <button id="popup-btn-${station.id}" style="width: 100%; background: #1D4ED8; color: #FFFFFF; font-size: 11px; font-weight: 700; padding: 7px 10px; border-radius: 6px; border: none; cursor: pointer; transition: opacity 0.2s;">
          ${t.map.viewStationDetails} →
        </button>
      `;

      marker.bindPopup(popupContent, { maxWidth: 290, className: 'portal-custom-leaflet-popup' });

      marker.on('popupopen', () => {
        setSelectedStationInfo(station);
        const btn = document.getElementById(`popup-btn-${station.id}`);
        if (btn) {
          btn.onclick = () => {
            if (onSelectStation) {
              onSelectStation(station);
            }
          };
        }
      });

      marker.on('click', () => {
        setSelectedStationInfo(station);
      });

      stationLayer.addLayer(marker);
    });
  }, [filteredStations, showStationsLayer, t, language, tDistrict, tStatus, onSelectStation]);

  const handleDistrictSelect = (districtName: string) => {
    setSelectedDistrict(districtName);
    setSelectedTaluka('All');
    if (onDistrictChange) {
      onDistrictChange(districtName);
    }

    if (districtName === 'All') {
      setInspectDistrictInfo(null);
      handleResetView();
    } else {
      const distInfo = MAHARASHTRA_DISTRICTS.find(
        (d) => d.name.toLowerCase() === districtName.toLowerCase() ||
               (districtName.toLowerCase() === 'ahmednagar' && d.name.toLowerCase() === 'ahilyanagar') ||
               (districtName.toLowerCase() === 'ahilyanagar' && d.name.toLowerCase() === 'ahmednagar')
      );
      if (distInfo) {
        setInspectDistrictInfo(distInfo);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView(distInfo.center, distInfo.zoom || 9, {
            animate: true,
            duration: 0.8,
          });
        }
      }
    }
  };

  const handleResetView = () => {
    setSelectedDistrict('All');
    setSelectedTaluka('All');
    setStatusFilter('All');
    setSearchQuery('');
    setInspectDistrictInfo(null);
    setSelectedStationInfo(null);
    if (onDistrictChange) {
      onDistrictChange('All');
    }
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(MAHARASHTRA_CENTER, 7, {
        animate: true,
        duration: 0.6,
      });
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen((prev) => !prev);
    setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 200);
  };

  // Status counts for legend
  const statusCounts = {
    safe: stations.filter((s) => s.status === 'safe').length,
    moderate: stations.filter((s) => s.status === 'moderate').length,
    warning: stations.filter((s) => s.status === 'warning').length,
    critical: stations.filter((s) => s.status === 'critical').length,
    offline: stations.filter((s) => s.status === 'offline').length,
  };

  // Stations in inspect district
  const districtStations = useMemo(() => {
    if (!inspectDistrictInfo) return [];
    return stations.filter(
      (s) => s.district.toLowerCase() === inspectDistrictInfo.name.toLowerCase() ||
             (inspectDistrictInfo.name === 'Ahilyanagar' && s.district === 'Ahmednagar') ||
             (inspectDistrictInfo.name.includes('Mumbai') && s.district.includes('Mumbai'))
    );
  }, [stations, inspectDistrictInfo]);

  return (
    <div
      className={`relative rounded-xl border border-portal bg-portal-card shadow-xs overflow-hidden flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none h-screen w-screen' : ''
      }`}
    >
      {/* Top Filter & Control Bar */}
      {showFilters && (
        <div className="p-3.5 border-b border-portal bg-portal-card-subtle flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Title & Active badge */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-portal-primary text-white shadow-xs">
                <Compass className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-portal-text flex items-center gap-2">
                  <span>{t.map.title}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-portal-primary/15 text-portal-primary font-bold">
                    36 {language === 'mr' ? 'जिल्हे' : language === 'hi' ? 'जिले' : 'Districts'} • {filteredStations.length} {t.common.stations}
                  </span>
                </h3>
                <p className="text-[11px] text-portal-secondary">{t.map.subtitle}</p>
              </div>
            </div>

            {/* Controls: Reset, Fullscreen, Layer toggles */}
            <div className="flex flex-wrap items-center gap-1.5 self-end sm:self-auto">
              {/* Toggle District Boundaries */}
              <button
                type="button"
                onClick={() => setShowDistrictsLayer(!showDistrictsLayer)}
                title={t.regional.toggleBoundaries}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-all ${
                  showDistrictsLayer
                    ? 'border-portal-primary bg-portal-primary/10 text-portal-primary'
                    : 'border-portal bg-portal-card text-portal-secondary hover:text-portal-text'
                }`}
              >
                <LayersIcon className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{t.map.districtBoundaries}</span>
              </button>

              {/* Toggle District Labels */}
              <button
                type="button"
                onClick={() => setShowLabelsLayer(!showLabelsLayer)}
                title="Toggle District Labels"
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-semibold border transition-all ${
                  showLabelsLayer
                    ? 'border-portal-primary bg-portal-primary/10 text-portal-primary'
                    : 'border-portal bg-portal-card text-portal-secondary hover:text-portal-text'
                }`}
              >
                <Tag className="h-3.5 w-3.5" />
                <span className="hidden md:inline">{language === 'mr' ? 'नावे' : language === 'hi' ? 'लेबल' : 'Labels'}</span>
              </button>

              {/* Reset view */}
              <button
                type="button"
                onClick={handleResetView}
                title={t.map.resetView}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-portal bg-portal-card text-xs font-semibold text-portal-text hover:bg-portal-hover transition-colors shadow-2xs"
              >
                <RotateCcw className="h-3.5 w-3.5 text-portal-secondary" />
                <span className="hidden sm:inline">{t.map.resetView}</span>
              </button>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={toggleFullscreen}
                title={isFullscreen ? t.map.exitFullscreen : t.map.fullscreen}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-portal bg-portal-card text-portal-text hover:bg-portal-hover transition-colors shadow-2xs"
              >
                {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Secondary Filter Row: 36 Districts, Taluka, Status, Search */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
            {/* District Select (All 36 Maharashtra Districts) */}
            <div>
              <select
                value={selectedDistrict}
                onChange={(e) => handleDistrictSelect(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-card px-2.5 py-1.5 text-xs font-semibold text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
                <option value="All">{t.nav.allDistricts} (36)</option>
                {MAHARASHTRA_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.name}>
                    {language === 'mr' ? d.marathiName : language === 'hi' ? d.hindiName : d.name} ({tStatus(d.status)})
                  </option>
                ))}
              </select>
            </div>

            {/* Taluka Select */}
            <div>
              <select
                value={selectedTaluka}
                onChange={(e) => setSelectedTaluka(e.target.value)}
                disabled={availableTalukas.length === 0}
                className="w-full rounded-md border border-portal-input bg-portal-card px-2.5 py-1.5 text-xs font-semibold text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary disabled:opacity-50"
              >
                <option value="All">{t.nav.allTalukas}</option>
                {availableTalukas.map((tal) => (
                  <option key={tal} value={tal}>
                    {tal}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full rounded-md border border-portal-input bg-portal-card px-2.5 py-1.5 text-xs font-semibold text-portal-text focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
                <option value="All">{t.monitoring.allStatus}</option>
                <option value="safe">{t.common.safe} ({statusCounts.safe})</option>
                <option value="moderate">{t.common.moderate} ({statusCounts.moderate})</option>
                <option value="warning">{t.common.warning} ({statusCounts.warning})</option>
                <option value="critical">{t.common.critical} ({statusCounts.critical})</option>
                <option value="offline">{t.common.offline} ({statusCounts.offline})</option>
              </select>
            </div>

            {/* Station Search */}
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-portal-secondary" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.map.searchStation}
                className="w-full rounded-md border border-portal-input bg-portal-card pl-8 pr-2.5 py-1.5 text-xs text-portal-text placeholder:text-portal-secondary/70 focus:outline-none focus:ring-1 focus:ring-portal-primary"
              >
              </input>
            </div>
          </div>
        </div>
      )}

      {/* Map Canvas + Floating Summary Overlays */}
      <div className="relative flex-1 bg-portal-bg">
        <div ref={mapContainerRef} className={`w-full ${isFullscreen ? 'h-full' : heightClass}`} />

        {/* Floating North Arrow / GIS Compass & Scale */}
        <div className="absolute top-3 right-3 z-400 pointer-events-none flex flex-col items-center bg-portal-card/90 backdrop-blur-xs border border-portal p-1.5 rounded-md shadow-xs">
          <span className="text-[10px] font-bold text-portal-primary">N</span>
          <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-portal-primary" />
          <span className="text-[9px] font-mono text-portal-secondary mt-0.5">GIS</span>
        </div>

        {/* Live Station Quick Info Floating Card (Top Left overlay) */}
        {selectedStationInfo && (
          <div className="absolute top-3 left-3 z-400 max-w-xs rounded-lg border border-portal bg-portal-card/95 backdrop-blur-md p-3 shadow-lg transition-all">
            <div className="flex items-start justify-between gap-2 pb-1.5 border-b border-portal">
              <div>
                <span className="font-mono text-[10px] font-bold text-portal-primary bg-portal-primary/10 px-1.5 py-0.5 rounded">
                  {selectedStationInfo.id}
                </span>
                <h4 className="text-xs font-bold text-portal-text mt-1">{selectedStationInfo.name}</h4>
                <p className="text-[10px] text-portal-secondary">
                  {tDistrict(selectedStationInfo.district)} • {selectedStationInfo.taluka}
                </p>
              </div>
              <button
                onClick={() => setSelectedStationInfo(null)}
                className="text-portal-secondary hover:text-portal-text text-xs p-1"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 my-2 text-xs">
              <div className="bg-portal-card-subtle p-1.5 rounded border border-portal">
                <span className="text-[9px] text-portal-secondary block">{t.common.waterLevel}</span>
                <strong className="font-mono text-portal-text">{selectedStationInfo.waterLevel} {t.common.mbgl}</strong>
              </div>
              <div className="bg-portal-card-subtle p-1.5 rounded border border-portal">
                <span className="text-[9px] text-portal-secondary block">{t.common.status}</span>
                <strong style={{ color: getStatusColor(selectedStationInfo.status) }}>
                  {tStatus(selectedStationInfo.status)}
                </strong>
              </div>
            </div>
            {onSelectStation && (
              <button
                onClick={() => onSelectStation(selectedStationInfo)}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded bg-portal-primary text-white text-xs font-semibold hover:opacity-95 transition-all shadow-xs"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{t.common.viewDetails}</span>
              </button>
            )}
          </div>
        )}

        {/* District Groundwater Summary Slide-Over Panel (Triggered by District Click) */}
        {inspectDistrictInfo && (
          <div className="absolute top-3 right-12 z-400 w-80 max-h-[90%] overflow-y-auto rounded-xl border border-portal bg-portal-card/95 backdrop-blur-md p-4 shadow-xl transition-all">
            <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-portal">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-portal-secondary">
                  {inspectDistrictInfo.division} {language === 'mr' ? 'विभाग' : language === 'hi' ? 'प्रभाग' : 'Division'}
                </span>
                <h4 className="text-base font-extrabold text-portal-text">
                  {language === 'mr' ? inspectDistrictInfo.marathiName : language === 'hi' ? inspectDistrictInfo.hindiName : inspectDistrictInfo.name}
                </h4>
                <div className="flex items-center gap-1.5 mt-1">
                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold text-white shadow-2xs"
                    style={{ backgroundColor: getStatusColor(inspectDistrictInfo.status) }}
                  >
                    {tStatus(inspectDistrictInfo.status)}
                  </span>
                  <span className="text-[11px] font-semibold text-portal-secondary">
                    {t.regional.depletionRisk}: <b>{inspectDistrictInfo.depletionRisk}</b>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setInspectDistrictInfo(null)}
                className="text-portal-secondary hover:text-portal-text p-1 rounded-md hover:bg-portal-hover"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Key District Groundwater Metrics */}
            <div className="grid grid-cols-2 gap-2 my-3">
              <div className="rounded-lg border border-portal bg-portal-card-subtle p-2.5">
                <span className="text-[10px] font-semibold text-portal-secondary block">{t.common.waterLevel}</span>
                <div className="text-lg font-mono font-extrabold text-portal-text mt-0.5">
                  {inspectDistrictInfo.avgWaterLevel} <span className="text-xs font-normal text-portal-secondary">{t.common.mbgl}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold mt-0.5 text-portal-secondary">
                  {inspectDistrictInfo.waterLevelChange > 0 ? (
                    <span className="text-status-critical flex items-center gap-0.5 font-mono">
                      <TrendingUp className="h-3 w-3" /> +{inspectDistrictInfo.waterLevelChange}m
                    </span>
                  ) : (
                    <span className="text-status-safe flex items-center gap-0.5 font-mono">
                      <TrendingDown className="h-3 w-3" /> {inspectDistrictInfo.waterLevelChange}m
                    </span>
                  )}
                  <span>(30d trend)</span>
                </div>
              </div>

              <div className="rounded-lg border border-portal bg-portal-card-subtle p-2.5">
                <span className="text-[10px] font-semibold text-portal-secondary block">{t.regional.rainfall30d}</span>
                <div className="text-lg font-mono font-extrabold text-portal-text mt-0.5">
                  {inspectDistrictInfo.rainfall30d} <span className="text-xs font-normal text-portal-secondary">{t.common.mm}</span>
                </div>
                <span className="text-[10px] text-portal-secondary font-medium block mt-0.5">
                  {inspectDistrictInfo.activeStations} {t.nav.dwlrLive}
                </span>
              </div>
            </div>

            {/* Aquifer Lithology */}
            <div className="rounded-lg border border-portal bg-portal-card-subtle p-2.5 mb-3 text-xs">
              <span className="text-[10px] font-bold text-portal-secondary uppercase block">{t.modals.stationLithology}</span>
              <p className="text-portal-text font-medium mt-0.5 leading-snug">
                {inspectDistrictInfo.aquiferType}
              </p>
            </div>

            {/* Talukas Breakdown */}
            <div className="mb-3">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="font-bold text-portal-text">
                  {language === 'mr' ? 'तालुके' : language === 'hi' ? 'तालुका' : 'Talukas'} ({inspectDistrictInfo.talukas.length})
                </span>
                {inspectDistrictInfo.criticalTalukas.length > 0 && (
                  <span className="text-[10px] font-bold text-status-critical">
                    {inspectDistrictInfo.criticalTalukas.length} {t.common.critical}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto p-1 border border-portal rounded-md bg-portal-card-subtle">
                {inspectDistrictInfo.talukas.map((tal) => {
                  const isCriticalTaluka = inspectDistrictInfo.criticalTalukas.some((ct) => tal.includes(ct));
                  return (
                    <span
                      key={tal}
                      className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        isCriticalTaluka
                          ? 'bg-status-critical/15 text-status-critical font-bold border border-status-critical/30'
                          : 'bg-portal-card text-portal-secondary border border-portal'
                      }`}
                    >
                      {tal}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* District Stations List */}
            {districtStations.length > 0 && (
              <div className="mb-3">
                <span className="text-xs font-bold text-portal-text block mb-1.5">
                  {t.map.dwlrStations} ({districtStations.length})
                </span>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {districtStations.map((st) => (
                    <div
                      key={st.id}
                      onClick={() => onSelectStation && onSelectStation(st)}
                      className="flex items-center justify-between p-2 rounded-md border border-portal bg-portal-card hover:bg-portal-hover cursor-pointer transition-colors"
                    >
                      <div>
                        <div className="text-xs font-bold text-portal-text">{st.name}</div>
                        <div className="text-[10px] text-portal-secondary">{st.taluka} • {st.id}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono font-bold text-portal-text">{st.waterLevel} m</div>
                        <div
                          className="text-[10px] font-bold"
                          style={{ color: getStatusColor(st.status) }}
                        >
                          {tStatus(st.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Action Button */}
            <div className="pt-2 border-t border-portal flex gap-2">
              <button
                onClick={() => {
                  setSelectedDistrict(inspectDistrictInfo.name);
                  if (onDistrictChange) onDistrictChange(inspectDistrictInfo.name);
                }}
                className="flex-1 py-1.5 rounded-md bg-portal-primary text-white text-xs font-bold hover:opacity-95 transition-opacity"
              >
                {language === 'mr' ? 'फिल्टर करा' : language === 'hi' ? 'फ़िल्टर करें' : 'Filter to District'}
              </button>
              <button
                onClick={() => setInspectDistrictInfo(null)}
                className="px-3 py-1.5 rounded-md border border-portal bg-portal-card text-xs font-semibold text-portal-text hover:bg-portal-hover transition-colors"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Legend Bar (Bottom) */}
      <div className="border-t border-portal bg-portal-card p-2.5 px-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-portal-secondary">
          <Info className="h-3.5 w-3.5 text-portal-primary" />
          <span>{t.map.clickToInspect}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-medium">
          <button
            onClick={() => setStatusFilter(statusFilter === 'safe' ? 'All' : 'safe')}
            className={`flex items-center gap-1.5 transition-opacity ${statusFilter !== 'All' && statusFilter !== 'safe' ? 'opacity-40' : ''}`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-status-safe" />
            <span className="text-portal-text font-semibold">{t.common.safe}</span>
            <span className="font-mono text-[10px] text-portal-secondary">({statusCounts.safe})</span>
          </button>

          <button
            onClick={() => setStatusFilter(statusFilter === 'moderate' ? 'All' : 'moderate')}
            className={`flex items-center gap-1.5 transition-opacity ${statusFilter !== 'All' && statusFilter !== 'moderate' ? 'opacity-40' : ''}`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-status-moderate" />
            <span className="text-portal-text font-semibold">{t.common.moderate}</span>
            <span className="font-mono text-[10px] text-portal-secondary">({statusCounts.moderate})</span>
          </button>

          <button
            onClick={() => setStatusFilter(statusFilter === 'warning' ? 'All' : 'warning')}
            className={`flex items-center gap-1.5 transition-opacity ${statusFilter !== 'All' && statusFilter !== 'warning' ? 'opacity-40' : ''}`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-status-warning" />
            <span className="text-portal-text font-semibold">{t.common.warning}</span>
            <span className="font-mono text-[10px] text-portal-secondary">({statusCounts.warning})</span>
          </button>

          <button
            onClick={() => setStatusFilter(statusFilter === 'critical' ? 'All' : 'critical')}
            className={`flex items-center gap-1.5 transition-opacity ${statusFilter !== 'All' && statusFilter !== 'critical' ? 'opacity-40' : ''}`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-status-critical animate-pulse" />
            <span className="text-portal-text font-semibold">{t.common.critical}</span>
            <span className="font-mono text-[10px] text-status-critical font-bold">({statusCounts.critical})</span>
          </button>

          <button
            onClick={() => setStatusFilter(statusFilter === 'offline' ? 'All' : 'offline')}
            className={`flex items-center gap-1.5 transition-opacity ${statusFilter !== 'All' && statusFilter !== 'offline' ? 'opacity-40' : ''}`}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-status-offline" />
            <span className="text-portal-secondary">{t.common.offline}</span>
            <span className="font-mono text-[10px] text-portal-secondary">({statusCounts.offline})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
