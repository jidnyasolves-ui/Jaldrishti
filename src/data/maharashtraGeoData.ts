export interface DistrictGeoInfo {
  id: string;
  name: string;
  marathiName: string;
  hindiName: string;
  division: 'Konkan' | 'Nashik' | 'Pune' | 'Chhatrapati Sambhajinagar' | 'Amravati' | 'Nagpur';
  center: [number, number]; // [lat, lng]
  zoom: number;
  status: 'safe' | 'moderate' | 'warning' | 'critical';
  avgWaterLevel: number;
  rainfall30d: number;
  waterLevelChange: number; // + for depletion, - for recharge
  depletionRisk: 'Low' | 'Medium' | 'High' | 'Critical';
  activeStations: number;
  criticalStations: number;
  offlineStations: number;
  aquiferType: string;
  criticalTalukas: string[];
  talukas: string[];
  polygon: [number, number][];
}

export const MAHARASHTRA_BOUNDS: [[number, number], [number, number]] = [
  [15.5, 72.4], // South-West (Sindhudurg / Sea boundary)
  [22.2, 80.95], // North-East (Nandurbar / Gondia / Gadchiroli)
];

export const MAHARASHTRA_CENTER: [number, number] = [19.25, 76.45];

// Complete outer bounding mask around Maharashtra to mask out surrounding Indian states
export const MAHARASHTRA_OUTER_MASK: [number, number][] = [
  [5.0, 60.0],
  [5.0, 95.0],
  [35.0, 95.0],
  [35.0, 60.0],
  [5.0, 60.0],
];

