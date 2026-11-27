import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-total',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Attendees" [total]="40" overflowLabel="37 more attendees">
      <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
    </ul>
  `,
})
export class AvatarGroupTotal {}
