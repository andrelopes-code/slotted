import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-decorative',
  imports: [SlAvatar, SlInline, SlStack, SlText],
  template: `
    <div slInline align="center" [gap]="3">
      <span slAvatar decorative name="Maria Chen" size="lg" [src]="portrait"></span>
      <div slStack [gap]="1">
        <span slText weight="medium">Maria Chen</span>
        <span slText size="sm" tone="muted">Warehouse supervisor</span>
      </div>
    </div>
  `,
})
export class AvatarDecorative {
  protected readonly portrait =
    'https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf';
}
