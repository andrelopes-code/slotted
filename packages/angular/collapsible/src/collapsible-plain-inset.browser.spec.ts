import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlCard } from '@slotted/angular/card';
import { SlStack } from '@slotted/angular/stack';
import { describe, expect, it } from 'vitest';

import { SlCollapsible } from './collapsible';
import { SlCollapsibleHeader, SlCollapsiblePanel, SlCollapsibleTrigger } from './collapsible-parts';
import type { CollapsibleTogglePlacement, CollapsibleVariant } from './collapsible-defaults';

/* The column of the finding: an application whose control padding is 10 px. */
const PADDING = 10;

@Component({
  imports: [
    SlCard,
    SlStack,
    SlCollapsible,
    SlCollapsibleHeader,
    SlCollapsiblePanel,
    SlCollapsibleTrigger,
  ],
  template: `
    <div style="inline-size: 397px; --slotted-control-padding-inline-md: 10px">
      <div slStack>
        <div slCard data-testid="above">Above</div>
        <div
          slCollapsible
          [open]="true"
          [variant]="variant()"
          [togglePlacement]="togglePlacement()"
        >
          <div slCollapsibleHeader><button slCollapsibleTrigger>Details</button></div>
          <div slCollapsiblePanel><div slCard data-testid="inside">Inside</div></div>
        </div>
      </div>
    </div>
  `,
})
class Column {
  readonly variant = input<CollapsibleVariant>('plain');
  readonly togglePlacement = input<CollapsibleTogglePlacement | undefined>(undefined);
}

function mount(variant: CollapsibleVariant, togglePlacement?: CollapsibleTogglePlacement) {
  const fixture = TestBed.createComponent(Column);
  fixture.componentRef.setInput('variant', variant);
  fixture.componentRef.setInput('togglePlacement', togglePlacement);
  fixture.detectChanges();
}

const box = (id: string) =>
  document.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect();

/** The twin of `collapsible-plain-inset.browser.test.tsx` in `@slotted/react`. */
describe('the panel content of a collapsible', () => {
  it('stands as wide as its column siblings in plain', () => {
    mount('plain');

    expect(box('inside').width).toBe(box('above').width);
    expect(box('inside').left).toBe(box('above').left);
  });

  it('keeps the control padding inside the frame in framed', () => {
    mount('framed');

    expect(box('above').width - box('inside').width).toBe(2 * PADDING);
  });

  it('keeps the indent that aligns it with the label in plain with the toggle at the start', () => {
    mount('plain', 'start');
    const label = document.querySelector('[data-part="label"]')!.getBoundingClientRect();

    expect(box('inside').left).toBeCloseTo(label.left, 0);
    expect(box('inside').right).toBe(box('above').right);
  });

  it('keeps its trigger padding in plain', () => {
    mount('plain');
    const trigger = document.querySelector('[data-part="trigger"]')!;

    expect(getComputedStyle(trigger).paddingInlineStart).toBe(`${String(PADDING)}px`);
  });
});
