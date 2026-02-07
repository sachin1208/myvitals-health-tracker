import { ChangeDetectionStrategy, Component, computed, inject, input, signal, WritableSignal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamilyMember, Vital, VitalType } from '../../models/user.model';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-vitals-tracker',
  templateUrl: './vitals-tracker.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class VitalsTrackerComponent {
  member = input.required<FamilyMember>();
  private dataService = inject(DataService);

  showForm = signal(false);
  selectedVitalType: WritableSignal<VitalType> = signal('weight');
  isSubmitting = signal(false);

  weight = signal<number | null>(null);
  systolic = signal<number | null>(null);
  diastolic = signal<number | null>(null);
  sugarLevel = signal<number | null>(null);
  sugarMeasurement = signal<'Fasting' | 'Post-Meal'>('Fasting');
  
  latestWeight = computed(() => this.member().vitals.find(v => v.weightKg != null));
  latestBP = computed(() => this.member().vitals.find(v => v.bloodPressure != null));
  latestSugar = computed(() => this.member().vitals.find(v => v.bloodSugar != null));

  openForm(type: VitalType): void {
    this.resetForm();
    this.selectedVitalType.set(type);
    this.showForm.set(true);
  }

  closeForm(): void {
    this.showForm.set(false);
  }
  
  resetForm(): void {
    this.weight.set(null);
    this.systolic.set(null);
    this.diastolic.set(null);
    this.sugarLevel.set(null);
    this.sugarMeasurement.set('Fasting');
  }

  onWeightInput(event: Event): void { this.weight.set(parseFloat((event.target as HTMLInputElement).value)); }
  onSystolicInput(event: Event): void { this.systolic.set(parseInt((event.target as HTMLInputElement).value, 10)); }
  onDiastolicInput(event: Event): void { this.diastolic.set(parseInt((event.target as HTMLInputElement).value, 10)); }
  onSugarLevelInput(event: Event): void { this.sugarLevel.set(parseInt((event.target as HTMLInputElement).value, 10)); }
  onSugarMeasurementChange(event: Event): void { this.sugarMeasurement.set((event.target as HTMLSelectElement).value as 'Fasting' | 'Post-Meal'); }

  handleSubmit(): void {
    if (this.isSubmitting()) return;
    let newVital: Omit<Vital, 'id' | 'date'> | null = null;
    const type = this.selectedVitalType();

    if (type === 'weight' && this.weight()) {
      newVital = { weightKg: this.weight()! };
    } else if (type === 'bloodPressure' && this.systolic() && this.diastolic()) {
      newVital = { bloodPressure: { systolic: this.systolic()!, diastolic: this.diastolic()! } };
    } else if (type === 'bloodSugar' && this.sugarLevel()) {
      newVital = { bloodSugar: { level: this.sugarLevel()!, measurement: this.sugarMeasurement() } };
    }

    if (newVital) {
      this.isSubmitting.set(true);
      this.dataService.addVital(this.member().id, newVital).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.closeForm();
        },
        error: () => this.isSubmitting.set(false),
      });
    }
  }

  formatDate(dateString: string): string {
      return new Date(dateString).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
}
