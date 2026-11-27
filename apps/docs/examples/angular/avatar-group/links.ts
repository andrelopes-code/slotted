import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-links',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Assignees" size="lg" [max]="false">
      <li slAvatarGroupItem><a slAvatar name="Maria Chen" href="#maria-chen"></a></li>
      <li slAvatarGroupItem><button slAvatar name="Tomas Reyes" type="button"></button></li>
      <li slAvatarGroupItem><a slAvatar name="Priya Raman" href="#priya-raman"></a></li>
      <li slAvatarGroupItem>
        <button slAvatar disabled name="Samuel Okafor" type="button"></button>
      </li>
    </ul>
  `,
})
export class AvatarGroupLinks {}
