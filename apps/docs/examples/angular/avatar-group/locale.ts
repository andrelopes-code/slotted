import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlAvatarGroup, SlAvatarGroupItem } from '@slotted/angular/avatar-group';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-group-locale',
  imports: [SlAvatar, SlAvatarGroup, SlAvatarGroupItem, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">en</span>
        <ul
          slAvatarGroup
          aria-label="Employees"
          [total]="1240"
          overflowLabel="1,236 more employees"
        >
          <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
        </ul>
      </div>
      <div slStack [gap]="2">
        <span slText size="sm" tone="muted">de-DE</span>
        <ul
          slAvatarGroup
          aria-label="Employees, German digits"
          locale="de-DE"
          [total]="1240"
          overflowLabel="1,236 more employees"
        >
          <li slAvatarGroupItem><span slAvatar name="Maria Chen"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Tomas Reyes"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Priya Raman"></span></li>
          <li slAvatarGroupItem><span slAvatar name="Samuel Okafor"></span></li>
        </ul>
      </div>
    </div>
  `,
})
export class AvatarGroupLocale {}
