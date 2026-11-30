import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlBadge } from '@slotted/angular/badge';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-inline-basic',
  imports: [SlAvatar, SlBadge, SlInline, SlText],
  template: `
    <div slInline>
      <span
        slAvatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
      ></span>
      <span slText weight="semibold">Maria Chen</span>
      <span slBadge tone="success">Approver</span>
      <span slBadge tone="info">Finance</span>
    </div>
  `,
})
export class InlineBasic {}
