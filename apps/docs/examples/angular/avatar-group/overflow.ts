import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-overflow',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Warehouse team">
      <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Jonas Weber"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Elena Rossi"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Marta Okafor"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Kenji Mori"></span></li>
    </ul>
  `,
})
export class AvatarGroupOverflow {}
