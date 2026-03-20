export type ProjectStatus = 'on_track' | 'delayed' | 'critical' | 'stalled';
export type ProjectStage = 'foundation' | 'structure' | 'cladding' | 'finishing' | 'completed';
export type AlertSeverity = 'info' | 'warning' | 'critical';

export interface Project {
  id: string;
  name: string;
  developer: string;
  location: string;
  city: string;
  lat: number;
  lng: number;
  totalUnits: number;
  reraId: string;
  startDate: string;
  expectedCompletion: string;
  currentStage: ProjectStage;
  progressPct: number;
  riskScore: number;
  delayProbability: number;
  status: ProjectStatus;
  imageUrl: string;
  price: string;
}

export interface ProgressPoint {
  date: string;
  progress: number;
  expected: number;
}

export interface Alert {
  id: string;
  projectId: string;
  projectName: string;
  severity: AlertSeverity;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Mahagun Mywoods Phase 3',
    developer: 'Mahagun Group',
    location: 'Sector 16C, Greater Noida West',
    city: 'Greater Noida',
    lat: 28.5706,
    lng: 77.3272,
    totalUnits: 1200,
    reraId: 'UPRERAPRJ123456',
    startDate: '2021-04-01',
    expectedCompletion: '2024-12-31',
    currentStage: 'structure',
    progressPct: 34,
    riskScore: 78,
    delayProbability: 0.82,
    status: 'critical',
    imageUrl: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    price: '₹45L – ₹85L',
  },
  {
    id: 'p2',
    name: 'Godrej Nurture',
    developer: 'Godrej Properties',
    location: 'Sector 150, Noida',
    city: 'Noida',
    lat: 28.5012,
    lng: 77.3929,
    totalUnits: 560,
    reraId: 'UPRERAPRJ234567',
    startDate: '2022-01-15',
    expectedCompletion: '2025-06-30',
    currentStage: 'finishing',
    progressPct: 88,
    riskScore: 22,
    delayProbability: 0.12,
    status: 'on_track',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
    price: '₹1.1Cr – ₹1.8Cr',
  },
  {
    id: 'p3',
    name: 'Supertech Eco Village 2',
    developer: 'Supertech Ltd',
    location: 'Sector 16B, Greater Noida West',
    city: 'Greater Noida',
    lat: 28.5842,
    lng: 77.3198,
    totalUnits: 2400,
    reraId: 'UPRERAPRJ345678',
    startDate: '2019-06-01',
    expectedCompletion: '2023-12-31',
    currentStage: 'foundation',
    progressPct: 8,
    riskScore: 96,
    delayProbability: 0.97,
    status: 'stalled',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    price: '₹28L – ₹55L',
  },
  {
    id: 'p4',
    name: 'DLF The Crest',
    developer: 'DLF Limited',
    location: 'Sector 54, Gurugram',
    city: 'Gurugram',
    lat: 28.4401,
    lng: 77.0954,
    totalUnits: 380,
    reraId: 'HRERAGRG456789',
    startDate: '2022-03-01',
    expectedCompletion: '2025-09-30',
    currentStage: 'cladding',
    progressPct: 72,
    riskScore: 31,
    delayProbability: 0.18,
    status: 'on_track',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    price: '₹3.2Cr – ₹6.5Cr',
  },
  {
    id: 'p5',
    name: 'Lodha Palava Phase 2',
    developer: 'Lodha Group',
    location: 'Dombivli, Mumbai MMR',
    city: 'Mumbai',
    lat: 19.2183,
    lng: 73.0876,
    totalUnits: 3200,
    reraId: 'P51700023456',
    startDate: '2021-09-01',
    expectedCompletion: '2025-03-31',
    currentStage: 'structure',
    progressPct: 58,
    riskScore: 44,
    delayProbability: 0.38,
    status: 'delayed',
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    price: '₹55L – ₹1.2Cr',
  },
  {
    id: 'p6',
    name: 'Prestige Falcon City',
    developer: 'Prestige Group',
    location: 'Kanakapura Road, Bengaluru',
    city: 'Bengaluru',
    lat: 12.8746,
    lng: 77.5946,
    totalUnits: 4200,
    reraId: 'PRM/KA/RERA/1251/446/PR/230223/001234',
    startDate: '2020-11-01',
    expectedCompletion: '2024-12-31',
    currentStage: 'finishing',
    progressPct: 82,
    riskScore: 28,
    delayProbability: 0.21,
    status: 'on_track',
    imageUrl: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80',
    price: '₹75L – ₹2.1Cr',
  },
  {
    id: 'p7',
    name: 'Jaypee Wish Town',
    developer: 'Jaypee Group',
    location: 'Sector 128, Noida',
    city: 'Noida',
    lat: 28.5127,
    lng: 77.3498,
    totalUnits: 15000,
    reraId: 'UPRERAPRJ567890',
    startDate: '2012-01-01',
    expectedCompletion: '2020-12-31',
    currentStage: 'foundation',
    progressPct: 5,
    riskScore: 99,
    delayProbability: 0.99,
    status: 'stalled',
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80',
    price: '₹35L – ₹90L',
  },
  {
    id: 'p8',
    name: 'Mahindra Happinest Palghar',
    developer: 'Mahindra Lifespaces',
    location: 'Palghar, Mumbai MMR',
    city: 'Mumbai',
    lat: 19.6969,
    lng: 72.7649,
    totalUnits: 1100,
    reraId: 'P99000037890',
    startDate: '2022-07-01',
    expectedCompletion: '2025-12-31',
    currentStage: 'structure',
    progressPct: 42,
    riskScore: 38,
    delayProbability: 0.29,
    status: 'on_track',
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
    price: '₹25L – ₹45L',
  },
  {
    id: 'p9',
    name: 'Brigade Utopia',
    developer: 'Brigade Group',
    location: 'Varthur, Bengaluru',
    city: 'Bengaluru',
    lat: 12.9387,
    lng: 77.7497,
    totalUnits: 2100,
    reraId: 'PRM/KA/RERA/1251/310/PR/201022/005678',
    startDate: '2021-02-01',
    expectedCompletion: '2025-06-30',
    currentStage: 'cladding',
    progressPct: 65,
    riskScore: 42,
    delayProbability: 0.34,
    status: 'delayed',
    imageUrl: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80',
    price: '₹65L – ₹1.4Cr',
  },
  {
    id: 'p10',
    name: 'Omaxe Celestia Royal',
    developer: 'Omaxe Ltd',
    location: 'Sector 93, Greater Noida',
    city: 'Greater Noida',
    lat: 28.5418,
    lng: 77.3812,
    totalUnits: 850,
    reraId: 'UPRERAPRJ678901',
    startDate: '2020-03-01',
    expectedCompletion: '2024-06-30',
    currentStage: 'structure',
    progressPct: 28,
    riskScore: 85,
    delayProbability: 0.88,
    status: 'critical',
    imageUrl: 'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80',
    price: '₹38L – ₹72L',
  },
];

