import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlClock } from '@slotted/angular/clock';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-focus',
  imports: [SlButton, SlClock, SlInline, SlStack],
  template: `
    <div slStack [gap]="3">
      <div slClock #clock="slClock" aria-label="Pickup time" [defaultValue]="pickup"></div>
      <div slInline>
        <button slButton variant="outline" (click)="clock.focus()">Focus the clock</button>
      </div>
    </div>
  `,
})
export class ClockFocus {
  protected readonly pickup = plainTime(11, 15);
}
