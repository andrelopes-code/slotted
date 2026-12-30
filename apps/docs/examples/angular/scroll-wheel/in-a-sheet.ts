import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlDrawer,
  SlDrawerBody,
  SlDrawerClose,
  SlDrawerFooter,
  SlDrawerHeader,
  SlDrawerResizer,
  SlDrawerTitle,
  SlDrawerTrigger,
} from '@slotted/angular/drawer';
import { SlInline } from '@slotted/angular/inline';
import {
  SlScrollWheel,
  SlScrollWheelColumn,
  SlScrollWheelSeparator,
} from '@slotted/angular/scroll-wheel';
import { SlText } from '@slotted/angular/typography';

const pad = (value: number) => String(value).padStart(2, '0');

@Component({
  selector: 'app-scroll-wheel-in-a-sheet',
  imports: [
    SlButton,
    SlDrawer,
    SlDrawerBody,
    SlDrawerClose,
    SlDrawerFooter,
    SlDrawerHeader,
    SlDrawerResizer,
    SlDrawerTitle,
    SlDrawerTrigger,
    SlInline,
    SlScrollWheel,
    SlScrollWheelColumn,
    SlScrollWheelSeparator,
    SlText,
  ],
  template: `
    <div slInline align="center" [gap]="3">
      <span slText size="sm">Reminder at {{ time().hour }}:{{ time().minute }}</span>
      <button slButton size="sm" tone="secondary" variant="outline" [slDrawerTrigger]="drawer">
        Change
      </button>
      <sl-drawer #drawer="slDrawer" side="bottom" [open]="open()" (openChange)="toggle($event)">
        <div slDrawerResizer></div>
        <header slDrawerHeader>
          <h2 slDrawerTitle>Remind me at</h2>
          <button slDrawerClose></button>
        </header>
        <div slDrawerBody>
          <div slInline justify="center">
            <div slScrollWheel aria-label="Reminder time" size="lg">
              <div
                slScrollWheelColumn
                aria-label="Hour"
                loop
                [options]="hours"
                [value]="draft().hour"
                (valueChange)="draft.set({ hour: $event, minute: draft().minute })"
              ></div>
              <span slScrollWheelSeparator>:</span>
              <div
                slScrollWheelColumn
                aria-label="Minute"
                loop
                [options]="minutes"
                [value]="draft().minute"
                (valueChange)="draft.set({ hour: draft().hour, minute: $event })"
              ></div>
            </div>
          </div>
        </div>
        <footer slDrawerFooter>
          <button slButton variant="ghost" tone="secondary" (click)="open.set(false)">
            Cancel
          </button>
          <button slButton (click)="apply()">Set reminder</button>
        </footer>
      </sl-drawer>
    </div>
  `,
})
export class ScrollWheelInASheet {
  protected readonly hours = Array.from({ length: 24 }, (_, hour) => ({
    label: pad(hour),
    value: pad(hour),
  }));
  protected readonly minutes = Array.from({ length: 12 }, (_, at) => ({
    label: pad(at * 5),
    value: pad(at * 5),
  }));
  protected readonly open = signal(false);
  protected readonly time = signal({ hour: '14', minute: '00' });
  protected readonly draft = signal(this.time());

  protected toggle(next: boolean): void {
    if (next) this.draft.set(this.time());
    this.open.set(next);
  }

  protected apply(): void {
    this.time.set(this.draft());
    this.open.set(false);
  }
}
