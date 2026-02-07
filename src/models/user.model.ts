export interface User {
  id: number;
  mobileNumber: string;
  familyMembers: FamilyMember[];
}

export interface FamilyMember {
  id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  relation: string;
  medicalNotes?: string;
  vitals: Vital[];
}

export interface Vital {
  id: number;
  date: string; // ISO string format
  weightKg?: number;
  bloodPressure?: {
    systolic: number;
    diastolic: number;
  };
  bloodSugar?: {
    level: number;
    measurement: 'Fasting' | 'Post-Meal';
  };
}

export type VitalType = 'weight' | 'bloodPressure' | 'bloodSugar';
