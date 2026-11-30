import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Badge } from '../badge';
import { Tab, TabList, Tabs } from './index';

afterEach(() => document.body.replaceChildren());

/**
 * A count in a tab's end slot is a badge written `inline`, and the slot's line
 * is the band of the tab clear of the marker. At the 26-pixel tab of a dense
 * theme the count stood 17.4 pixels tall and 0.3 pixels off the marker under
 * it; a tab with room keeps the badge at its own size, and in neither does
 * the pill grow shorter than the line of its figures.
 */
describe.each([
  [
    'a dense tab',
    { '--slotted-control-height-md': '26px', '--slotted-control-font-size-md': '11px' },
  ],
  ['a tab with room', {}],
] as const)('a count in %s', (_, theme) => {
  it.each(['line', 'none'] as const)('stands clear of the marker (track %s)', async (track) => {
    render(
      <div style={theme as CSSProperties}>
        <Tabs defaultValue="lines" track={track}>
          <TabList aria-label="Order">
            <Tab end={<Badge count={3} inline size="sm" />} value="lines">
              Lines
            </Tab>
            <Tab value="history">History</Tab>
          </TabList>
        </Tabs>
      </div>,
    );
    await document.fonts.ready;
    const badge = document.querySelector<HTMLElement>('[data-ui="badge"]')!.getBoundingClientRect();
    const marker = document
      .querySelector<HTMLElement>('[data-part="marker"]')!
      .getBoundingClientRect();
    const words = document.querySelector('[data-ui="badge"] [data-part="label"]')!;
    const own = 12 * 1.4 + 2;

    expect(marker.top - badge.bottom).toBeGreaterThanOrEqual(1.5);
    /* The slot's line was the tab's, one em: the pill shrank to 11 pixels,
       shorter than the 12.7-pixel line of its figures. */
    expect(words.getBoundingClientRect().height).toBeLessThanOrEqual(badge.height);
    if (Object.keys(theme).length === 0) expect(badge.height).toBeCloseTo(own, 0);
  });
});
