import { Component, computed, signal } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

type Phase = 'loading' | 'loaded' | 'empty';

@Component({
  selector: 'app-table-of-contents-states',
  imports: [SlSegment, SlSegmentedControl, SlStack, SlTableOfContents],
  template: `
    <div slStack [gap]="4">
      <div
        slSegmentedControl
        aria-label="Document state"
        [value]="phase()"
        (valueChange)="change($event)"
      >
        <label slSegment value="loading">Loading</label>
        <label slSegment value="loaded">Loaded</label>
        <label slSegment value="empty">Empty</label>
      </div>
      <nav
        slTableOfContents
        value="phase-lines"
        [items]="shown()"
        label="On this page"
        [loading]="phase() === 'loading'"
      ></nav>
    </div>
  `,
})
export class TableOfContentsStates {
  protected readonly phase = signal<Phase>('loading');

  protected readonly items = [
    { id: 'phase-summary', label: 'Summary' },
    { id: 'phase-lines', label: 'Lines' },
    { id: 'phase-notes', label: 'Notes' },
    { id: 'phase-audit', label: 'Audit trail' },
  ];

  protected readonly shown = computed(() => (this.phase() === 'loaded' ? this.items : []));

  protected change(request: { value: string | undefined }) {
    const next = request.value;
    if (next === 'loading' || next === 'loaded' || next === 'empty') this.phase.set(next);
  }
}
