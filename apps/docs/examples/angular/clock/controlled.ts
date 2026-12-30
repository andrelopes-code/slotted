import { Component, computed, signal } from '@angular/core';
import { SlClock } from '@slotted/angular/clock';
import type { ClockChangeRequest, ClockUnitName } from '@slotted/angular/clock';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

@Component({
  selector: 'app-clock-controlled',
  imports: [SlClock, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slClock
        aria-label="Cross-dock cutoff"
        [value]="time()"
        (valueChangeRequest)="onValueChange($event)"
      ></div>
      <p slText size="sm" tone="muted">
        Cutoff {{ label() }}. Last press in the grid of: {{ unit() }}.
      </p>
    </div>
  `,
})
export class ClockControlled {
  protected readonly time = signal<PlainTime | null>(plainTime(8, 30));
  protected readonly unit = signal<ClockUnitName | 'none'>('none');

  protected readonly label = computed(() => {
    const time = this.time();

    return time === null ? 'none' : `${this.pad(time.hour)}:${this.pad(time.minute)}`;
  });

  protected onValueChange(request: ClockChangeRequest): void {
    this.time.set(request.value);
    this.unit.set(request.unit);
  }

  private pad(value: number): string {
    return String(value).padStart(2, '0');
  }
}
