import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-group-limit',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">max 3 of 6</span>
        <ul slAvatarGroup aria-label="Inbound shift, limit of 3" [max]="3">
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
        </ul>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">max 4 of 4</span>
        <ul slAvatarGroup aria-label="Returns desk, limit of 4" [max]="4">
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
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">max false</span>
        <ul slAvatarGroup aria-label="Inbound shift, no limit" [max]="false">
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
        </ul>
      </div>
    </div>
  `,
})
export class AvatarGroupLimit {}
