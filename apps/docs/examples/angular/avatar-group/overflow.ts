import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';

@Component({
  selector: 'app-avatar-group-overflow',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem],
  template: `
    <ul slAvatarGroup aria-label="Warehouse team">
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
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Jonas Weber"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Jonas%20Weber&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Elena Rossi"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Elena%20Rossi&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Marta Okafor"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Marta%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
      <li slAvatarGroupItem>
        <span
          slAvatar
          name="Kenji Mori"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Kenji%20Mori&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </li>
    </ul>
  `,
})
export class AvatarGroupOverflow {}
