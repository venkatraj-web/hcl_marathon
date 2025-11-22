export enum UserRole {
  PATIENT = 'PATIENT',
  PROVIDER = 'PROVIDER',
  GUEST = 'GUEST'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  // Patient specific fields
  goals?: WellnessGoal[];
  allergies?: string[];
  medications?: string[];
}

export interface WellnessGoal {
  id: string;
  type: 'STEPS' | 'ACTIVE_TIME' | 'SLEEP' | 'WATER';
  current: number;
  target: number;
  unit: string;
  lastUpdated: string;
}

export interface PatientCompliance {
  id: string;
  patientName: string;
  status: 'COMPLIANT' | 'AT_RISK' | 'NON_COMPLIANT';
  lastVisit: string;
  missedCheckups: number;
}

export interface HealthArticle {
  id: string;
  title: string;
  summary: string;
  category: string;
}
