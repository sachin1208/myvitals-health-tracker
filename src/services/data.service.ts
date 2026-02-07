import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { User, FamilyMember, Vital } from '../models/user.model';

const MOCK_USER: User = {
  id: 1,
  mobileNumber: '+919876543210',
  familyMembers: [
    {
      id: 101,
      name: 'Rohan Sharma',
      age: 34,
      gender: 'Male',
      relation: 'Self',
      vitals: [
        { id: 1, date: '2024-07-01T08:00:00Z', weightKg: 80 },
        { id: 2, date: '2024-07-08T08:00:00Z', weightKg: 79.5 },
        { id: 3, date: '2024-07-15T08:00:00Z', weightKg: 79 },
        { id: 4, date: '2024-07-22T08:00:00Z', weightKg: 79.2 },
        { id: 5, date: '2024-07-22T09:00:00Z', bloodPressure: { systolic: 125, diastolic: 82 } },
        { id: 6, date: '2024-07-22T09:05:00Z', bloodSugar: { level: 95, measurement: 'Fasting' } },
      ],
    },
    {
      id: 102,
      name: 'Sunita Sharma',
      age: 62,
      gender: 'Female',
      relation: 'Mother',
      medicalNotes: 'Has hypertension and Type 2 Diabetes.',
      vitals: [
        { id: 7, date: '2024-07-01T07:00:00Z', weightKg: 65 },
        { id: 8, date: '2024-07-15T07:00:00Z', weightKg: 64 },
        { id: 9, date: '2024-07-22T07:30:00Z', bloodPressure: { systolic: 135, diastolic: 88 } },
        { id: 10, date: '2024-07-22T07:35:00Z', bloodSugar: { level: 140, measurement: 'Post-Meal' } },
      ],
    },
  ],
};

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly userState = signal<User>(MOCK_USER);

  readonly familyMembers = signal<FamilyMember[]>(this.userState().familyMembers);
  readonly selectedMemberId = signal<number>(this.userState().familyMembers[0].id);

  addVital(familyMemberId: number, vital: Omit<Vital, 'id' | 'date'>): Observable<FamilyMember> {
    const newVital: Vital = {
      ...vital,
      id: Date.now(),
      date: new Date().toISOString(),
    };

    this.userState.update(user => {
      const memberIndex = user.familyMembers.findIndex(m => m.id === familyMemberId);
      if (memberIndex > -1) {
        user.familyMembers[memberIndex].vitals.push(newVital);
        user.familyMembers[memberIndex].vitals.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      }
      return { ...user, familyMembers: [...user.familyMembers] };
    });

    this.familyMembers.set(this.userState().familyMembers);
    const updatedMember = this.userState().familyMembers.find(m => m.id === familyMemberId)!;
    return of(updatedMember).pipe(delay(400));
  }

  setSelectedMember(memberId: number): void {
    this.selectedMemberId.set(memberId);
  }
}
