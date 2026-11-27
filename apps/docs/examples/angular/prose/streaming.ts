import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlProse } from '@slotted/angular/prose';
import { SlStack } from '@slotted/angular/stack';

const UPDATES = [
  { id: 'created', text: 'Order 5120 was created and paid.' },
  { id: 'picked', text: 'The warehouse in Lyon picked all four lines.' },
  { id: 'handed', text: 'Alpine Cargo collected the parcel at 16:20.' },
  { id: 'delivered', text: 'The parcel was delivered and signed for.' },
] as const;

@Component({
  selector: 'app-prose-streaming',
  imports: [SlButton, SlInline, SlProse, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slInline>
        <button slButton type="button" [disabled]="done()" (click)="append()">
          Append next update
        </button>
      </div>
      <div slProse flow="tight">
        @for (update of visible(); track update.id) {
          <p>{{ update.text }}</p>
        }
      </div>
    </div>
  `,
})
export class ProseStreaming {
  protected readonly count = signal(1);
  protected readonly visible = computed(() => UPDATES.slice(0, this.count()));
  protected readonly done = computed(() => this.count() === UPDATES.length);

  protected append() {
    this.count.update((count) => count + 1);
  }
}
