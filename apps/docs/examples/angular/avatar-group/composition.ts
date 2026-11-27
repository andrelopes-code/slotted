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
              <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Elena Rossi"></span></li>
            </ul>
          </div>
          <div slStack [gap]="2">
            <span slText size="sm" tone="muted">Watching</span>
            <ul slAvatarGroup aria-label="Watchers" size="sm" [max]="4">
              <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Jonas Weber"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Marta Okafor"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Kenji Mori"></span></li>
              <li slAvatarGroupItem><span slAvatar name="Dana Whitfield"></span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AvatarGroupComposition {}
