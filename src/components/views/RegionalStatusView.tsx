import React, { useState } from 'react';
import { 
  CloudRain, 
  AlertTriangle, 
  Layers, 
  FileText, 
  TrendingDown,
} from 'lucide-react';
import { DistrictInfo, StationData } from '../../types';
import { useTranslation } from '../../i18n/LanguageContext';
import { MaharashtraGroundwaterMap } from '../common/MaharashtraGroundwaterMap';
import { MAHARASHTRA_DISTRICTS } from '../../data/maharashtraGeoData';

interface RegionalStatusViewProps {
  districts: DistrictInfo[];
  stations?: StationData[];
  onOpenReportModal: () => void;
  onSelectStation?: (station: StationData) => void;
}

export const RegionalStatusView: React.FC<RegionalStatusViewProps> = ({
  districts,
  stations = [],
  onOpenReportModal,
  onSelectStation,
}) => {
  const { t, tDistrict, tStatus } = useTranslation();
  const [selectedDistrictName, setSelectedDistrictName] = useState<string>('Pune');
  const [selectedTaluka, setSelectedTaluka] = useState<string>('Haveli');
  const [selectedVillage, setSelectedVillage] = useState<string>('Khadakwasla');

  const currentDistrict =
    districts.find((d) => d.name.toLowerCase() === selectedDistrictName.toLowerCase()) ||
    districts[0];

  const talukaMap: Record<string, string[]> = {
    Pune: ['Haveli', 'Baramati', 'Shirur', 'Khed', 'Maval', 'Ambegaon'],
    Jalgaon: ['Raver', 'Bhusawal', 'Yawal', 'Chopda', 'Jamner', 'Pachora'],
    Nashik: ['Dindori', 'Niphad', 'Malegaon', 'Sinnar', 'Igatpuri', 'Kalwan'],
    Solapur: ['Pandharpur', 'Barshi', 'Mohol', 'Madha', 'Karmala', 'Sangola'],
    'Chhatrapati Sambhajinagar': ['Paithan', 'Gangapur', 'Vaijapur', 'Sillod', 'Kannad'],
    Satara: ['Karad', 'Wai', 'Phaltan', 'Mahabaleshwar', 'Koregaon'],
    Kolhapur: ['Karveer', 'Hatkanangle', 'Shirol', 'Radhanagari', 'Kagal'],
    Latur: ['Ausa', 'Nilanga', 'Udgir', 'Renapur', 'Chakur'],
    Ahmednagar: ['Nagar', 'Sangamner', 'Rahuri', 'Shrirampur', 'Kopargaon'],
    Nagpur: ['Nagpur Rural', 'Kamptee', 'Hingna', 'Katol', 'Savner'],
    Amravati: ['Amravati', 'Achalpur', 'Chandur', 'Morshi', 'Warud'],
    Thane: ['Thane', 'Kalyan', 'Bhiwandi', 'Ulhasnagar', 'Murbad'],
    Mumbai: ['Mumbai City', 'Mumbai Suburban', 'Kurla', 'Andheri', 'Borivali'],
  };

  const villageMap: Record<string, string[]> = {
    Haveli: ['Khadakwasla', 'Wagholi', 'Uruli Kanchan', 'Manjari', 'Donje'],
    Raver: ['Khiroda', 'Savda', 'Nimbhora', 'Faizpur', 'Raver Central'],
    Dindori: ['Panchavati Border', 'Vani', 'Janori', 'Khedgaon', 'Dindori Rural'],
    Pandharpur: ['Karkamb', 'Wakhari', 'Tungat', 'Korti', 'Bhalwani'],
    Paithan: ['Apegaon', 'Bidakkin', 'Balepir', 'Shekta', 'Pachod'],
  };

  const currentDistrictGeo = MAHARASHTRA_DISTRICTS.find(
    (d) => d.name.toLowerCase() === selectedDistrictName.toLowerCase() ||
           (selectedDistrictName.toLowerCase() === 'ahmednagar' && d.name.toLowerCase() === 'ahilyanagar') ||
           (selectedDistrictName.toLowerCase() === 'ahilyanagar' && d.name.toLowerCase() === 'ahmednagar')
  );

  const availableTalukas = currentDistrictGeo?.talukas || talukaMap[currentDistrict.name] || ['Central', 'Rural'];
  const availableVillages = villageMap[selectedTaluka] || ['Sector 1', 'Sector 2', 'Village Central'];

  // Handle district selection from the map or dropdown
  const handleDistrictSelect = (districtName: string) => {
    setSelectedDistrictName(districtName);
    const foundGeo = MAHARASHTRA_DISTRICTS.find(
      (d) => d.name.toLowerCase() === districtName.toLowerCase() ||
             (districtName.toLowerCase() === 'ahmednagar' && d.name.toLowerCase() === 'ahilyanagar') ||
             (districtName.toLowerCase() === 'ahilyanagar' && d.name.toLowerCase() === 'ahmednagar')
    );
    const newTalukas = foundGeo?.talukas || talukaMap[districtName] || ['Central'];
    setSelectedTaluka(newTalukas[0]);
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Title & Hierarchy Filter Dropdowns */}
      <div className="space-y-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-portal-text">{t.regional.title}</h2>
          <p className="text-xs text-portal-secondary">{t.regional.subtitle}</p>
        </div>

        {/* 4 Hierarchical Selectors */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* State / Region */}
          <div className="rounded-lg border border-portal bg-portal-card p-2.5">
            <label className="block text-[10px] font-bold text-portal-secondary uppercase">{t.regional.stateRegion}</label>
            <select className="w-full bg-transparent text-xs font-semibold text-portal-text focus:outline-none mt-0.5">
              <option>{t.nav.statewideMH}</option>
            </select>
          </div>

          {/* District */}
          <div className="rounded-lg border border-portal bg-portal-card p-2.5">
            <label className="block text-[10px] font-bold text-portal-secondary uppercase">{t.regional.district}</label>
            <select
              value={selectedDistrictName}
              onChange={(e) => handleDistrictSelect(e.target.value)}
              className="w-full bg-transparent text-xs font-semibold text-portal-text focus:outline-none mt-0.5"
            >
              {MAHARASHTRA_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>
                  {tDistrict(d.name)}
                </option>
              ))}
            </select>
          </div>

          {/* Taluka */}
          <div className="rounded-lg border border-portal bg-portal-card p-2.5">
            <label className="block text-[10px] font-bold text-portal-secondary uppercase">{t.regional.taluka}</label>
            <select
              value={selectedTaluka}
              onChange={(e) => setSelectedTaluka(e.target.value)}
              className="w-full bg-transparent text-xs font-semibold text-portal-text focus:outline-none mt-0.5"
            >
              {availableTalukas.map((tName) => (
                <option key={tName} value={tName}>
                  {tName}
                </option>
              ))}
            </select>
          </div>

          {/* Village */}
          <div className="rounded-lg border border-portal bg-portal-card p-2.5">
            <label className="block text-[10px] font-bold text-portal-secondary uppercase">{t.regional.village}</label>
            <select
              value={selectedVillage}
              onChange={(e) => setSelectedVillage(e.target.value)}
              className="w-full bg-transparent text-xs font-semibold text-portal-text focus:outline-none mt-0.5"
            >
              {availableVillages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Content: Map Visualizer (Left) + Region Details (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Maharashtra Interactive Map Canvas */}
        <div className="lg:col-span-8 rounded-xl border border-portal bg-portal-card p-4 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-portal">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-portal-secondary">MAHARASHTRA</span>
              <h3 className="text-sm font-bold text-portal-text">{t.regional.mapHeading}</h3>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-portal-card-subtle text-[11px] font-mono text-portal-secondary">
              <Layers className="h-3.5 w-3.5 text-portal-primary" />
              <span>{t.regional.layerActive}</span>
            </div>
          </div>

          {/* Real Leaflet Map of Maharashtra */}
          <div className="my-3">
            <MaharashtraGroundwaterMap
              stations={stations}
              selectedDistrict={selectedDistrictName}
              onDistrictChange={handleDistrictSelect}
              onSelectStation={onSelectStation}
              heightClass="h-[460px]"
              showFilters={true}
            />
          </div>

          {/* Map Status Legends */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-portal text-xs text-portal-secondary">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-status-safe" />
              {t.regional.safeZone}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-status-warning" />
              {t.regional.semiCriticalZone}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="h-2.5 w-2.5 rounded-full bg-status-critical" />
              {t.regional.criticalZone}
            </span>
          </div>
        </div>

        {/* Right: Region Details Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-xl border border-portal bg-portal-card p-5 shadow-xs space-y-4">
            {/* Header */}
            <div className="pb-3 border-b border-portal">
              <span className="text-[10px] font-bold uppercase tracking-wider text-portal-secondary">{t.regional.selectedLocation}</span>
              <h3 className="text-base font-bold text-portal-text mt-0.5">
                {tDistrict(currentDistrict.name)}, {t.nav.stateTag} ({selectedTaluka})
              </h3>
              <p className="text-xs text-portal-secondary font-medium mt-0.5">
                {t.regional.villageSector}: {selectedVillage}
              </p>
            </div>

            {/* Metric 1: Average Water Level */}
            <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
              <span className="text-[11px] font-semibold text-portal-secondary">{t.regional.avgWaterLevel}</span>
              <div className="flex items-baseline justify-between mt-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold font-mono text-portal-text">
                    {currentDistrict.avgWaterLevel}
                  </span>
                  <span className="text-xs font-bold text-portal-secondary">{t.common.mbgl}</span>
                </div>
                <span className="flex items-center gap-0.5 text-xs font-bold text-status-safe font-mono">
                  <TrendingDown className="h-3.5 w-3.5" />
                  +0.4m bgl
                </span>
              </div>
            </div>

            {/* Metric 2: Cumulative Rainfall (30 Days) */}
            <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
              <span className="text-[11px] font-semibold text-portal-secondary">{t.regional.rainfall30d}</span>
              <div className="flex items-baseline gap-1 mt-1">
                <CloudRain className="h-4 w-4 text-portal-primary" />
                <span className="text-2xl font-extrabold font-mono text-portal-text">
                  {currentDistrict.rainfall30d}
                </span>
                <span className="text-xs font-bold text-portal-secondary">{t.common.mm}</span>
              </div>
            </div>

            {/* Metric 3 & 4: Aquifer Status & Depletion Risk */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
                <span className="text-[10px] font-bold uppercase text-portal-secondary">{t.regional.aquiferStatus}</span>
                <div className="mt-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                      currentDistrict.status === 'safe'
                        ? 'bg-status-safe/20 text-status-safe'
                        : currentDistrict.status === 'critical'
                        ? 'bg-status-critical/20 text-status-critical'
                        : 'bg-status-moderate/20 text-status-moderate'
                    }`}
                  >
                    • {tStatus(currentDistrict.status)}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-portal bg-portal-card-subtle p-3">
                <span className="text-[10px] font-bold uppercase text-portal-secondary">{t.regional.depletionRisk}</span>
                <div className="mt-1.5">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold ${
                      currentDistrict.depletionRisk === 'Low'
                        ? 'bg-status-safe/20 text-status-safe'
                        : currentDistrict.depletionRisk === 'Critical'
                        ? 'bg-status-critical/20 text-status-critical'
                        : 'bg-status-warning/20 text-status-warning'
                    }`}
                  >
                    • {currentDistrict.depletionRisk}
                  </span>
                </div>
              </div>
            </div>

            {/* View Regional Report Button */}
            <button
              onClick={onOpenReportModal}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-portal-primary text-white py-2.5 text-xs font-semibold hover:opacity-95 shadow-xs transition-all active:scale-[0.99]"
            >
              <FileText className="h-4 w-4" />
              <span>{t.regional.viewReportBtn}</span>
            </button>
          </div>

          {/* Critical Depletion Alert Callout Card */}
          <div className="rounded-xl border border-status-critical/30 bg-status-critical/10 p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-status-critical">
              <AlertTriangle className="h-4 w-4" />
              <h4 className="text-xs font-bold">{t.regional.alertTitle}</h4>
            </div>
            <p className="text-xs text-portal-text/90 leading-relaxed">
              {t.regional.alertDesc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

