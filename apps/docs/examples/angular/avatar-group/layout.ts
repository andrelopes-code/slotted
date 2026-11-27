import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-group-layout',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">stack</span>
        <ul slAvatarGroup aria-label="Reviewers, stacked" layout="stack" [max]="false">
          <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Jonas Weber"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Elena Rossi"></span></li>
        </ul>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">spread</span>
        <ul slAvatarGroup aria-label="Reviewers, spread" layout="spread" [max]="false">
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
export class AvatarGroupLayout {}
