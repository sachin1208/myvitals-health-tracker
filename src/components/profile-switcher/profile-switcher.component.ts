import { ChangeDetectionStrategy, Component, EventEmitter, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FamilyMember } from '../../models/user.model';

@Component({
  selector: 'app-profile-switcher',
  templateUrl: './profile-switcher.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class ProfileSwitcherComponent {
  members = input.required<FamilyMember[]>();
  selectedMemberId = input.required<number>();
  profileChanged = output<number>();

  onSelectionChange(event: Event): void {
    const selectedId = (event.target as HTMLSelectElement).value;
    this.profileChanged.emit(Number(selectedId));
  }
}
