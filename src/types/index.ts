export interface Patient {
  id: string;
  name: string;
  age: number;
  country: string;
  disease: string;
  description: string;
  whatsapp: string;
  email: string | null;
  created_at: string;
}

export interface Upload {
  id: string;
  patient_id: string;
  file_url: string;
  created_at: string;
}

export interface PatientFormData {
  name: string;
  age: number;
  country: string;
  disease: string;
  description: string;
  whatsapp: string;
  email: string;
  files: File[];
}

export interface CostEstimate {
  diseaseType: string;
  treatmentType: string;
  minCost: number;
  maxCost: number;
  timeline: string;
}

export interface DiseaseOption {
  value: string;
  label: string;
}

export interface TreatmentOption {
  value: string;
  label: string;
  multiplier: number;
}
