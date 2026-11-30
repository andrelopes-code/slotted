import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-group-composition',
  imports: [
    SlAvatar,
    SlAvatarGroup,
    SlAvatarGroupItem,
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlHeading,
    SlStack,
    SlText,
  ],
  template: `
    <div slCard>
      <div slCardHeader>
        <h3 slHeading size="md">PO-4821 Pallet racking</h3>
        <p slText size="sm" tone="muted">Awaiting approval from Finance and Operations.</p>
      </div>
      <div slCardBody>
        <div slStack [gap]="4">
          <div slStack [gap]="2">
            <span slText size="sm" tone="muted">Approvers</span>
            <ul slAvatarGroup aria-label="Approvers" size="sm">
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
                  name="Elena Rossi"
                  src="https://api.dicebear.com/11.x/lorelei/svg?seed=Elena%20Rossi&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
                ></span>
              </li>
            </ul>
          </div>
          <div slStack [gap]="2">
            <span slText size="sm" tone="muted">Watching</span>
            <ul slAvatarGroup aria-label="Watchers" size="sm" [max]="4">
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
                  name="Jonas Weber"
                  src="https://api.dicebear.com/11.x/lorelei/svg?seed=Jonas%20Weber&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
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
              <li slAvatarGroupItem>
                <span
                  slAvatar
                  name="Dana Whitfield"
                  src="https://api.dicebear.com/11.x/lorelei/svg?seed=Dana%20Whitfield&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
                ></span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AvatarGroupComposition {}
