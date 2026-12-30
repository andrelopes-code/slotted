import { Component, signal } from '@angular/core';
import {
  type ListboxActiveRequest,
  type ListboxChangeRequest,
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-controlled',
  imports: [SlListbox, SlListboxIndicator, SlListboxLabel, SlListboxOption, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div
        slListbox
        aria-label="Receiving zones"
        selectionMode="multiple"
        [value]="value()"
        (valueChangeRequest)="handleValueChange($event)"
        [activeKey]="active()"
        (activeKeyChangeRequest)="handleActiveChange($event)"
      >
        @for (zone of zones; track zone) {
          <div slListboxOption [value]="zone">
            <span slListboxIndicator></span>
            <span slListboxLabel>{{ zone }}</span>
          </div>
        }
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Chosen: {{ chosen() }}</span>
        <span slText size="sm" tone="muted">Highlighted: {{ active() ?? 'nothing' }}</span>
        <span slText size="sm" tone="muted">Last change by: {{ reason() }}</span>
      </div>
    </div>
  `,
})
export class ListboxControlled {
  protected readonly zones = ['North dock', 'South dock', 'Cold storage', 'Returns bay'];
  protected readonly value = signal<readonly string[]>(['North dock']);
  protected readonly active = signal<string | null>(null);
  protected readonly reason = signal('none yet');

  protected chosen() {
    return this.value().join(', ') || 'nothing';
  }

  protected handleValueChange(request: ListboxChangeRequest) {
    this.value.set(Array.isArray(request.value) ? request.value : []);
    this.reason.set(request.reason);
  }

  protected handleActiveChange(request: ListboxActiveRequest) {
    this.active.set(request.value);
  }
}
