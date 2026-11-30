import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-group-sizes',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">xs</span>
        <ul slAvatarGroup aria-label="Carrier contacts, xs" size="xs" [max]="4">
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
        <span slText size="sm" tone="muted">sm</span>
        <ul slAvatarGroup aria-label="Carrier contacts, sm" size="sm" [max]="4">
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
        <span slText size="sm" tone="muted">md</span>
        <ul slAvatarGroup aria-label="Carrier contacts, md" size="md" [max]="4">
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
        <span slText size="sm" tone="muted">lg</span>
        <ul slAvatarGroup aria-label="Carrier contacts, lg" size="lg" [max]="4">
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
        <span slText size="sm" tone="muted">xl</span>
        <ul slAvatarGroup aria-label="Carrier contacts, xl" size="xl" [max]="4">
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
export class AvatarGroupSizes {}
