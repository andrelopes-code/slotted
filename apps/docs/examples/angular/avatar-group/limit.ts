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
          <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Jonas Weber"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Elena Rossi"></span></li>
        </ul>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">max 4 of 4</span>
        <ul slAvatarGroup aria-label="Returns desk, limit of 4" [max]="4">
          <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
        </ul>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">max false</span>
        <ul slAvatarGroup aria-label="Inbound shift, no limit" [max]="false">
          <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Jonas Weber"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Elena Rossi"></span></li>
        </ul>
      </div>
    </div>
  `,
})
export class AvatarGroupLimit {}
