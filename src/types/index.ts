export type StatusType = 'safe' | 'moderate' | 'warning' | 'critical' | 'offline';

export interface StationData {
  id: string;
  name: string;
  district: string;
  taluka: string;
  waterLevel: number; // in meters below ground level (m bgl)
  previousLevel: number;
  battery: number; // percentage
  signal: number; // percentage
  status: StatusType;
  lastUpdated: string;
  lat: number;
  lng: number;
  aquiferType: string;
  depthCapacity: number; // total well depth in meters
  historical7Days: number[];
}

export interface DistrictInfo {
  name: string;
  marathiName: string;
  division: 'Konkan' | 'Pune' | 'Nashik' | 'Chhatrapati Sambhajinagar' | 'Amravati' | 'Nagpur';
  avgWaterLevel: number;
  waterLevelChange: number; // positive = increased depth / dropped water table
  rainfall30d: number; // in mm
  status: StatusType;
  depletionRisk: 'Low' | 'Medium' | 'High' | 'Critical';
  activeStations: number;
  criticalStations: number;
  coordinates: [number, number]; // [x, y] in svg canvas or [lat, lng]
}

export interface ComplaintTicket {
  id: string;
  district: string;
  complainant: string;
  description: string;
  status: 'Open' | 'In-Progress' | 'Resolved';
  date: string;
  priority: 'Low' | 'Medium' | 'High';
}

export interface NotificationItem {
  id: string;
  title: string;
  station: string;
  district: string;
  type: 'critical' | 'warning' | 'info' | 'maintenance';
  timestamp: string;
  read: boolean;
}

export interface ReportItem {
  id: string;
  title: string;
  category: string;
  district: string;
  date: string;
  fileSize: string;
  format: 'PDF' | 'CSV' | 'XLSX';
}

export interface ForecastDataPoint {
  day: string;
  dateStr: string;
  predictedLevel: number;
  lowerBound: number;
  upperBound: number;
  rainfallForecast: number;
}
