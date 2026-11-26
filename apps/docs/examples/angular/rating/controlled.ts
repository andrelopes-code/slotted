import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlRating } from '@slotted/angular/rating';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-rating-controlled',
  imports: [SlButton, SlInline, SlRating, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div
        slRating
        aria-label="Supplier rating"
        [(value)]="value"
        (valueChangeRequest)="reason.set($event.reason)"
      ></div>
      <p slText size="sm" tone="muted">{{ summary() }}</p>
      <div slInline>
        <button slButton size="sm" tone="secondary" variant="outline" (click)="value.set(null)">
          Reset
        </button>
      </div>
    </div>
  `,
})
export class RatingControlled {
  protected readonly value = signal<number | null>(3);
  protected readonly reason = signal('none');
  protected readonly summary = computed(
    () => `Value ${this.value() ?? 'empty'}, last request ${this.reason()}.`,
  );
}
