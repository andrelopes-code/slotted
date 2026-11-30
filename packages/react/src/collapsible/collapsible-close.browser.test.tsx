import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import { Collapsible, CollapsibleHeader, CollapsiblePanel, CollapsibleTrigger } from './index';

/* The package loads no theme, so the duration the panel moves over is stated. */
const MOTION = {
  '--slotted-duration-medium': '400ms',
  '--slotted-easing-standard': 'linear',
} as CSSProperties;

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * The panel's track closes over the medium duration, and the content's padding
 * went to nought on the first frame: the words jumped up by the whole padding
 * before the panel had moved, a shift the eye catches on every close. The
 * padding moves with the track, so the words travel with the panel.
 */
describe('a collapsible that closes', () => {
  it('moves its content with the panel rather than ahead of it', async () => {
    const { container } = render(
      <div style={MOTION}>
        <Collapsible defaultOpen>
          <CollapsibleHeader>
            <CollapsibleTrigger>Delivery</CollapsibleTrigger>
          </CollapsibleHeader>
          <CollapsiblePanel>
            <p data-testid="first" style={{ margin: 0 }}>
              Orders ship from Rotterdam within two days.
            </p>
          </CollapsiblePanel>
        </Collapsible>
      </div>,
    );
    const panel = container.querySelector<HTMLElement>('[data-part="panel"]')!;
    const words = container.querySelector<HTMLElement>('[data-testid="first"]')!;
    const offset = () => words.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    const padding = parseFloat(
      getComputedStyle(container.querySelector('[data-part="content"]')!).paddingBlockStart,
    );
    const open = offset();

    container.querySelector<HTMLElement>('[data-part="trigger"]')!.click();
    await frame();
    await frame();

    expect(padding).toBeGreaterThan(4);
    expect(open - offset()).toBeLessThan(padding / 4);
  });
});
