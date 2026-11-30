import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-basic',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Reviewers">
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Maria Chen"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Tomas Reyes"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Priya Raman"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Samuel Okafor"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
    </ul>
  `,
})
export class AvatarGroupBasic {}
