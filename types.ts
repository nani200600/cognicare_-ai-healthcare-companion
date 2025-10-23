export enum Screen {
  Home,
  Appointments,
  Medicine,
  SymptomChecker,
  Records,
  Profile,
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  type: 'Online' | 'Offline';
  imageUrl: string;
  available: string;
}

export interface MedicalRecord {
  id:number;
  name: string;
  date: string;
  status: 'Reviewed' | 'Pending';
  fileType: 'PDF' | 'Image';
}

export interface Reminder {
    id: number;
    medicine: string;
    time: string;
    dosage: string;
}

export interface MedicineInfo {
    safety: string;
    dosage: string;
    substitutes: string[];
    insights: string;
}

export interface SymptomAnalysis {
    causes: string[];
    recommendation: string;
}