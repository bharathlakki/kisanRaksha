
export interface DiagnosisRequest {
  farmerName?: string; // New field for Agent Model
  cropName: string;
  symptoms: string;
  location?: string;
  language: string;
  image?: string;
}

export interface Remedy {
  name: string;
  usage_instructions: string;
}

export interface DiagnosisData {
  issue_name: string;
  identified_crop?: string; // New: AI detects this if user doesn't provide it
  description: string;
  symptoms_list: string[];
  chemical_remedies: Remedy[];
  organic_remedies: Remedy[];
  safety_precautions: string[];
  preventative_measures: string[];
}

export interface DiagnosisResult {
  id?: number;         // For History
  timestamp?: string;  // For History
  data: DiagnosisData;
  images: string[];
  farmerName?: string; // Pass back for display
}

export interface LifecycleStage {
  stage: string;
  description: string;
  susceptibility: 'High' | 'Moderate' | 'Low';
}

export interface PesticideDetails {
  name: string;
  type: 'Chemical' | 'Organic' | 'Biological' | 'Unknown';
  description: string;
  target_pests: string[];
  target_crops: string[];
  dosage: string;
  application_method: string;
  safety_precautions: string[];
  pre_harvest_interval: string;
  pest_lifecycle?: {
    pest_name: string;
    stages: LifecycleStage[];
  };
  suggestions?: string[];
}

export interface WeatherData {
  location: string;
  temperature: string;
  condition: string;
  humidity: string;
  wind_speed: string;
  agricultural_tip: string;
  sourceUrl?: string;
  sourceTitle?: string;
}

export interface Scheme {
  name: string;
  category: 'Central' | 'State';
  benefits: string;
  eligibility: string;
  application_process: string;
}

export interface MarketPriceResult {
  text: string;
  sourceUrl?: string;
  sourceTitle?: string;
}

export enum IndianLanguage {
  English = 'English',
  Hindi = 'Hindi',
  Telugu = 'Telugu',
  Tamil = 'Tamil',
  Marathi = 'Marathi',
  Kannada = 'Kannada',
  Malayalam = 'Malayalam',
  Bengali = 'Bengali',
  Gujarati = 'Gujarati',
  Punjabi = 'Punjabi',
  Odia = 'Odia',
  Assamese = 'Assamese',
}

export interface LoadingState {
  status: 'idle' | 'analyzing' | 'generating_images' | 'complete' | 'error';
  message?: string;
}