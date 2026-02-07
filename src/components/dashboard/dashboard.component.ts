import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { FamilyMember } from '../../models/user.model';
import { ProfileSwitcherComponent } from '../profile-switcher/profile-switcher.component';
import { VitalsTrackerComponent } from '../vitals-tracker/vitals-tracker.component';
import { VitalsChartComponent } from '../vitals-chart/vitals-chart.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ProfileSwitcherComponent, VitalsTrackerComponent, VitalsChartComponent],
})
export class DashboardComponent {
  private dataService = inject(DataService);

  familyMembers = this.dataService.familyMembers;
  selectedMemberId = this.dataService.selectedMemberId;

  selectedMember = computed<FamilyMember | undefined>(() => {
    return this.familyMembers().find(member => member.id === this.selectedMemberId());
  });

  handleProfileChange(memberId: number): void {
    this.dataService.setSelectedMember(memberId);
  }
}
