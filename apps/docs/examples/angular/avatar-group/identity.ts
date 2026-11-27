import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-identity',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Dock 4 crew" variant="solid" [max]="false">
      <li slAvatarGroupItem><span slAvatar name="Maria Chen" tone="accent"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Tomas Reyes" tone="info"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Priya Raman" tone="success"></span></li>
      <li slAvatarGroupItem><span slAvatar name="Samuel Okafor" tone="warning"></span></li>
      <li slAvatarGroupItem>
        <span slAvatar name="Dock 4 inbound" initials="D4" shape="square" tone="secondary"></span>
      </li>
    </ul>
  `,
})
export class AvatarGroupIdentity {}