// High-fidelity polygon boundaries and attributes for ALL 36 Maharashtra Districts
export const MAHARASHTRA_DISTRICTS: DistrictGeoInfo[] = [
  // 1. MUMBAI CITY
  {
    id: 'mumbai-city',
    name: 'Mumbai City',
    marathiName: 'मुंबई शहर',
    hindiName: 'मुंबई शहर',
    division: 'Konkan',
    center: [18.9600, 72.8250],
    zoom: 12,
    status: 'safe',
    avgWaterLevel: 5.4,
    rainfall30d: 62.4,
    waterLevelChange: -0.5,
    depletionRisk: 'Low',
    activeStations: 4,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Coastal Saline-Fresh Transition & Weathered Basalt',
    criticalTalukas: [],
    talukas: ['Mumbai City', 'Colaba', 'Fort', 'Malabar Hill', 'Dadar', 'Byculla', 'Sion'],
    polygon: [
      [19.04, 72.81], [19.04, 72.88], [18.98, 72.86], [18.90, 72.83],
      [18.92, 72.79], [18.97, 72.80], [19.04, 72.81]
    ]
  },

  // 2. MUMBAI SUBURBAN
  {
    id: 'mumbai-suburban',
    name: 'Mumbai Suburban',
    marathiName: 'मुंबई उपनगर',
    hindiName: 'मुंबई उपनगर',
    division: 'Konkan',
    center: [19.1300, 72.8700],
    zoom: 11,
    status: 'safe',
    avgWaterLevel: 5.8,
    rainfall30d: 59.2,
    waterLevelChange: -0.4,
    depletionRisk: 'Low',
    activeStations: 6,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Fractured Deccan Basalt & Coastal Alluvium',
    criticalTalukas: [],
    talukas: ['Andheri', 'Borivali', 'Kurla', 'Bandra', 'Goregaon', 'Ghatkopar', 'Mulund'],
    polygon: [
      [19.28, 72.78], [19.28, 72.96], [19.16, 72.96], [19.04, 72.88],
      [19.04, 72.81], [19.12, 72.81], [19.22, 72.78], [19.28, 72.78]
    ]
  },

  // 3. THANE
  {
    id: 'thane',
    name: 'Thane',
    marathiName: 'ठाणे',
    hindiName: 'ठाणे',
    division: 'Konkan',
    center: [19.2500, 73.1000],
    zoom: 10,
    status: 'safe',
    avgWaterLevel: 6.8,
    rainfall30d: 55.4,
    waterLevelChange: -0.5,
    depletionRisk: 'Low',
    activeStations: 8,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Ulhas Alluvium & Fractured Basalt',
    criticalTalukas: [],
    talukas: ['Thane', 'Kalyan', 'Murbad', 'Bhiwandi', 'Shahapur', 'Ulhasnagar', 'Ambarnath'],
    polygon: [
      [19.68, 72.95], [19.62, 73.55], [19.15, 73.65], [19.08, 73.20],
      [19.16, 72.96], [19.28, 72.96], [19.45, 72.90], [19.68, 72.95]
    ]
  },

  // 4. PALGHAR
  {
    id: 'palghar',
    name: 'Palghar',
    marathiName: 'पालघर',
    hindiName: 'पालघर',
    division: 'Konkan',
    center: [19.8500, 72.9200],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 6.2,
    rainfall30d: 56.8,
    waterLevelChange: -0.6,
    depletionRisk: 'Low',
    activeStations: 7,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Vaitarna Coastal Alluvium & Weathered Basalt',
    criticalTalukas: [],
    talukas: ['Palghar', 'Dahanu', 'Talasari', 'Jawhar', 'Mokhada', 'Vada', 'Vikramgad', 'Vasai'],
    polygon: [
      [20.32, 72.68], [20.25, 73.35], [19.75, 73.45], [19.62, 73.55],
      [19.68, 72.95], [19.38, 72.78], [19.70, 72.68], [20.32, 72.68]
    ]
  },

  // 5. RAIGAD
  {
    id: 'raigad',
    name: 'Raigad',
    marathiName: 'रायगड',
    hindiName: 'रायगढ़',
    division: 'Konkan',
    center: [18.5200, 73.1800],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 6.4,
    rainfall30d: 64.0,
    waterLevelChange: -0.7,
    depletionRisk: 'Low',
    activeStations: 8,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Konkan Basaltic Laterite & Coastal Alluvium',
    criticalTalukas: [],
    talukas: ['Alibag', 'Panvel', 'Uran', 'Karjat', 'Khalapur', 'Pen', 'Sudhagad', 'Roha', 'Mangaon', 'Tala', 'Mahad', 'Poladpur', 'Shrivardhan', 'Mhasla', 'Murud'],
    polygon: [
      [19.08, 72.85], [19.08, 73.45], [18.65, 73.60], [17.88, 73.65],
      [17.85, 73.05], [18.30, 72.88], [18.90, 72.80], [19.08, 72.85]
    ]
  },

  // 6. RATNAGIRI
  {
    id: 'ratnagiri',
    name: 'Ratnagiri',
    marathiName: 'रत्नागिरी',
    hindiName: 'रत्नागिरी',
    division: 'Konkan',
    center: [16.9900, 73.3100],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 6.0,
    rainfall30d: 76.5,
    waterLevelChange: -0.8,
    depletionRisk: 'Low',
    activeStations: 7,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Coastal Lateritic Aquifer & Hard Deccan Trap',
    criticalTalukas: [],
    talukas: ['Ratnagiri', 'Chiplun', 'Khed', 'Guhagar', 'Dapoli', 'Mandangad', 'Sangameshwar', 'Lanja', 'Rajapur'],
    polygon: [
      [18.05, 73.10], [17.88, 73.65], [17.40, 73.85], [16.48, 73.80],
      [16.48, 73.28], [17.15, 73.15], [17.75, 73.05], [18.05, 73.10]
    ]
  },

  // 7. SINDHUDURG
  {
    id: 'sindhudurg',
    name: 'Sindhudurg',
    marathiName: 'सिंधुदुर्ग',
    hindiName: 'सिंधुदुर्ग',
    division: 'Konkan',
    center: [16.1200, 73.6900],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 5.8,
    rainfall30d: 84.0,
    waterLevelChange: -0.9,
    depletionRisk: 'Low',
    activeStations: 6,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'High Permeability Laterite & Crystalline Traps',
    criticalTalukas: [],
    talukas: ['Kankavli', 'Kudal', 'Sawantwadi', 'Malvan', 'Vengurla', 'Devgad', 'Vaibhavwadi', 'Dodamarg'],
    polygon: [
      [16.60, 73.30], [16.48, 73.80], [16.10, 74.25], [15.60, 74.25],
      [15.60, 73.60], [16.05, 73.35], [16.60, 73.30]
    ]
  },

  // 8. NASHIK
  {
    id: 'nashik',
    name: 'Nashik',
    marathiName: 'नाशिक',
    hindiName: 'नासिक',
    division: 'Nashik',
    center: [20.0000, 73.8000],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 12.8,
    rainfall30d: 22.4,
    waterLevelChange: +0.2,
    depletionRisk: 'Medium',
    activeStations: 16,
    criticalStations: 2,
    offlineStations: 0,
    aquiferType: 'Upper Godavari Compact & Vesicular Basalt',
    criticalTalukas: ['Sinnar', 'Yeola'],
    talukas: ['Nashik', 'Niphad', 'Sinnar', 'Malegaon', 'Yeola', 'Dindori', 'Igatpuri', 'Trimbakeshwar', 'Kalwan', 'Baglan', 'Deola', 'Chandwad', 'Nandgaon', 'Surgana', 'Peint'],
    polygon: [
      [20.90, 73.40], [20.90, 74.30], [20.55, 74.80], [19.90, 74.75],
      [19.55, 74.20], [19.55, 73.50], [20.15, 73.30], [20.90, 73.40]
    ]
  },

  // 9. DHULE
  {
    id: 'dhule',
    name: 'Dhule',
    marathiName: 'धुळे',
    hindiName: 'धुले',
    division: 'Nashik',
    center: [20.9000, 74.7700],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 13.6,
    rainfall30d: 17.5,
    waterLevelChange: +0.4,
    depletionRisk: 'Medium',
    activeStations: 7,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Tapi-Panzara Valley Basalt & Alluvium',
    criticalTalukas: ['Sindkheda'],
    talukas: ['Dhule', 'Sakri', 'Shirpur', 'Sindkheda'],
    polygon: [
      [21.42, 74.35], [21.42, 75.10], [20.80, 75.15], [20.65, 74.65],
      [20.80, 74.00], [21.15, 74.00], [21.42, 74.35]
    ]
  },

  // 10. NANDURBAR
  {
    id: 'nandurbar',
    name: 'Nandurbar',
    marathiName: 'नंदुरबार',
    hindiName: 'नंदुरबार',
    division: 'Nashik',
    center: [21.3700, 74.2400],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 9.6,
    rainfall30d: 31.0,
    waterLevelChange: -0.3,
    depletionRisk: 'Low',
    activeStations: 6,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Satpura Hill Foot Alluvium & Basalt Traps',
    criticalTalukas: [],
    talukas: ['Nandurbar', 'Shahada', 'Taloda', 'Akkalkuwa', 'Akrani (Dhadgaon)', 'Navapur'],
    polygon: [
      [22.05, 73.80], [21.95, 74.75], [21.42, 74.75], [21.42, 74.35],
      [21.15, 73.85], [21.55, 73.70], [22.05, 73.80]
    ]
  },

  // 11. JALGAON
  {
    id: 'jalgaon',
    name: 'Jalgaon',
    marathiName: 'जळगाव',
    hindiName: 'जलगांव',
    division: 'Nashik',
    center: [21.0100, 75.5600],
    zoom: 9,
    status: 'critical',
    avgWaterLevel: 15.4,
    rainfall30d: 12.2,
    waterLevelChange: +1.2,
    depletionRisk: 'Critical',
    activeStations: 12,
    criticalStations: 4,
    offlineStations: 0,
    aquiferType: 'Tapi Basin Thick Alluvial Sand & Hard Basalt',
    criticalTalukas: ['Raver', 'Yawal', 'Chalisgaon', 'Amalner'],
    talukas: ['Jalgaon', 'Bhusawal', 'Chalisgaon', 'Amalner', 'Pachora', 'Jamner', 'Chopda', 'Raver', 'Yawal', 'Parola', 'Erandol', 'Bhadgaon', 'Bodwad', 'Dharangaon', 'Muktainagar'],
    polygon: [
      [21.45, 75.05], [21.45, 76.25], [20.75, 76.25], [20.30, 75.60],
      [20.30, 74.90], [20.80, 75.00], [21.45, 75.05]
    ]
  },

  // 12. AHILYANAGAR (AHMEDNAGAR)
  {
    id: 'ahilyanagar',
    name: 'Ahilyanagar',
    marathiName: 'अहिल्यानगर',
    hindiName: 'अहिल्यानगर',
    division: 'Nashik',
    center: [19.1000, 74.7500],
    zoom: 9,
    status: 'warning',
    avgWaterLevel: 13.9,
    rainfall30d: 16.5,
    waterLevelChange: +0.5,
    depletionRisk: 'High',
    activeStations: 13,
    criticalStations: 2,
    offlineStations: 0,
    aquiferType: 'Pravara-Mula Basin Weathered Basalt',
    criticalTalukas: ['Sangamner', 'Karjat', 'Jamkhed'],
    talukas: ['Nagar', 'Rahata', 'Sangamner', 'Kopargaon', 'Shrirampur', 'Nevasa', 'Shevgaon', 'Pathardi', 'Parner', 'Shrigonda', 'Karjat', 'Jamkhed', 'Akole', 'Rahuri'],
    polygon: [
      [19.95, 74.20], [19.90, 75.30], [18.90, 75.50], [18.35, 74.85],
      [18.75, 74.00], [19.35, 73.70], [19.95, 74.20]
    ]
  },

  // 13. PUNE
  {
    id: 'pune',
    name: 'Pune',
    marathiName: 'पुणे',
    hindiName: 'पुणे',
    division: 'Pune',
    center: [18.5200, 73.8600],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 9.4,
    rainfall30d: 28.6,
    waterLevelChange: -0.4,
    depletionRisk: 'Medium',
    activeStations: 14,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Weathered Deccan Basalt (Vesicular & Amygdaloidal)',
    criticalTalukas: ['Baramati (Over-stressed)', 'Indapur'],
    talukas: ['Haveli', 'Baramati', 'Maval', 'Khed', 'Shirur', 'Junnar', 'Daund', 'Indapur', 'Mulshi', 'Bhor', 'Purandar', 'Velhe', 'Ambegaon', 'Pune City'],
    polygon: [
      [19.25, 73.40], [19.20, 74.20], [18.70, 74.85], [18.25, 75.15],
      [17.90, 74.90], [18.05, 74.25], [18.20, 73.45], [18.70, 73.35],
      [19.25, 73.40]
    ]
  },

  // 14. SATARA
  {
    id: 'satara',
    name: 'Satara',
    marathiName: 'सातारा',
    hindiName: 'सातारा',
    division: 'Pune',
    center: [17.6800, 74.0000],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 8.7,
    rainfall30d: 34.2,
    waterLevelChange: -0.2,
    depletionRisk: 'Low',
    activeStations: 10,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Krishna Valley Massive & Jointed Basalt',
    criticalTalukas: ['Man', 'Khatav'],
    talukas: ['Satara', 'Karad', 'Wai', 'Mahabaleshwar', 'Phaltan', 'Man', 'Khatav', 'Koregaon', 'Patan', 'Jaoli', 'Khandala'],
    polygon: [
      [18.20, 73.55], [18.15, 74.65], [17.55, 74.75], [17.10, 74.15],
      [17.15, 73.65], [17.70, 73.50], [18.20, 73.55]
    ]
  },

  // 15. SANGLI
  {
    id: 'sangli',
    name: 'Sangli',
    marathiName: 'सांगली',
    hindiName: 'सांगली',
    division: 'Pune',
    center: [16.8500, 74.5800],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 11.2,
    rainfall30d: 22.0,
    waterLevelChange: +0.1,
    depletionRisk: 'Medium',
    activeStations: 8,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Krishna-Warna Alluvial Basalt Traps',
    criticalTalukas: ['Jat', 'Atpadi'],
    talukas: ['Miraj', 'Tasgaon', 'Khanapur', 'Atpadi', 'Kavathe Mahankal', 'Walwa', 'Shirala', 'Kadegaon', 'Jat', 'Palus'],
    polygon: [
      [17.45, 73.95], [17.40, 75.40], [16.80, 75.45], [16.65, 74.30],
      [17.10, 73.90], [17.45, 73.95]
    ]
  },

  // 16. KOLHAPUR
  {
    id: 'kolhapur',
    name: 'Kolhapur',
    marathiName: 'कोल्हापूर',
    hindiName: 'कोल्हापुर',
    division: 'Pune',
    center: [16.7000, 74.2400],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 7.2,
    rainfall30d: 42.0,
    waterLevelChange: -0.6,
    depletionRisk: 'Low',
    activeStations: 9,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Panchganga Alluvium & Laterite Capped Basalt',
    criticalTalukas: [],
    talukas: ['Karvir', 'Hatkanangle', 'Shirol', 'Kagal', 'Gadhinglaj', 'Chandgad', 'Radhanagari', 'Bhudargad', 'Panhala', 'Shahuwadi', 'Bavda', 'Ajra'],
    polygon: [
      [17.15, 73.65], [17.05, 74.65], [16.50, 74.65], [15.80, 74.35],
      [15.85, 73.90], [16.50, 73.65], [17.15, 73.65]
    ]
  },

  // 17. SOLAPUR
  {
    id: 'solapur',
    name: 'Solapur',
    marathiName: 'सोलापूर',
    hindiName: 'सोलापूर',
    division: 'Pune',
    center: [17.6600, 75.9100],
    zoom: 9,
    status: 'critical',
    avgWaterLevel: 16.2,
    rainfall30d: 8.4,
    waterLevelChange: +1.8,
    depletionRisk: 'High',
    activeStations: 11,
    criticalStations: 3,
    offlineStations: 0,
    aquiferType: 'Bhima-Sina Deep Jointed Dense Basalt',
    criticalTalukas: ['Pandharpur', 'Sangola', 'Barshi', 'Mangalwedha'],
    talukas: ['Solapur North', 'Solapur South', 'Pandharpur', 'Barshi', 'Akkalkot', 'Mohol', 'Madha', 'Karmala', 'Sangola', 'Malshiras', 'Mangalwedha'],
    polygon: [
      [18.45, 74.85], [18.30, 76.15], [17.75, 76.45], [17.15, 76.10],
      [17.15, 75.25], [17.65, 74.85], [18.45, 74.85]
    ]
  },

  // 18. CHHATRAPATI SAMBHAJINAGAR
  {
    id: 'chhatrapati-sambhajinagar',
    name: 'Chhatrapati Sambhajinagar',
    marathiName: 'छत्रपती संभाजीनगर',
    hindiName: 'छत्रपति संभाजीनगर',
    division: 'Chhatrapati Sambhajinagar',
    center: [19.8800, 75.3400],
    zoom: 9,
    status: 'warning',
    avgWaterLevel: 14.1,
    rainfall30d: 14.8,
    waterLevelChange: +0.6,
    depletionRisk: 'High',
    activeStations: 15,
    criticalStations: 2,
    offlineStations: 0,
    aquiferType: 'Marathwada Amygdaloidal & Jointed Basalt',
    criticalTalukas: ['Paithan', 'Vaijapur', 'Gangapur'],
    talukas: ['Aurangabad', 'Paithan', 'Vaijapur', 'Gangapur', 'Kannad', 'Khuldabad', 'Sillod', 'Soygaon', 'Phulambri'],
    polygon: [
      [20.60, 74.90], [20.60, 75.90], [20.00, 76.05], [19.45, 75.50],
      [19.50, 74.80], [20.10, 74.80], [20.60, 74.90]
    ]
  },

  // 19. JALNA
  {
    id: 'jalna',
    name: 'Jalna',
    marathiName: 'जालना',
    hindiName: 'जालना',
    division: 'Chhatrapati Sambhajinagar',
    center: [19.8400, 75.8800],
    zoom: 9,
    status: 'warning',
    avgWaterLevel: 14.4,
    rainfall30d: 13.6,
    waterLevelChange: +0.7,
    depletionRisk: 'High',
    activeStations: 8,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Dudhna-Kundalika Valley Basalt',
    criticalTalukas: ['Ambad', 'Ghansawangi'],
    talukas: ['Jalna', 'Bhokardan', 'Jafrabad', 'Badnapur', 'Ambad', 'Ghansawangi', 'Partur', 'Mantha'],
    polygon: [
      [20.35, 75.60], [20.35, 76.45], [19.40, 76.45], [19.30, 75.70],
      [19.90, 75.60], [20.35, 75.60]
    ]
  },

  // 20. BEED
  {
    id: 'beed',
    name: 'Beed',
    marathiName: 'बीड',
    hindiName: 'बीड',
    division: 'Chhatrapati Sambhajinagar',
    center: [18.9900, 75.7600],
    zoom: 9,
    status: 'warning',
    avgWaterLevel: 14.6,
    rainfall30d: 13.0,
    waterLevelChange: +0.8,
    depletionRisk: 'High',
    activeStations: 9,
    criticalStations: 2,
    offlineStations: 0,
    aquiferType: 'Godavari-Bindusara Fractured Traps',
    criticalTalukas: ['Ashti', 'Patoda', 'Ambajogai'],
    talukas: ['Beed', 'Georai', 'Majalgaon', 'Wadwani', 'Ashti', 'Patoda', 'Shirur (Kasar)', 'Kaij', 'Dharur', 'Parli (Vaijnath)', 'Ambajogai'],
    polygon: [
      [19.45, 75.20], [19.40, 76.45], [18.60, 76.45], [18.50, 75.40],
      [18.90, 75.10], [19.45, 75.20]
    ]
  },

  // 21. DHARASHIV (OSMANABAD)
  {
    id: 'dharashiv',
    name: 'Dharashiv',
    marathiName: 'धाराशिव',
    hindiName: 'धाराशिव',
    division: 'Chhatrapati Sambhajinagar',
    center: [18.1900, 76.0400],
    zoom: 9,
    status: 'critical',
    avgWaterLevel: 15.1,
    rainfall30d: 11.0,
    waterLevelChange: +1.1,
    depletionRisk: 'Critical',
    activeStations: 8,
    criticalStations: 2,
    offlineStations: 0,
    aquiferType: 'Balaghat Ridge Weathered Basalt Hardrock',
    criticalTalukas: ['Tuljapur', 'Omerga', 'Paranda'],
    talukas: ['Dharashiv', 'Tuljapur', 'Omerga', 'Lohara', 'Kallam', 'Bhum', 'Paranda', 'Washi'],
    polygon: [
      [18.75, 75.35], [18.70, 76.45], [17.65, 76.40], [17.80, 75.60],
      [18.40, 75.30], [18.75, 75.35]
    ]
  },

  // 22. LATUR
  {
    id: 'latur',
    name: 'Latur',
    marathiName: 'लातूर',
    hindiName: 'लातूर',
    division: 'Chhatrapati Sambhajinagar',
    center: [18.4100, 76.5600],
    zoom: 9,
    status: 'critical',
    avgWaterLevel: 15.8,
    rainfall30d: 11.0,
    waterLevelChange: +1.4,
    depletionRisk: 'Critical',
    activeStations: 8,
    criticalStations: 2,
    offlineStations: 0,
    aquiferType: 'Manjra Basin Fractured Dense Basalt',
    criticalTalukas: ['Ausa', 'Udgir', 'Nilanga'],
    talukas: ['Latur', 'Udgir', 'Ahmedpur', 'Ausa', 'Nilanga', 'Renapur', 'Chakur', 'Shirur Anantpal', 'Deoni', 'Jalkot'],
    polygon: [
      [18.90, 76.30], [18.90, 77.20], [18.25, 77.20], [17.90, 76.60],
      [18.20, 76.20], [18.90, 76.30]
    ]
  },

  // 23. NANDED
  {
    id: 'nanded',
    name: 'Nanded',
    marathiName: 'नांदेड',
    hindiName: 'नांदेड़',
    division: 'Chhatrapati Sambhajinagar',
    center: [19.1400, 77.3200],
    zoom: 9,
    status: 'warning',
    avgWaterLevel: 13.5,
    rainfall30d: 16.5,
    waterLevelChange: +0.5,
    depletionRisk: 'High',
    activeStations: 10,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Godavari-Penganga Basin Jointed Basalt',
    criticalTalukas: ['Bhokar', 'Mukhed', 'Deglur'],
    talukas: ['Nanded', 'Ardhapur', 'Mudkhed', 'Bhokar', 'Umri', 'Loha', 'Kandhar', 'Kinwat', 'Himayatnagar', 'Hadgaon', 'Mahoor', 'Deglur', 'Mukhed', 'Dharmabad', 'Biloli', 'Naigaon'],
    polygon: [
      [19.95, 77.10], [19.90, 78.20], [18.45, 78.00], [18.60, 76.90],
      [19.20, 77.00], [19.95, 77.10]
    ]
  },

  // 24. PARBHANI
  {
    id: 'parbhani',
    name: 'Parbhani',
    marathiName: 'परभणी',
    hindiName: 'परभणी',
    division: 'Chhatrapati Sambhajinagar',
    center: [19.2700, 76.7800],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 13.1,
    rainfall30d: 18.0,
    waterLevelChange: +0.3,
    depletionRisk: 'Medium',
    activeStations: 7,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Godavari Alluvial Basalt & Amygdaloids',
    criticalTalukas: ['Gangakhed'],
    talukas: ['Parbhani', 'Gangakhed', 'Sonpeth', 'Pathri', 'Manwath', 'Palam', 'Selu', 'Jintur', 'Purna'],
    polygon: [
      [19.65, 76.40], [19.65, 77.15], [18.85, 77.15], [18.85, 76.40],
      [19.65, 76.40]
    ]
  },

  // 25. HINGOLI
  {
    id: 'hingoli',
    name: 'Hingoli',
    marathiName: 'हिंगोली',
    hindiName: 'हिंगोली',
    division: 'Chhatrapati Sambhajinagar',
    center: [19.7200, 77.1500],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 12.5,
    rainfall30d: 21.0,
    waterLevelChange: +0.1,
    depletionRisk: 'Medium',
    activeStations: 6,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Kayadhu Basin Vesicular Basalt',
    criticalTalukas: [],
    talukas: ['Hingoli', 'Sengaon', 'Kalamnuri', 'Basmath', 'Aundha Nagnath'],
    polygon: [
      [19.95, 76.80], [19.95, 77.60], [19.35, 77.50], [19.35, 76.80],
      [19.95, 76.80]
    ]
  },

  // 26. AMRAVATI
  {
    id: 'amravati',
    name: 'Amravati',
    marathiName: 'अमरावती',
    hindiName: 'अमरावती',
    division: 'Amravati',
    center: [20.9400, 77.7800],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 11.6,
    rainfall30d: 26.0,
    waterLevelChange: +0.2,
    depletionRisk: 'Medium',
    activeStations: 12,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Purna Basin Multi-Layered Deep Alluvium & Basalt',
    criticalTalukas: ['Morshi', 'Warud (Orange Belt Saline/Over-extracted)'],
    talukas: ['Amravati', 'Achalpur', 'Chandur Bazar', 'Morshi', 'Warud', 'Daryapur', 'Anjangaon Surji', 'Chandur Railway', 'Dhamangaon Railway', 'Nandgaon Khandeshwar', 'Teosa', 'Dharni', 'Chikhaldara'],
    polygon: [
      [21.75, 76.80], [21.70, 78.25], [20.80, 78.10], [20.55, 77.40],
      [20.90, 77.00], [21.75, 76.80]
    ]
  },

  // 27. AKOLA
  {
    id: 'akola',
    name: 'Akola',
    marathiName: 'अकोला',
    hindiName: 'अकोला',
    division: 'Amravati',
    center: [20.7000, 77.0100],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 12.9,
    rainfall30d: 20.5,
    waterLevelChange: +0.3,
    depletionRisk: 'Medium',
    activeStations: 7,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Purna Saline Ground-Water Zone & Basalt Hardrock',
    criticalTalukas: ['Murtizapur', 'Akot'],
    talukas: ['Akola', 'Akot', 'Telhara', 'Balapur', 'Patur', 'Murtizapur', 'Barshitakli'],
    polygon: [
      [21.25, 76.70], [21.25, 77.40], [20.30, 77.40], [20.30, 76.70],
      [21.25, 76.70]
    ]
  },

  // 28. BULDHANA
  {
    id: 'buldhana',
    name: 'Buldhana',
    marathiName: 'बुलढाणा',
    hindiName: 'बुलढाणा',
    division: 'Amravati',
    center: [20.5300, 76.1800],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 12.4,
    rainfall30d: 21.5,
    waterLevelChange: +0.2,
    depletionRisk: 'Medium',
    activeStations: 8,
    criticalStations: 0,
    offlineStations: 1,
    aquiferType: 'Penganga-Purna Catchment Weathered Basalt',
    criticalTalukas: ['Malkapur', 'Shegaon'],
    talukas: ['Buldhana', 'Chikhli', 'Deulgaon Raja', 'Jalgaon (Jamod)', 'Sangrampur', 'Malkapur', 'Motala', 'Nandura', 'Khamgaon', 'Shegaon', 'Mehkar', 'Sindkhed Raja', 'Lonar'],
    polygon: [
      [21.30, 75.95], [21.30, 76.90], [19.90, 76.85], [19.90, 75.95],
      [21.30, 75.95]
    ]
  },

  // 29. WASHIM
  {
    id: 'washim',
    name: 'Washim',
    marathiName: 'वाशीम',
    hindiName: 'वाशिम',
    division: 'Amravati',
    center: [20.1100, 77.1300],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 12.2,
    rainfall30d: 23.0,
    waterLevelChange: +0.1,
    depletionRisk: 'Medium',
    activeStations: 6,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Penganga Valley Jointed Basalt',
    criticalTalukas: [],
    talukas: ['Washim', 'Malegaon', 'Risod', 'Mangrulpir', 'Karanja', 'Manora'],
    polygon: [
      [20.65, 76.75], [20.65, 77.50], [19.85, 77.50], [19.85, 76.75],
      [20.65, 76.75]
    ]
  },

  // 30. YAVATMAL
  {
    id: 'yavatmal',
    name: 'Yavatmal',
    marathiName: 'यवतमाळ',
    hindiName: 'यवतमाल',
    division: 'Amravati',
    center: [20.3900, 78.1300],
    zoom: 9,
    status: 'moderate',
    avgWaterLevel: 11.8,
    rainfall30d: 25.4,
    waterLevelChange: +0.2,
    depletionRisk: 'Medium',
    activeStations: 10,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Wardha-Penganga Sandstone & Basalt Hardrock',
    criticalTalukas: ['Pusad', 'Umarkhed'],
    talukas: ['Yavatmal', 'Arni', 'Babhulgaon', 'Kalamb', 'Darwha', 'Digras', 'Ner', 'Pusad', 'Umarkhed', 'Mahagaon', 'Kelapur', 'Ralegaon', 'Ghatanji', 'Wani', 'Maregaon', 'Zari-Jamani'],
    polygon: [
      [20.75, 77.30], [20.70, 79.15], [19.50, 79.15], [19.50, 77.35],
      [20.75, 77.30]
    ]
  },

  // 31. NAGPUR
  {
    id: 'nagpur',
    name: 'Nagpur',
    marathiName: 'नागपूर',
    hindiName: 'नागपुर',
    division: 'Nagpur',
    center: [21.1500, 79.0900],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 9.8,
    rainfall30d: 31.5,
    waterLevelChange: -0.1,
    depletionRisk: 'Low',
    activeStations: 18,
    criticalStations: 1,
    offlineStations: 0,
    aquiferType: 'Gondwana Sandstone & Metamorphic Basalt Traps',
    criticalTalukas: ['Katol (Citrus Zone Over-draft)'],
    talukas: ['Nagpur Urban', 'Nagpur Rural', 'Kamptee', 'Hingna', 'Katol', 'Narkhed', 'Savner', 'Kalameshwar', 'Ramtek', 'Parseoni', 'Mouda', 'Umred', 'Kuhi', 'Bhiwapur'],
    polygon: [
      [21.75, 78.50], [21.65, 79.60], [21.10, 79.65], [20.60, 79.20],
      [20.75, 78.60], [21.30, 78.35], [21.75, 78.50]
    ]
  },

  // 32. WARDHA
  {
    id: 'wardha',
    name: 'Wardha',
    marathiName: 'वर्धा',
    hindiName: 'वर्धा',
    division: 'Nagpur',
    center: [20.7400, 78.6000],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 9.2,
    rainfall30d: 33.0,
    waterLevelChange: -0.2,
    depletionRisk: 'Low',
    activeStations: 8,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Wardha Valley Alluvium & Weathered Traps',
    criticalTalukas: [],
    talukas: ['Wardha', 'Deoli', 'Seloo', 'Arvi', 'Ashti', 'Karanja', 'Hinganghat', 'Samudrapur'],
    polygon: [
      [21.15, 78.10], [21.15, 78.95], [20.30, 79.10], [20.30, 78.20],
      [21.15, 78.10]
    ]
  },

  // 33. BHANDARA
  {
    id: 'bhandara',
    name: 'Bhandara',
    marathiName: 'भंडारा',
    hindiName: 'भंडारा',
    division: 'Nagpur',
    center: [21.1700, 79.6500],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 8.2,
    rainfall30d: 39.0,
    waterLevelChange: -0.4,
    depletionRisk: 'Low',
    activeStations: 7,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Wainganga Basin Archaean Metamorphic & Gneiss',
    criticalTalukas: [],
    talukas: ['Bhandara', 'Tumsar', 'Pauni', 'Mohadi', 'Sakoli', 'Lakhani', 'Lakhandur'],
    polygon: [
      [21.65, 79.45], [21.65, 80.10], [20.80, 80.10], [20.80, 79.45],
      [21.65, 79.45]
    ]
  },

  // 34. GONDIA
  {
    id: 'gondia',
    name: 'Gondia',
    marathiName: 'गोंदिया',
    hindiName: 'गोंदिया',
    division: 'Nagpur',
    center: [21.4600, 80.2000],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 7.9,
    rainfall30d: 44.5,
    waterLevelChange: -0.5,
    depletionRisk: 'Low',
    activeStations: 7,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Bagh River Basin Archaean Schists & Granites',
    criticalTalukas: [],
    talukas: ['Gondia', 'Tirora', 'Goregaon', 'Arjuni Morgaon', 'Deori', 'Salekasa', 'Amgaon', 'Sadak Arjuni'],
    polygon: [
      [21.80, 79.85], [21.80, 80.70], [20.65, 80.70], [20.65, 79.85],
      [21.80, 79.85]
    ]
  },

  // 35. CHANDRAPUR
  {
    id: 'chandrapur',
    name: 'Chandrapur',
    marathiName: 'चंद्रपूर',
    hindiName: 'चंद्रपुर',
    division: 'Nagpur',
    center: [19.9600, 79.3000],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 8.5,
    rainfall30d: 34.0,
    waterLevelChange: -0.3,
    depletionRisk: 'Low',
    activeStations: 11,
    criticalStations: 0,
    offlineStations: 0,
    aquiferType: 'Gondwana Sandstone & Wardha-Eraich Alluvium',
    criticalTalukas: [],
    talukas: ['Chandrapur', 'Warora', 'Bhadravati', 'Chimur', 'Nagbhid', 'Sindewahi', 'Brahmapuri', 'Mul', 'Saoli', 'Gondpipri', 'Korpana', 'Rajura', 'Jiwati', 'Ballarpur', 'Pombhurna'],
    polygon: [
      [20.80, 78.85], [20.70, 79.95], [19.45, 79.90], [19.30, 78.90],
      [20.80, 78.85]
    ]
  },

  // 36. GADCHIROLI
  {
    id: 'gadchiroli',
    name: 'Gadchiroli',
    marathiName: 'गडचिरोली',
    hindiName: 'गडचिरोली',
    division: 'Nagpur',
    center: [20.1800, 80.0000],
    zoom: 9,
    status: 'safe',
    avgWaterLevel: 7.6,
    rainfall30d: 48.0,
    waterLevelChange: -0.6,
    depletionRisk: 'Low',
    activeStations: 8,
    criticalStations: 0,
    offlineStations: 1,
    aquiferType: 'Godavari-Pranhita Crystalline Hardrock & Gondwanas',
    criticalTalukas: [],
    talukas: ['Gadchiroli', 'Dhanora', 'Chamorshi', 'Armori', 'Kurkheda', 'Korchi', 'Aheri', 'Etapalli', 'Bhamragad', 'Sironcha', 'Mulchera', 'Desaiganj (Wadsa)'],
    polygon: [
      [20.90, 79.75], [20.70, 80.95], [18.70, 80.35], [18.85, 79.75],
      [19.65, 79.75], [20.90, 79.75]
    ]
  }
];
