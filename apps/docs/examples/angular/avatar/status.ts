import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-avatar-status',
  imports: [SlAvatar, SlInline, SlStack, SlText],
  template: `
    <div slInline [gap]="6">
      @for (status of statuses; track status) {
        <div slStack [gap]="2">
          <span slAvatar name="Maria Chen" size="lg" [src]="portrait" [status]="status"></span>
          <span slText size="sm" tone="muted">{{ status }}</span>
        </div>
      }
    </div>
  `,
})
export class AvatarStatusExample {
  protected readonly portrait =
    'https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf';
  protected readonly statuses = ['idle', 'loading', 'loaded', 'error'] as const;
}
