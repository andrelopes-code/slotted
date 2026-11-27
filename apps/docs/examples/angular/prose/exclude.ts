import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlProse, SlProseExclude } from '@slotted/angular/prose';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-prose-exclude',
  imports: [SlCard, SlCardBody, SlProse, SlProseExclude, SlText],
  template: `
    <div slProse>
      <p>Order 5120 shipped on Tuesday and is expected on Friday.</p>
      <div slProseExclude>
        <div slCard>
          <div slCardBody>
            <p slText>Carrier: Harbor Freight, tracking 7731-0042.</p>
          </div>
        </div>
      </div>
      <p>The customer was notified by email when the label was created.</p>
    </div>
  `,
})
export class ProseExcludeExample {}