export const getProgressHistory = (projectId: string): ProgressPoint[] => {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return [];
  
  const months = 12;
  const finalProgress = project.progressPct;
  const history: ProgressPoint[] = [];
  
  for (let i = months; i >= 0; i--) {
    const date = new Date();
    date.setMonth(date.getMonth() - i);
    const monthLabel = date.toLocaleString('default', { month: 'short', year: '2-digit' });
    const expectedProgress = Math.min(100, Math.round((months - i) / months * (finalProgress + 20)));
    const actualProgress = Math.max(0, Math.round(expectedProgress * (project.status === 'stalled' ? 0.3 : project.status === 'critical' ? 0.65 : 0.92) + (Math.random() - 0.5) * 5));
    
    history.push({
      date: monthLabel,
      progress: Math.min(finalProgress, actualProgress),
      expected: Math.min(100, expectedProgress),
    });
  }
  
  return history;
};

export const ALERTS: Alert[] = [
  {
    id: 'a1',
    projectId: 'p3',
    projectName: 'Supertech Eco Village 2',
    severity: 'critical',
    title: 'Construction Activity Stopped',
    message: 'Satellite imagery shows zero construction activity for 90+ days. Developer bank accounts frozen per court orders. RERA complaint filed.',
    isRead: false,
    createdAt: '2024-12-20T09:15:00Z',
  },
  {
    id: 'a2',
    projectId: 'p1',
    projectName: 'Mahagun Mywoods Phase 3',
    severity: 'critical',
    title: 'Severe Delay Predicted — 18+ Months',
    message: 'AI model predicts 82% probability of 18+ month delay based on construction velocity drop (−60% vs expected). Developer cash flow signals negative.',
    isRead: false,
    createdAt: '2024-12-19T14:30:00Z',
  },
  {
    id: 'a3',
    projectId: 'p7',
    projectName: 'Jaypee Wish Town',
    severity: 'critical',
    title: 'Legal Action Recommended',
    message: 'Project delayed by 4+ years from expected completion. 12,000+ units affected. RERA has issued notices. Legal report ready for download.',
    isRead: true,
    createdAt: '2024-12-18T11:00:00Z',
  },
  {
    id: 'a4',
    projectId: 'p10',
    projectName: 'Omaxe Celestia Royal',
    severity: 'warning',
    title: 'Construction Slowdown Detected',
    message: 'Monthly progress dropped from 4.2% to 1.1%. Crane activity reduced by 70%. Possible labor or funding issue. Monitoring elevated.',
    isRead: false,
    createdAt: '2024-12-17T08:45:00Z',
  },
  {
    id: 'a5',
    projectId: 'p5',
    projectName: 'Lodha Palava Phase 2',
    severity: 'warning',
    title: 'Moderate Delay Risk — 6 Months',
    message: 'Project running 3 months behind expected schedule. Monsoon impact detected in Q3. Revised completion now Jun 2025.',
    isRead: true,
    createdAt: '2024-12-15T16:20:00Z',
  },
  {
    id: 'a6',
    projectId: 'p2',
    projectName: 'Godrej Nurture',
    severity: 'info',
    title: 'Milestone Achieved: Cladding Complete',
    message: 'All towers have completed external cladding. Interior finishing work ongoing. Project remains on track for Jun 2025 delivery.',
    isRead: true,
    createdAt: '2024-12-12T10:00:00Z',
  },
  {
    id: 'a7',
    projectId: 'p4',
    projectName: 'DLF The Crest',
    severity: 'info',
    title: 'Monthly Progress Report Available',
    message: 'December 2024 satellite analysis complete. Progress: 72% (+4% from last month). Completion probability within timeline: 82%.',
    isRead: false,
    createdAt: '2024-12-10T09:00:00Z',
  },
];

export const STATS = {
  totalStalled: 512847,
  valueAtRisk: 4.48,
  citiesMonitored: 44,
  projectsTracked: 28400,
  avgDelayMonths: 41,
  reraComplaints: 125000,
};
