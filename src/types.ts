export type AppPage =
  | 'home'
  | 'detect'
  | 'results'
  | 'dashboard'
  | 'library'
  | 'doctor'
  | 'history'
  | 'about'
  | 'settings';

export type Language = 'en' | 'hi';
export type ThemeMode = 'light' | 'dark';

export type HealthStatus = 'Healthy' | 'Possibly Diseased' | 'Uncertain';
export type ConfidenceLevel = 'Low' | 'Medium' | 'High';
export type SeverityLevel = 'None' | 'Mild' | 'Moderate' | 'Severe';

export interface AnalysisReport {
  isValidPlantImage: boolean;
  rejectionReason: string;
  plantName: string;
  scientificName: string;
  healthStatus: HealthStatus;
  suspectedDisease: string;
  confidenceLevel: ConfidenceLevel;
  severity: SeverityLevel;
  summary: string;
  symptoms: string[];
  possibleCauses: string[];
  treatmentRecommendations: string[];
  organicManagement: string[];
  preventionTips: string[];
  plantCareRecommendations: string[];
  alternativeDiagnoses: string[];
  additionalInformationNeeded: string[];
}

export interface FollowUpEntry {
  id: string;
  createdAt: string;
  imageDataUrl: string;
  note: string;
  statusTag: 'Improving' | 'Stable' | 'Worsening';
}

export interface ScanRecord {
  id: string;
  createdAt: string;
  language: Language;
  imageDataUrl: string;
  plantNote?: string;
  report: AnalysisReport;
  followUps: FollowUpEntry[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface DiseaseEntry {
  id: string;
  crop: string;
  cropHi: string;
  name: string;
  nameHi: string;
  scientificPathogen: string;
  pathogenType: 'Fungal' | 'Bacterial' | 'Viral' | 'Oomycete';
  severityRisk: 'Moderate' | 'High';
  imageUrl?: string;
  accentHue: 'emerald' | 'amber' | 'teal' | 'lime' | 'rose' | 'sky';
  summary: string;
  summaryHi: string;
  symptoms: string[];
  symptomsHi: string[];
  causes: string[];
  causesHi: string[];
  prevention: string[];
  preventionHi: string[];
  organicCare: string[];
  organicCareHi: string[];
}

export interface UserSettings {
  theme: ThemeMode;
  language: Language;
  speechRate: number;
  autoCompressImages: boolean;
  saveScansLocally: boolean;
}
