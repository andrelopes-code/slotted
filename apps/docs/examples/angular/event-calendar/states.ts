import { Component, signal } from '@angular/core';
import {
  SlAlert,
  SlAlertActions,
  SlAlertContent,
  SlAlertDescription,
} from '@slotted/angular/alert';
import { SlButton } from '@slotted/angular/button';
import {
  SlEventCalendar,
  SlEventCalendarEmpty,
  SlEventCalendarError,
} from '@slotted/angular/event-calendar';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

@Component({
  selector: 'app-event-calendar-states',
  imports: [
    SlAlert,
    SlAlertActions,
    SlAlertContent,
    SlAlertDescription,
    SlButton,
    SlEventCalendar,
    SlEventCalendarEmpty,
    SlEventCalendarError,
    SlInline,
    SlStack,
    SlSwitch,
  ],
  template: `
    <div slStack [gap]="3">
      <div slInline [gap]="4">
        <span slSwitch [checked]="loading()" (checkedChange)="loading.set($event.value)">
          Loading
        </span>
        <span slSwitch [checked]="failed()" (checkedChange)="failed.set($event.value)">
          Failed
        </span>
      </div>
      <div
        slEventCalendar
        [defaultDate]="date"
        defaultView="list"
        [events]="events"
        [loading]="loading()"
        [loadingDelay]="0"
        [loadingMinDuration]="0"
        [now]="now"
        [timeZone]="zone"
      >
        <button slButton slEventCalendarEmpty size="sm" type="button">New event</button>

        @if (failed()) {
          <section slAlert slEventCalendarError tone="danger">
            <div slAlertContent>
              <div slAlertDescription>The events for this week could not be loaded.</div>
            </div>
            <div slAlertActions>
              <button slButton size="sm" type="button" (click)="failed.set(false)">Retry</button>
            </div>
          </section>
        }
      </div>
    </div>
  `,
})
export class EventCalendarStatesExample {
  protected readonly events = [];
  protected readonly date = DATE;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly loading = signal(false);
  protected readonly failed = signal(false);
}
