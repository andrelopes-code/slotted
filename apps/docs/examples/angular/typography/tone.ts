import { Component } from '@angular/core';
import { SlAlert, SlAlertContent, SlAlertDescription } from '@slotted/angular/alert';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-tone',
  imports: [SlAlert, SlAlertContent, SlAlertDescription, SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <span slText tone="inherit">Draft purchase order</span>
      <span slText tone="default">Purchase order PO-3317</span>
      <span slText tone="muted">Awaiting supplier</span>
      <span slText tone="accent">Priority shipment</span>
      <span slText tone="info">Carrier notified</span>
      <span slText tone="success">Delivered on time</span>
      <span slText tone="warning">Delayed at customs</span>
      <span slText tone="danger">Payment failed</span>
      <section slAlert tone="accent" variant="solid">
        <div slAlertContent>
          <p slAlertDescription>
            <span slText tone="inverse">Restock window opens Monday.</span>
          </p>
        </div>
      </section>
    </div>
  `,
})
export class TypographyTone {}
