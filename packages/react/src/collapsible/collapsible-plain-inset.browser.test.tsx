import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Card } from '../card';
import { Stack } from '../stack';
import { Collapsible } from './collapsible';
import { CollapsibleHeader, CollapsiblePanel, CollapsibleTrigger } from './collapsible-parts';
import type { CollapsibleTogglePlacement, CollapsibleVariant } from './collapsible.types';

/* The column of the finding: an application whose control padding is 10 px. */
const PADDING = 10;

function Column({
  togglePlacement,
  variant,
}: {
  togglePlacement?: CollapsibleTogglePlacement;
  variant: CollapsibleVariant;
}) {
  return (
    <div
      style={{ inlineSize: 397, ['--slotted-control-padding-inline-md' as string]: `${PADDING}px` }}
    >
      <Stack>
        <Card data-testid="above">Above</Card>
        <Collapsible
          defaultOpen
          variant={variant}
          {...(togglePlacement ? { togglePlacement } : {})}
        >
          <CollapsibleHeader>
            <CollapsibleTrigger>Details</CollapsibleTrigger>
          </CollapsibleHeader>
          <CollapsiblePanel>
            <Card data-testid="inside">Inside</Card>
          </CollapsiblePanel>
        </Collapsible>
      </Stack>
    </div>
  );
}

const box = (id: string) =>
  document.querySelector(`[data-testid="${id}"]`)!.getBoundingClientRect();

/*
 * `plain` paints no chrome, yet its panel content took the control's inline
 * padding, so a card inside the disclosure stood 20 px narrower than a card
 * above it in the same 397 px column.
 */
describe('the panel content of a collapsible', () => {
  it('stands as wide as its column siblings in plain', () => {
    render(<Column variant="plain" />);

    expect(box('inside').width).toBe(box('above').width);
    expect(box('inside').left).toBe(box('above').left);
  });

  it('keeps the control padding inside the frame in framed', () => {
    render(<Column variant="framed" />);

    expect(box('above').width - box('inside').width).toBe(2 * PADDING);
  });

  it('keeps the indent that aligns it with the label in plain with the toggle at the start', () => {
    render(<Column togglePlacement="start" variant="plain" />);
    const label = document.querySelector('[data-part="label"]')!.getBoundingClientRect();

    expect(box('inside').left).toBeCloseTo(label.left, 0);
    expect(box('inside').right).toBe(box('above').right);
  });

  it('keeps its trigger padding in plain', () => {
    render(<Column variant="plain" />);
    const trigger = document.querySelector('[data-part="trigger"]')!;

    expect(getComputedStyle(trigger).paddingInlineStart).toBe(`${PADDING}px`);
  });
});
