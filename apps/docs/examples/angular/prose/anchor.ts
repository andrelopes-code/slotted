import { Component } from '@angular/core';
import { SlProse, SlProseAnchor } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-anchor',
  imports: [SlProse, SlProseAnchor],
  template: `
    <div slProse>
      <h2 id="prose-anchor-returns">
        Returns<a slProseAnchor href="#prose-anchor-returns" aria-label="Link to Returns">#</a>
      </h2>
      <p>A customer has 30 days from delivery to start a return.</p>
      <h3 id="prose-anchor-refunds">
        Refunds<a slProseAnchor href="#prose-anchor-refunds" aria-label="Link to Refunds">#</a>
      </h3>
      <p>The refund is issued to the original payment method within five business days.</p>
    </div>
  `,
})
export class ProseAnchorExample {}
