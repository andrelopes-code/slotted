import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  ActionSheet,
  ActionSheetCancel,
  ActionSheetContent,
  ActionSheetHeader,
  ActionSheetItem,
  ActionSheetList,
  ActionSheetTitle,
} from './index';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * The root spanned the panel's last row, which takes what is left of the
 * panel's height, and the sheet sets that height from its rows' rounded
 * heights: with a grip of 16.5 pixels both rows rounded up, and the sheet
 * climbed two pixels a frame to the top of the screen.
 */
describe('an action sheet whose rows fall on half pixels', () => {
  beforeEach(() => {
    document.documentElement.style.setProperty('--slotted-space-6', '16.5px');
  });

  afterEach(() => {
    document.documentElement.removeAttribute('style');
  });

  it('rests at the height of its content', async () => {
    render(
      <ActionSheet defaultOpen>
        <ActionSheetContent>
          <ActionSheetHeader>
            <ActionSheetTitle>Share report</ActionSheetTitle>
          </ActionSheetHeader>
          <ActionSheetList>
            <ActionSheetItem value="copy">Copy link</ActionSheetItem>
            <ActionSheetItem value="pdf">Download PDF</ActionSheetItem>
          </ActionSheetList>
          <ActionSheetCancel>Cancel</ActionSheetCancel>
        </ActionSheetContent>
      </ActionSheet>,
    );
    for (let index = 0; index < 45; index += 1) await frame();
    const panel = document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="panel"]')!;
    const settled = panel.offsetHeight;

    for (let index = 0; index < 30; index += 1) await frame();

    expect(panel.offsetHeight).toBe(settled);
    expect(settled).toBeLessThan(window.innerHeight / 2);
  });
});
