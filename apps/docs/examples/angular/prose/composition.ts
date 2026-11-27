import { Component } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlLink } from '@slotted/angular/link';
import { SlProse } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-composition',
  imports: [SlContainer, SlLink, SlProse],
  template: `
    <div slContainer size="measure">
      <article slProse>
        <h2>Shipping times</h2>
        <p>
          Orders placed before 14:00 leave the warehouse the same day. Read the
          <a slLink href="#returns-policy">returns policy</a> before you promise a refund.
        </p>
      </article>
    </div>
  `,
})
export class ProseComposition {}
