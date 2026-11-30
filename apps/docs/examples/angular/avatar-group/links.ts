import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-links',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Assignees" size="lg" [max]="false">
      <li slAvatarGroupItem>
        <a
          slAvatar
          name="Maria Chen"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          href="#maria-chen"
        ></a>
      </li>
      <li slAvatarGroupItem>
        <button
          slAvatar
          name="Tomas Reyes"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          type="button"
        ></button>
      </li>
      <li slAvatarGroupItem>
        <a
          slAvatar
          name="Priya Raman"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          href="#priya-raman"
        ></a>
      </li>
      <li slAvatarGroupItem>
        <button
          slAvatar
          disabled
          name="Samuel Okafor"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          type="button"
        ></button>
      </li>
    </ul>
  `,
})
export class AvatarGroupLinks {}
