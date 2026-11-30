import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-avatar-interactive',
  imports: [SlAvatar, SlInline],
  template: `
    <div slInline align="center" [gap]="4">
      <a
        slAvatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="lg"
        href="#maria-chen"
      ></a>
      <button
        slAvatar
        name="Tomas Reyes"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="lg"
        type="button"
      ></button>
      <a
        slAvatar
        name="Priya Raman"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="xs"
        href="#priya-raman"
      ></a>
      <button
        slAvatar
        disabled
        name="Samuel Okafor"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        size="lg"
        type="button"
      ></button>
    </div>
  `,
})
export class AvatarInteractive {}
