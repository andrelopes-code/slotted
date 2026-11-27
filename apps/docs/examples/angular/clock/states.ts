import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-states',
  imports: [SlClock, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Read only, set by the carrier contract</p>
        <div slClock aria-label="Contract pickup" [defaultValue]="pickup" readOnly></div>
      </div>
      <div slStack [gap]="2">
        <p slText size="sm" tone="muted">Disabled, the order has shipped</p>
        <div slClock aria-label="Shipped pickup" [defaultValue]="pickup" disabled></div>
      </div>
    </div>
  `,
})
export class ClockStates {
  protected readonly pickup = plainTime(14, 30);
}
