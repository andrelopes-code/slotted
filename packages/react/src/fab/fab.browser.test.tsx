import { act, render } from '@testing-library/react';
import { cdp, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { Glyph, Icon } from '../icon';
import type { GlyphName } from '../icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '../page-header';
import { TabBar, TabBarItem, TabBarLabel } from '../tab-bar';
import { createToaster, ToastRegion } from '../toast';
import {
  Fab,
  FabAction,
  FabActions,
  FabBackToTop,
  FabButton,
  FabGroup,
  FabIcon,
  FabLabel,
} from './index';
import type { FabActionsProps, FabButtonProps, FabPlacement, FabProps } from './index';

const MARGIN = 16;
const PLACEMENTS = ['top', 'center', 'bottom'].flatMap((block) =>
  ['start', 'center', 'end'].map((inline) => `${block}-${inline}` as FabPlacement),
);
/** What the default theme writes: the suite runs on the contract alone, where nothing moves. */
const MOTION = {
  '--slotted-duration-long': '320ms',
  '--slotted-duration-loop-slow': '1600ms',
  '--slotted-duration-medium': '200ms',
  '--slotted-duration-short': '120ms',
  '--slotted-duration-spring': '700ms',
  '--slotted-easing-spring':
    'linear(0, 0.006, 0.025 2.8%, 0.101 6.1%, 0.539 18.9%, 0.721 25.3%, 0.849 31.5%, 0.937 38.1%, 1.006 50.1%, 1.017 63.9%, 1)',
  '--slotted-easing-standard': 'cubic-bezier(0.2, 0, 0, 1)',
};
const VIEW = { height: window.innerHeight, width: document.documentElement.clientWidth };

afterEach(() => {
  document.documentElement.dir = 'ltr';
  document.documentElement.removeAttribute('style');
  window.scrollTo(0, 0);
});

describe('where a floating button stands', () => {
  it.each(['ltr', 'rtl'])('is one margin from its edges, or in the middle, in %s', (dir) => {
    document.documentElement.dir = dir;
    render(
      <>
        {PLACEMENTS.map((placement) => (
          <Single key={placement} placement={placement} />
        ))}
      </>,
    );

    for (const root of document.querySelectorAll('[data-ui="fab"]')) {
      const [block, inline] = root.getAttribute('data-placement')!.split('-');
      const box = root.querySelector('[data-part="button"]')!.getBoundingClientRect();
      const left = inline === (dir === 'ltr' ? 'start' : 'end');

      if (block === 'top') expect(box.top).toBeCloseTo(MARGIN, 1);
      if (block === 'bottom') expect(VIEW.height - box.bottom).toBeCloseTo(MARGIN, 1);
      if (block === 'center') expect(box.top + box.height / 2).toBeCloseTo(VIEW.height / 2, 0);
      if (inline === 'center') expect(box.left + box.width / 2).toBeCloseTo(VIEW.width / 2, 0);
      else if (left) expect(box.left).toBeCloseTo(MARGIN, 1);
      else expect(VIEW.width - box.right).toBeCloseTo(MARGIN, 1);
    }
  });

  it('is the corner of the pane it is written in, at any scroll of it', async () => {
    const { container } = render(
      <div style={{ blockSize: 300, inlineSize: 260, overflow: 'auto' }}>
        <div style={{ blockSize: 900 }} />
        <Single extended={false} position="sticky" />
      </div>,
    );
    const pane = container.firstElementChild!;
    const gap = () => pane.getBoundingClientRect().bottom - button().getBoundingClientRect().bottom;

    expect(gap()).toBeCloseTo(MARGIN, 0);
    pane.scrollTop = 250;
    await frames(2);
    expect(gap()).toBeCloseTo(MARGIN, 0);
    expect(pane.scrollHeight).toBe(900);
  });

  it('takes its room without a complaint of the browser, over a bar that takes its own', async () => {
    const complaints: string[] = [];
    const listen = (event: ErrorEvent) => complaints.push(event.message);
    window.addEventListener('error', listen);
    render(
      <>
        <div style={{ blockSize: 3000, paddingBlockEnd: 'var(--slotted-fab-clearance)' }} />
        <TabBar aria-label="Northwind">
          <TabBarItem href="#orders" value="orders">
            <TabBarLabel>Orders</TabBarLabel>
          </TabBarItem>
        </TabBar>
        <Single />
      </>,
    );
    await pause(300);
    window.removeEventListener('error', listen);

    expect(complaints).toEqual([]);
    const taken = VIEW.height - button().getBoundingClientRect().top;
    const room = document.documentElement.style.getPropertyValue('--slotted-fab-clearance');
    expect(Number.parseFloat(room)).toBeGreaterThanOrEqual(Math.floor(taken));
  });

  it('publishes the room it takes, and takes it back as it leaves', async () => {
    const { unmount } = render(<Single />);
    const room = () => document.documentElement.style.getPropertyValue('--slotted-fab-clearance');

    await expect.poll(room).toBe(`${String(56 + MARGIN + 12)}px`);
    unmount();
    expect(room()).toBe('');
  });

  it('answers a finger over 48 pixels at its smallest', () => {
    render(<Single extended={false} size="sm" />);
    const box = button().getBoundingClientRect();

    expect(box.width).toBeCloseTo(40, 1);
    expect(button().contains(document.elementFromPoint(box.left - 3, box.top - 3))).toBe(true);
  });
});

describe('a floating button as the page scrolls', () => {
  it('folds its label on the way down and has it back on the way up', async () => {
    render(<Page />);
    const whole = button().offsetWidth;

    await scrollBy(200);
    await expect.poll(() => button().offsetWidth).toBe(56);
    await scrollBy(-60);
    await expect.poll(() => button().offsetWidth).toBe(whole);
  });

  it('lets the words go before the width closes, and opens it before they are back', async () => {
    move();
    render(<Page />);
    const words = button().querySelector('[data-part="label"] > [data-part="face"]')!;
    const whole = button().offsetWidth;
    const seen = () => Number(getComputedStyle(words).opacity);
    const closed = () => (whole - button().offsetWidth) / (whole - 56);

    await scrollBy(200);
    await at(80);
    expect(seen()).toBeLessThan(0.1);
    expect(closed()).toBeGreaterThan(0);
    expect(closed()).toBeLessThan(0.35);
    for (const animation of document.getAnimations()) animation.finish();
    expect(button().offsetWidth).toBe(56);

    await scrollBy(-60);
    await at(120);
    expect(seen()).toBe(0);
    expect(closed()).toBeLessThan(0.6);
  });

  it('leaves on the way down, and is back once the scroll rests', async () => {
    render(<Page hideOnScroll revealDelay={300} />);

    await scrollBy(200);
    expect(root().hasAttribute('data-concealed')).toBe(true);
    await expect.poll(() => root().hasAttribute('data-concealed')).toBe(false);
  });

  it('leaves by the edge as one solid piece, and comes back as one', async () => {
    move();
    render(<Page hideOnScroll />);
    const whole = button().offsetWidth;
    const start = button().getBoundingClientRect().top;
    const look = () => ({
      ink: Number(getComputedStyle(button()).opacity),
      top: button().getBoundingClientRect().top,
      width: button().offsetWidth,
    });

    await scrollBy(200);
    for (const time of [40, 80, 120, 160]) {
      await at(time);
      expect(look()).toMatchObject({ ink: 1, width: whole });
      expect(look().top).toBeGreaterThan(start);
    }
    for (const animation of document.getAnimations()) animation.finish();
    expect(look().top).toBeGreaterThanOrEqual(VIEW.height + 12);

    await scrollBy(-60);
    await at(120);
    expect(look().width).toBe(whole);
    expect(look().ink).toBeGreaterThan(0.9);
    expect(look().top).toBeGreaterThan(start);
  });

  it('goes under a tab bar on its way out, and off the screen from over a toast', async () => {
    document.documentElement.style.setProperty('--slotted-tab-bar-block-size', '56px');
    render(<Page hideOnScroll revealDelay={5000} />);
    root().style.setProperty('--slotted-fab-lift', '80px');

    await scrollBy(200);
    await settled();

    expect(button().getBoundingClientRect().top).toBeGreaterThanOrEqual(VIEW.height + 12);
    expect(Number(getComputedStyle(root()).zIndex)).toBeLessThan(100);
  });

  it('adds nothing to what a pane has to scroll as it leaves', async () => {
    render(
      <div data-testid="pane" style={{ blockSize: 300, overflowY: 'auto' }}>
        <div style={{ blockSize: 1200 }} />
        <Single hideOnScroll position="sticky" revealDelay={5000} />
      </div>,
    );
    const pane = document.querySelector<HTMLElement>('[data-testid="pane"]')!;
    const length = pane.scrollHeight;

    act(() => {
      pane.scrollTo(0, length);
    });
    await expect.poll(() => root().hasAttribute('data-concealed')).toBe(true);
    await settled();

    expect(pane.scrollHeight).toBe(length);
    expect(pane.scrollWidth).toBe(pane.clientWidth);
  });

  it('is out of sight from the middle of the screen, which has no edge to leave by', async () => {
    render(<Page hideOnScroll placement="center-center" revealDelay={5000} />);

    await scrollBy(200);
    await settled();

    expect(getComputedStyle(button()).opacity).toBe('0');
  });

  it('never leaves with the focus in it', async () => {
    render(<Page hideOnScroll />);
    button().focus();

    await scrollBy(200);

    expect(root().hasAttribute('data-concealed')).toBe(false);
  });

  it('brings the way back to the top, which goes there', async () => {
    render(
      <Page>
        <FabBackToTop />
      </Page>,
    );
    const back = document.querySelector<HTMLElement>('[data-part="back-to-top"]')!;
    expect(back.hasAttribute('data-shown')).toBe(false);

    await scrollBy(400);
    await expect.poll(() => back.hasAttribute('data-shown')).toBe(true);
    act(() => back.click());
    await expect.poll(() => window.scrollY, { timeout: 3000 }).toBe(0);
  });
});

describe('a floating button that says something else', () => {
  it.each([
    ['fewer', 'New order', 'Write'],
    ['more', 'Write', 'Upload a file'],
  ])('puts %s words where the others stood, and its width goes with them', async (_, old, next) => {
    move();
    const { rerender } = render(<Single label={old} />);
    await settled();
    const from = button().offsetWidth;
    const [{ x: place }] = words() as [Word];

    rerender(<Single label={next} />);
    for (const time of [20, 60, 100, 160, 240, 320]) {
      await at(time);
      expect(words().map((word) => Math.round(word.x - place))).toEqual([0, 0]);
      if (time === 100) expect(Math.abs(button().offsetWidth - from)).toBeGreaterThan(5);
    }
    for (const animation of document.getAnimations()) animation.finish();
    await settled();
    expect(words()).toMatchObject([{ ink: 1, text: next }]);
    expect(words()[0]!.x).toBeCloseTo(place, 0);
  });

  it('never shows two words, or two marks, one through the other', async () => {
    move();
    const { rerender } = render(<Single />);
    await settled();

    rerender(<Single glyph="pencil" label="Write" />);
    for (const time of [20, 50, 80, 110, 140, 200]) {
      await at(time);
      for (const part of ['label', 'icon']) {
        const inks = faces(part).map((face) => Number(getComputedStyle(face).opacity));
        expect(inks).toHaveLength(2);
        expect(Math.min(...inks)).toBeLessThan(0.2);
      }
    }
  });

  it.each([
    ['Chat', 'Send all'],
    ['Send all', 'Chat'],
  ])('keeps "%s" and "%s" on the middle of their icon in a group', async (old, next) => {
    move();
    const { rerender } = render(<Tile label={old} />);
    await settled();

    rerender(<Tile label={next} />);
    for (const time of [20, 100, 240]) {
      await at(time);
      const { x } = middle(button().querySelector('[data-part="icon"]')!);
      const offsets = faces('label').map((face) => {
        const range = document.createRange();
        range.selectNodeContents(face);
        const { left, right } = range.getBoundingClientRect();

        return Math.abs((left + right) / 2 - x);
      });
      expect(offsets).toHaveLength(2);
      expect(Math.max(...offsets)).toBeLessThan(0.6);
    }
  });

  it('takes other words half-way from where the last ones are', async () => {
    move();
    const { rerender } = render(<Single />);
    await settled();
    rerender(<Single label="Write" />);
    await at(110);
    const half = words().find((word) => word.text === 'Write')!;
    expect(half.ink).toBeGreaterThan(0.1);
    expect(half.ink).toBeLessThan(0.9);

    rerender(<Single label="Upload a file" />);
    await at(0);

    expect(words().find((word) => word.text === 'Write')!.ink).toBeCloseTo(half.ink, 2);
  });
});

describe('the outline of a floating button that works', () => {
  const line = () => document.querySelector('[data-part="ring"] > [data-line]')!;
  const number = (value: string) => Number(/[\d.]+/.exec(value)?.[0]);
  const drawn = () => number(getComputedStyle(line()).strokeDasharray);
  const gone = () => number(getComputedStyle(line()).strokeDashoffset);

  it('goes around as it grows, and goes on while no report comes', async () => {
    move();
    const { rerender } = render(<Single button={{ progress: 0 }} />);
    const seen: number[][] = [];
    for (const time of [400, 800, 1200]) {
      await at(time);
      seen.push([gone(), drawn()].map(Math.round));
    }
    expect(seen).toEqual([
      [25, 8],
      [50, 8],
      [75, 8],
    ]);

    rerender(<Single button={{ progress: 50 }} />);
    await at(1200);
    expect(Math.round(gone())).toBe(75);
    expect(Math.round(drawn())).toBe(54);
  });

  it('is a dash of plain numbers, which every browser draws', () => {
    render(<Single button={{ progress: 40 }} />);

    /* A calculation is refused by Firefox there, and an outline with no dash is a whole one. */
    expect(getComputedStyle(line()).strokeDasharray).not.toContain('calc');
  });

  it('is drawn at an even pace, whatever the steps of the reports', async () => {
    move();
    const { rerender } = render(<Single button={{ progress: 20 }} />);
    await settled();

    rerender(<Single button={{ progress: 40 }} />);
    const lengths: number[] = [];
    for (const time of [80, 160, 240, 320]) {
      await at(time);
      lengths.push(drawn());
    }

    const steps = lengths.slice(1).map((length, index) => length - lengths[index]!);
    expect(Math.min(...steps)).toBeGreaterThan(4);
    expect(Math.max(...steps) - Math.min(...steps)).toBeLessThan(0.2);
  });

  it('closes before it goes', async () => {
    move();
    const { rerender } = render(<Single button={{ progress: 90 }} />);
    await at(400);
    for (const animation of line().parentElement!.getAnimations()) animation.finish();

    rerender(<Single button={{ progress: 100 }} />);
    await at(150);
    expect(drawn()).toBeGreaterThan(98);
    expect(getComputedStyle(line().parentElement!).opacity).toBe('1');
    await at(400);
    expect(getComputedStyle(line().parentElement!).opacity).toBe('0');
  });

  it.each([
    ['the loader', { loading: true }],
    ['the check', { progress: 100 }],
  ])('shows %s after the mark it takes the place of', async (_, next) => {
    move();
    const { rerender } = render(<Single button={{ progress: 99 }} />);
    await at(400);

    rerender(<Single button={next} />);
    for (const time of [30, 70, 110, 160]) {
      await at(time);
      const inks = faces('icon').map((face) => Number(getComputedStyle(face).opacity));
      expect(inks.filter((ink) => ink > 0.2).length).toBeLessThanOrEqual(1);
    }
  });
});

describe('a floating button and a toast', () => {
  it('stands over the toast, and comes back down after it', async () => {
    const toaster = createToaster();
    render(
      <>
        <Single />
        <ToastRegion placement="bottom" toaster={toaster} />
      </>,
    );
    const low = button().getBoundingClientRect().top;
    let id = '';
    act(() => {
      id = toaster.show({ title: 'Task finished' });
    });

    await settled();
    const toast = document.querySelector('[data-ui="toast"]')!.getBoundingClientRect();
    await expect.poll(() => button().getBoundingClientRect().bottom).toBeLessThan(toast.top);

    act(() => toaster.dismiss(id));
    await expect.poll(() => button().getBoundingClientRect().top, { timeout: 3000 }).toBe(low);
  });

  it('stand over the tab bar, one over the other', async () => {
    document.documentElement.style.setProperty('--slotted-tab-bar-block-size', '64px');
    const toaster = createToaster();
    render(
      <>
        <Single />
        <ToastRegion placement="bottom" toaster={toaster} />
      </>,
    );
    act(() => void toaster.show({ title: 'Task finished' }));

    await settled();
    const toast = document.querySelector('[data-ui="toast"]')!.getBoundingClientRect();
    expect(VIEW.height - toast.bottom).toBeGreaterThan(64);
    await expect.poll(() => button().getBoundingClientRect().bottom).toBeLessThan(toast.top);
  });
});

describe('a movable button', () => {
  it('follows the finger, goes on to the nearest place, and is pressed again after it', async () => {
    let presses = 0;
    render(<Movable onPress={() => (presses += 1)} />);
    const from = middle(button());

    await drag(from, { x: -280, y: -400 });
    expect(middle(button()).x).toBeCloseTo(from.x - 280, 0);
    expect(middle(button()).y).toBeCloseTo(from.y - 400, 0);

    await pause(200);
    await touch('touchEnd');
    expect(root().getAttribute('data-placement')).toBe('center-start');
    await expect.poll(() => button().getBoundingClientRect().left, { timeout: 3000 }).toBe(MARGIN);
    expect(presses).toBe(0);

    await tap(middle(button()));
    await expect.poll(() => presses).toBe(1);
  });

  it('goes on past the nearest place when a mouse throws it, and is not pressed', async () => {
    let presses = 0;
    render(<Movable onPress={() => (presses += 1)} />);
    const from = middle(button());

    await mouse('mousePressed', from);
    for (let step = 1; step <= 10; step += 1) {
      await mouse('mouseMoved', { x: from.x, y: from.y - step * 48 });
      await frames(1);
    }
    await mouse('mouseReleased', { x: from.x, y: from.y - 480 });

    expect(root().getAttribute('data-placement')).toBe('top-end');
    await expect.poll(() => button().getBoundingClientRect().top, { timeout: 3000 }).toBe(MARGIN);
    expect(presses).toBe(0);
  });

  it('is caught on its way to a place, and stays under the finger', async () => {
    move();
    render(<Movable />);
    await drag(middle(button()), { x: -280, y: -400 });
    await pause(200);
    await touch('touchEnd');
    await pause(90);

    const finger = middle(button());
    await touch('touchStart', finger);
    const caught = middle(button());
    await pause(80);
    expect(middle(button()).y).toBeCloseTo(caught.y, 0);

    await drag(finger, { x: 60, y: 60 }, false);
    expect(middle(button()).x).toBeCloseTo(caught.x + 60, 0);
    expect(middle(button()).y).toBeCloseTo(caught.y + 60, 0);
    await touch('touchEnd');
  });

  it('starts under the finger without a leap', async () => {
    render(<Movable />);
    const from = middle(button());
    let last = from.y;
    let leap = 0;

    await touch('touchStart', from);
    for (let step = 1; step <= 20; step += 1) {
      await touch('touchMove', { x: from.x, y: from.y - step * 3 });
      await frames(1);
      leap = Math.max(leap, last - middle(button()).y);
      last = middle(button()).y;
    }
    await touch('touchEnd');

    expect(leap).toBeLessThan(6);
    expect(last).toBeCloseTo(from.y - 60, 0);
  });

  it('is never let go behind a header, nor held there, and takes its room once it is gone', async () => {
    render(
      <div style={{ blockSize: 3000 }}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Route 12</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>

        <Movable />
      </div>,
    );
    const header = document.querySelector('[data-ui="page-header"]')!;
    const under = Math.round(header.getBoundingClientRect().bottom) + MARGIN;
    const top = () => button().getBoundingClientRect().top;
    const from = middle(button());

    await drag(from, { x: 0, y: 10 - from.y });
    expect(top()).toBeCloseTo(under, 0);

    await touch('touchEnd');
    expect(root().getAttribute('data-placement')).toBe('top-end');
    await expect.poll(top).toBeCloseTo(under, 0);

    act(() => {
      window.scrollTo(0, 10);
    });
    await frames(2);
    expect(top()).toBeCloseTo(under, 0);

    act(() => {
      window.scrollTo(0, 400);
    });
    await expect.poll(top).toBeCloseTo(MARGIN, 0);
  });

  it('hears a tap right after it was thrown', async () => {
    let presses = 0;
    render(<Movable onPress={() => (presses += 1)} />);

    await drag(middle(button()), { x: -200, y: -400 });
    await touch('touchEnd');
    await pause(60);
    await tap(middle(button()));

    await expect.poll(() => presses).toBe(1);
  });

  it('is pressed, not moved, by a finger that trembles', async () => {
    let presses = 0;
    render(<Movable onPress={() => (presses += 1)} />);

    await tap(middle(button()), { x: -4, y: -3 });

    await expect.poll(() => presses).toBe(1);
    expect(root().getAttribute('data-placement')).toBe('bottom-end');
  });
});

describe('the actions', () => {
  it('starts only what is seen to move, so the frame of the press stays short', async () => {
    move();
    render(<Menu defaultOpen={false} />);
    await settled();
    const actions = document.querySelectorAll('[data-part="action"]').length;

    for (const time of ['open', 'close']) {
      act(() => button().click());
      const moving = document.getAnimations().map((animation) => {
        const { transitionProperty } = animation as CSSTransition;
        const target = (animation.effect as KeyframeEffect).target!;

        return `${target.getAttribute('data-part') ?? ''} ${transitionProperty}`;
      });

      expect(moving.filter((entry) => entry.startsWith('action '))).toHaveLength(actions * 2);
      expect(moving.filter((entry) => entry.endsWith('visibility'))).toEqual(
        time === 'open' ? [] : ['actions visibility'],
      );
      for (const animation of document.getAnimations()) animation.finish();
      await settled();
    }
  });

  it.each(['bottom-end', 'bottom-start', 'bottom-center', 'top-end'] as const)(
    'keep their icons in the column of the button at %s',
    async (placement) => {
      render(<Menu placement={placement} />);
      await settled();
      const column = middle(button()).x;

      for (const icon of document.querySelectorAll('[data-part="action"] [data-part="icon"]'))
        expect(middle(icon).x).toBeCloseTo(column, 0);
    },
  );

  it('stand in a row on the middle of the button, each word over its circle', async () => {
    render(<Menu actions={{ direction: 'start' }} />);
    await settled();

    for (const action of document.querySelectorAll('[data-part="action"]')) {
      const icon = action.querySelector('[data-part="icon"]')!;
      const label = action.querySelector('[data-part="label"]')!;
      expect(middle(icon).y).toBeCloseTo(middle(button()).y, 0);
      expect(middle(label).x).toBeCloseTo(middle(icon).x, 0);
      expect(label.getBoundingClientRect().bottom).toBeLessThan(icon.getBoundingClientRect().top);
    }

    const [first, second, third] = [
      ...document.querySelectorAll('[data-part="action"] [data-part="icon"]'),
    ].map((icon) => middle(icon).x);
    expect(second! - first!).toBeCloseTo(third! - second!, 1);
  });

  it('hold one air and one line between circle and word as they open', async () => {
    move();
    render(<Menu defaultOpen={false} />);
    act(() => button().click());

    for (const time of [60, 120, 200, 320]) {
      await at(time);
      for (const action of document.querySelectorAll('[data-part="action"]')) {
        const icon = action.querySelector('[data-part="icon"]')!;
        const label = action.querySelector('[data-part="label"]')!;
        const air = icon.getBoundingClientRect().left - label.getBoundingClientRect().right;
        expect(air).toBeCloseTo(12, 1);
        expect(middle(label).y).toBeCloseTo(middle(icon).y, 1);
      }
      const [near] = [...document.querySelectorAll('[data-part="action"]')].slice(-1);
      const foot = near!.querySelector('[data-part="icon"]')!.getBoundingClientRect().bottom;
      expect(button().getBoundingClientRect().top - foot).toBeGreaterThan(7);
    }
  });

  it('are out of reach and out of sight while closed', () => {
    render(<Menu defaultOpen={false} />);

    for (const action of document.querySelectorAll<HTMLElement>('[data-part="action"]'))
      expect(action.checkVisibility({ visibilityProperty: true })).toBe(false);
  });

  it('take the focus of a finger’s press without lighting an action', async () => {
    render(<Menu defaultOpen={false} />);

    await tap(middle(button()));

    await expect.poll(() => document.activeElement?.getAttribute('data-part')).toBe('actions');
  });
});

describe('the hint', () => {
  it('names a folded button, and no button whose label is back', async () => {
    const { rerender } = render(<Menu defaultOpen={false} />);
    button().focus();
    await key('Enter');
    await settled();
    await key('Escape');
    await pause(400);
    expect(document.activeElement).toBe(button());
    expect(hints()).toEqual([]);

    button().blur();
    rerender(<Menu defaultOpen={false} extended={false} />);
    button().focus();
    await expect.poll(hints, { timeout: 2000 }).toEqual(['New order']);
  });
});

it('never scales a part as it opens, folds or is pressed', async () => {
  render(<Menu defaultOpen={false} />);
  const parts = [...root().querySelectorAll<HTMLElement>('*')];
  const at = middle(button());
  const scaled = new Set<string>();

  await touch('touchStart', at);
  await frames(2);
  await touch('touchEnd');
  for (let frame = 0; frame < 20; frame += 1) {
    await frames(1);
    for (const part of parts) if (hasScale(part)) scaled.add(part.dataset['part'] ?? part.tagName);
  }

  expect([...scaled]).toEqual([]);
});

it('puts each word of a group under the middle of its icon', () => {
  render(
    <Fab shape="rounded" tone="surface">
      <FabGroup aria-label="Help">
        {['Guide', 'Tour'].map((label) => (
          <FabButton key={label}>
            <FabIcon>
              <Icon>
                <Glyph name="play" />
              </Icon>
            </FabIcon>
            <FabLabel>{label}</FabLabel>
          </FabButton>
        ))}
      </FabGroup>
    </Fab>,
  );

  for (const each of document.querySelectorAll('[data-part="button"]')) {
    const icon = each.querySelector('svg')!;
    const label = each.querySelector('[data-part="label"]')!;
    expect(middle(label).x).toBeCloseTo(middle(icon).x, 0);
    expect(label.getBoundingClientRect().top).toBeGreaterThan(icon.getBoundingClientRect().bottom);
  }
});

interface SingleProps extends FabProps {
  readonly button?: Omit<FabButtonProps, 'children'>;
  readonly glyph?: GlyphName;
  readonly label?: string;
}

function Single({ button, glyph = 'plus', label = 'New order', ...props }: SingleProps) {
  return (
    <Fab {...props}>
      {props.children}
      <FabButton {...button}>
        <FabIcon>
          <Icon>
            <Glyph name={glyph} />
          </Icon>
        </FabIcon>
        <FabLabel>{label}</FabLabel>
      </FabButton>
    </Fab>
  );
}

function Tile({ label }: { readonly label: string }) {
  return (
    <Fab>
      <FabGroup aria-label="Help">
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>{label}</FabLabel>
        </FabButton>
      </FabGroup>
    </Fab>
  );
}

function Page(props: FabProps) {
  return (
    <>
      <div style={{ blockSize: 3000 }} />
      <Single {...props} />
    </>
  );
}

function Menu({ actions, ...props }: FabProps & { readonly actions?: FabActionsProps }) {
  return (
    <Single defaultOpen {...props}>
      <FabActions {...actions}>
        {['Order', 'Invoice sent', 'File'].map((label) => (
          <FabAction key={label}>
            <FabIcon>
              <Icon>
                <Glyph name="file" />
              </Icon>
            </FabIcon>
            <FabLabel>{label}</FabLabel>
          </FabAction>
        ))}
      </FabActions>
    </Single>
  );
}

function Movable({ onPress }: { readonly onPress?: () => void }) {
  return (
    <Fab extended={false} movable>
      <FabButton onClick={onPress}>
        <FabLabel>New order</FabLabel>
      </FabButton>
    </Fab>
  );
}

interface Point {
  readonly x: number;
  readonly y: number;
}

function root() {
  return document.querySelector<HTMLElement>('[data-ui="fab"]')!;
}

function button() {
  return document.querySelector<HTMLElement>('[data-ui="fab"] [data-part="button"]')!;
}

function faces(part: string) {
  return [...button().querySelectorAll(`[data-part="${part}"] > [data-part="face"]`)];
}

interface Word {
  readonly ink: number;
  readonly text: string | null;
  /** From the start edge of the button, which moves as its width does. */
  readonly x: number;
}

function words(): Word[] {
  return faces('label').map((face) => {
    const range = document.createRange();
    range.selectNodeContents(face);

    return {
      ink: Number(getComputedStyle(face).opacity),
      text: face.textContent,
      x: range.getBoundingClientRect().left - button().getBoundingClientRect().left,
    };
  });
}

function hints() {
  return [...document.querySelectorAll('[data-ui="tooltip"][data-open]')].map((hint) =>
    hint.textContent?.trim(),
  );
}

function middle(element: Element): Point {
  const box = element.getBoundingClientRect();

  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/** A box drawn at another size than it was laid out at; a mirrored ring is not one. */
function hasScale(element: Element) {
  const { scale, transform } = getComputedStyle(element);
  const { a, b } = new DOMMatrix(transform === 'none' ? undefined : transform);

  return (scale !== 'none' && scale !== '1') || Math.abs(Math.hypot(a, b) - 1) > 0.001;
}

/** A scroll the page sees as several, the way a finger's is. */
async function scrollBy(distance: number) {
  for (let step = 0; step < 4; step += 1) {
    act(() => {
      window.scrollBy(0, distance / 4);
    });
    await frames(1);
  }
  await frames(1);
}

/** A finger put down and taken along, a step a frame. Let go at once, it throws. */
async function drag(from: Point, by: Point, press = true) {
  if (press) await touch('touchStart', from);
  for (let step = 1; step <= 10; step += 1) {
    await touch('touchMove', {
      x: from.x + (by.x * step) / 10,
      y: from.y + (by.y * step) / 10,
    });
    await frames(1);
  }
}

async function tap(at: Point, tremble: Point = { x: 0, y: 0 }) {
  await touch('touchStart', at);
  await touch('touchMove', { x: at.x + tremble.x, y: at.y + tremble.y });
  await touch('touchEnd');
}

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', point?: Point) {
  const frame = window.frameElement?.getBoundingClientRect();
  const x = (frame?.left ?? 0) + (point?.x ?? 0);
  const y = (frame?.top ?? 0) + (point?.y ?? 0);

  await act(async () => {
    await cdp().send('Input.dispatchTouchEvent', {
      touchPoints: point === undefined ? [] : [{ id: 0, x, y }],
      type,
    });
  });
}

async function key(name: 'Enter' | 'Escape') {
  await act(async () => {
    await userEvent.keyboard(`{${name}}`);
  });
}

async function mouse(type: 'mousePressed' | 'mouseMoved' | 'mouseReleased', point: Point) {
  const frame = window.frameElement?.getBoundingClientRect();

  await act(async () => {
    await cdp().send('Input.dispatchMouseEvent', {
      button: 'left',
      buttons: type === 'mouseReleased' ? 0 : 1,
      clickCount: 1,
      type,
      x: (frame?.left ?? 0) + point.x,
      y: (frame?.top ?? 0) + point.y,
    });
  });
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1)
    await new Promise((resolve) => {
      requestAnimationFrame(resolve);
    });
}

function pause(milliseconds: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}

/** The motion of the default theme. */
function move() {
  for (const [name, value] of Object.entries(MOTION))
    document.documentElement.style.setProperty(name, value);
}

/** Holds every running transition at one time after its start, delays included. */
async function at(milliseconds: number) {
  await frames(1);
  for (const animation of document.getAnimations()) {
    animation.pause();
    animation.currentTime = milliseconds;
  }
}

async function settled() {
  await frames(2);
  await Promise.allSettled(
    document
      .getAnimations()
      .filter((animation) => animation.effect?.getComputedTiming().endTime !== Infinity)
      .map((animation) => animation.finished),
  );
}
