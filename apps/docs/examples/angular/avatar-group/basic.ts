import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-basic',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Reviewers">
      <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
    </ul>
  `,
})
export class AvatarGroupBasic {}
