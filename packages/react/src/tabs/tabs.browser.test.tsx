import { render } from '@testing-library/react';
import { cdp } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { press } from '../test/press';
import { Tab, TabList, TabPanel, Tabs } from './index';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/* The theme's motion tokens, which the test document does not load. */
afterEach(() => {
  document.documentElement.removeAttribute('style');
});

/**
 * The marker slid by `left` and `inline-size`, which the main thread lays
 * out: when the panel selected by the click rendered right after it, the
 * frames of the slide were lost and the marker jumped. It slides by
 * `translate` and `scale`, which the compositor runs.
 */
describe('the marker of a tab list', () => {
  it('slides by translate and scale, not by left', async () => {
    document.documentElement.style.setProperty('--slotted-duration-medium', '400ms');
    render(
      <Tabs defaultValue="a">
        <TabList aria-label="Sections">
          <Tab value="a">Overview</Tab>
          <Tab value="b">A much longer section</Tab>
        </TabList>
        <TabPanel value="a">A</TabPanel>
        <TabPanel value="b">B</TabPanel>
      </Tabs>,
    );
    for (let index = 0; index < 3; index += 1) await frame();
    const marker = document.querySelector('[data-part="marker"]') as HTMLElement;

    await press(document.querySelectorAll('[role="tab"]')[1]!, 'mouse');
    await frame();

    const properties = marker
      .getAnimations()
      .flatMap((animation) =>
        (animation.effect as KeyframeEffect)
          .getKeyframes()
          .flatMap((keyframe) => Object.keys(keyframe)),
      );
    expect(properties).toContain('translate');
    expect(properties).toContain('scale');
    expect(properties).not.toContain('left');
    expect(properties).not.toContain('inlineSize');
  });
});

/**
 * The selected marker and the hover bar stand two pixels above the track, and
 * the tabs rise with them, so the bar never covers a count or a tag on the
 * tab's last pixels. The bar sat directly on the track. The contained variant
 * keeps its own geometry.
 */
/** The same tabs, mirrored: nothing in the list is resized, added or selected. */
describe('the marker when the direction of the page flips', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('dir');
  });

  it('stands under its tab again, without a slide', async () => {
    render(
      <Tabs defaultValue="a">
        <TabList aria-label="Sections">
          <Tab value="a">Overview</Tab>
          <Tab value="b">A much longer section</Tab>
        </TabList>
      </Tabs>,
    );
    for (let index = 0; index < 3; index += 1) await frame();
    const marker = document.querySelector('[data-part="marker"]')!;
    const tab = document.querySelector('[role="tab"]')!;
    const middle = (element: Element) => {
      const { left, width } = element.getBoundingClientRect();

      return left + width / 2;
    };

    document.documentElement.dir = 'rtl';
    await frame();

    expect(middle(marker)).toBeCloseTo(middle(tab), 0);
    expect(marker.getAnimations()).toEqual([]);
  });
});

describe('the marker over the track', () => {
  function geometry(orientation: 'horizontal' | 'vertical', variant: 'line' | 'contained') {
    render(
      <Tabs defaultValue="a" orientation={orientation} variant={variant}>
        <TabList aria-label="Sections">
          <Tab value="a">Overview</Tab>
          <Tab value="b">Activity</Tab>
        </TabList>
        <TabPanel value="a">A</TabPanel>
        <TabPanel value="b">B</TabPanel>
      </Tabs>,
    );
    const list = document.querySelector('[data-part="list"]')!.getBoundingClientRect();
    const item = document.querySelector('[data-part="item"]')!.getBoundingClientRect();
    const marker = document.querySelector('[data-part="marker"]')!.getBoundingClientRect();
    return { item, list, marker };
  }

  afterEach(() => {
    document.body.replaceChildren();
  });

  it('leaves two pixels between the bar and the track, the tab raised with the bar', async () => {
    const { item, list, marker } = geometry('horizontal', 'line');
    for (let index = 0; index < 3; index += 1) await frame();
    /* The track is the list's last pixel. */
    expect(list.bottom - 1 - marker.bottom).toBeCloseTo(2, 1);
    expect(marker.bottom).toBeCloseTo(item.bottom, 1);
  });

  it('does the same on the inline-end edge of a vertical list', async () => {
    const { item, list, marker } = geometry('vertical', 'line');
    for (let index = 0; index < 3; index += 1) await frame();
    expect(list.right - 1 - marker.right).toBeCloseTo(2, 1);
    expect(marker.right).toBeCloseTo(item.right, 1);
  });

  it('leaves the contained variant as it was', async () => {
    const { list, marker } = geometry('horizontal', 'contained');
    for (let index = 0; index < 3; index += 1) await frame();
    /* Two space steps of lift and one pixel of offset, inside the track's padding. */
    expect(list.bottom - marker.bottom).toBeGreaterThan(0);
    expect(list.bottom - marker.bottom).toBeLessThan(10);
  });
});

describe('the marker over the track, under forced colors', () => {
  afterEach(async () => {
    await cdp().send('Emulation.setEmulatedMedia', { features: [] });
    document.body.replaceChildren();
  });

  it('keeps the two pixels above the border the track becomes', async () => {
    await cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'forced-colors', value: 'active' }],
    });
    render(
      <Tabs defaultValue="a">
        <TabList aria-label="Sections">
          <Tab value="a">Overview</Tab>
          <Tab value="b">Activity</Tab>
        </TabList>
        <TabPanel value="a">A</TabPanel>
      </Tabs>,
    );
    for (let index = 0; index < 3; index += 1) await frame();
    const list = document.querySelector('[data-part="list"]')!.getBoundingClientRect();
    const item = document.querySelector('[data-part="item"]')!.getBoundingClientRect();
    const marker = document.querySelector('[data-part="marker"]')!.getBoundingClientRect();
    expect(list.bottom - 1 - marker.bottom).toBeCloseTo(2, 1);
    expect(marker.bottom).toBeCloseTo(item.bottom, 1);
  });
});
