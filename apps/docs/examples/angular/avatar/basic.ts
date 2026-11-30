import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';

@Component({
  selector: 'app-avatar-basic',
  imports: [SlAvatar],
  template: `<span
    slAvatar
    name="Maria Chen"
    src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
  ></span>`,
})
export class AvatarBasic {}
