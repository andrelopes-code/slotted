import { Component } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-empty',
  imports: [SlClock],
  template: `
    <div slClock aria-label="Dock appointment" [messages]="messages" [options]="noTimes"></div>
  `,
})
export class ClockEmpty {
  protected readonly noTimes: readonly PlainTime[] = [];
  protected readonly messages = { empty: 'No dock appointments left today.' };
}
