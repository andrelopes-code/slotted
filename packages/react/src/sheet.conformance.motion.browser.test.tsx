import { act, render } from '@testing-library/react';
import { useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DatePicker } from './date-picker';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from './drawer';
import { Menu, MenuContent, MenuItem, MenuTrigger } from './menu';
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverLayer,
  PopoverTitle,
  PopoverTrigger,
} from './popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

const SLIDE = { duration: 240, easing: 'cubic-bezier(0.2, 0, 0, 1)' };
const EXIT = { duration: 180, easing: 'cubic-bezier(0.3, 0, 1, 1)' };

/** The theme of the run: the foundation's motion scale, and the sheet's own tokens. */
const TOKENS = [
  ['--slotted-duration-short', '120ms'],
  ['--slotted-duration-medium', '200ms'],
  ['--slotted-duration-long', '320ms'],
  ['--slotted-easing-standard', 'ease'],
  ['--slotted-easing-exit', 'ease-in'],
  ['--slotted-sheet-slide-duration', `${String(SLIDE.duration)}ms`],
  ['--slotted-sheet-slide-easing', SLIDE.easing],
  ['--slotted-sheet-exit-duration', `${String(EXIT.duration)}ms`],
  ['--slotted-sheet-exit-easing', EXIT.easing],
  ['--slotted-sheet-radius', '20px'],
] as const;

interface FamilyProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  /** Content twice the viewport's height. */
  readonly tall: boolean;
}

interface Family {
  readonly name: string;
  readonly render: (props: FamilyProps) => ReactElement;
  readonly trigger: () => HTMLElement;
  /**
   * What the family draws at the panel's foot when the consumer writes no
   * footer: a full-width Close, or nothing, which is the documented default
   * of a sheet that commits on a choice.
   */
  readonly foot: 'close' | 'none';
  /** Whether the family can hold content twice the viewport's height. */
  readonly grows: boolean;
}

const byText = (text: string) => () =>
  [...document.querySelectorAll<HTMLElement>('button')].find(
    (button) => button.textContent === text,
  )!;

/**
 * #258: six families present a bottom sheet on a phone, and each case below
 * must give the same answer for all six. One table, so a family that drifts
 * from the others fails here.
 */
const FAMILIES: readonly Family[] = [
  {
    name: 'Drawer side="bottom"',
    foot: 'close',
    grows: true,
    render: ({ onOpenChange, open, tall }) => (
      <Drawer onOpenChange={onOpenChange} open={open} side="bottom">
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Sheet</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>{content(tall)}</DrawerBody>
        </DrawerPanel>
      </Drawer>
    ),
    trigger: byText('Open'),
  },
  {
    name: 'Popover presentation="auto"',
    foot: 'close',
    grows: true,
    render: ({ onOpenChange, open, tall }) => (
      <Popover onOpenChange={onOpenChange} open={open} presentation="auto">
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverLayer>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Sheet</PopoverTitle>
            </PopoverHeader>
            <PopoverBody>{content(tall)}</PopoverBody>
          </PopoverContent>
        </PopoverLayer>
      </Popover>
    ),
    trigger: byText('Open'),
  },
  {
    name: 'Dialog presentation="auto"',
    foot: 'close',
    grows: true,
    render: ({ onOpenChange, open, tall }) => (
      <Dialog onOpenChange={onOpenChange} open={open}>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Sheet</DialogTitle>
          </DialogHeader>
          <DialogBody>{content(tall)}</DialogBody>
        </DialogContent>
      </Dialog>
    ),
    trigger: byText('Open'),
  },
  {
    name: 'Menu',
    foot: 'none',
    grows: true,
    render: ({ onOpenChange, open, tall }) => (
      <Menu onOpenChange={onOpenChange} open={open} presentation="auto">
        <MenuTrigger>Open</MenuTrigger>
        <MenuContent>
          {rows(tall).map((label) => (
            <MenuItem key={label}>{label}</MenuItem>
          ))}
        </MenuContent>
      </Menu>
    ),
    trigger: byText('Open'),
  },
  {
    name: 'Select',
    foot: 'none',
    grows: true,
    render: ({ onOpenChange, open, tall }) => (
      <Select aria-label="Row" onOpenChange={onOpenChange} open={open} presentation="auto">
        <SelectTrigger>
          <SelectValue placeholder="Open" />
        </SelectTrigger>
        <SelectContent>
          {rows(tall).map((label) => (
            <SelectItem key={label} value={label}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
    trigger: () => document.querySelector<HTMLElement>('[data-part="trigger"]')!,
  },
  {
    name: 'DatePicker',
    foot: 'none',
    grows: false,
    render: ({ onOpenChange, open }) => (
      <DatePicker aria-label="Due date" onOpenChange={onOpenChange} open={open} />
    ),
    trigger: () => document.querySelector<HTMLElement>('[data-part="trigger"]')!,
  },
];

describe('a bottom sheet, the same in every family (#258)', () => {
  beforeEach(async () => {
    await page.viewport(390, 844);
    for (const [name, value] of TOKENS) document.documentElement.style.setProperty(name, value);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    document.documentElement.removeAttribute('style');
    await cdp().send('Emulation.setEmulatedMedia', { features: [] });
    await page.viewport(412, 915);
  });

  describe('1. entrance', () => {
    it.each(FAMILIES)('$name travels up in the slide tokens', async (family) => {
      mount(family);

      await userEvent.click(family.trigger());
      const travel = await firstTravel();

      expect(travel).toMatchObject(SLIDE);
      await rested();
    });
  });

  describe('2. exit by every way but the hand', () => {
    const ways = [
      ['a press on the scrim', pressScrim],
      ['Escape', () => userEvent.keyboard('{Escape}')],
      [
        'open={false}',
        () => {
          act(() => closeFromOutside());
        },
      ],
    ] as const;

    it.each(FAMILIES.flatMap((family) => ways.map(([way, act]) => ({ act, family, way }))))(
      '$family.name leaves by $way in the exit tokens, below the viewport before it unmounts',
      async ({ act, family }) => {
        const exit = await openThenWatchExit(family);

        await act();

        expect(await exit.travel()).toMatchObject(EXIT);
        expect(await exit.lastTop()).toBeGreaterThanOrEqual(window.innerHeight - 1);
      },
    );

    it.each(FAMILIES.filter((family) => family.foot === 'close'))(
      '$name leaves by its Close in the exit tokens, below the viewport before it unmounts',
      async (family) => {
        const exit = await openThenWatchExit(family);

        await userEvent.click(panel().querySelector<HTMLElement>('[data-part="close"]')!);

        expect(await exit.travel()).toMatchObject(EXIT);
        expect(await exit.lastTop()).toBeGreaterThanOrEqual(window.innerHeight - 1);
      },
    );
  });

  describe('3. exit by a finger released past the threshold', () => {
    it.each(FAMILIES)(
      '$name travels on from the released offset in the exit tokens, opaque',
      async (family) => {
        const exit = await openThenWatchExit(family);
        const box = panel().getBoundingClientRect();
        const x = box.left + box.width / 2;
        const y = box.top + 12;
        const by = (window.innerHeight - box.top) * 0.6;

        await drag(x, y, by);
        const released = panel().getBoundingClientRect().top;
        await touch('touchEnd', x, y + by);
        const travel = await firstTravel();
        const start = topAtTravelStart();

        expect(travel).toMatchObject(EXIT);
        expect(Math.abs(start - released)).toBeLessThanOrEqual(box.height * 0.1);
        expect(await exit.lastTop()).toBeGreaterThanOrEqual(window.innerHeight - 1);
        expect(exit.opacities()).toEqual(exit.opacities().map(() => '1'));
      },
    );
  });

  describe('4. a drag from the body', () => {
    it.each(FAMILIES)('$name follows a touch that starts 160 px below its top', async (family) => {
      mount(family);
      await userEvent.click(family.trigger());
      await rested();
      const box = panel().getBoundingClientRect();
      const x = box.left + box.width / 2;

      /* Down by as much as the screen leaves under the finger: a touch off the screen is no touch. */
      const by = Math.min(120, window.innerHeight - (box.top + 160) - 8);

      await drag(x, box.top + 160, by);
      const moved = panel().getBoundingClientRect().top - box.top;
      await touch('touchEnd', x, box.top + 160 + by);

      expect(moved).toBeGreaterThan(by / 2);
    });
  });

  describe('5. the footer while the body scrolls', () => {
    it.each(FAMILIES.filter((family) => family.grows && family.foot === 'close'))(
      '$name keeps its footer at the foot of the panel',
      async (family) => {
        mount(family, true);
        await userEvent.click(family.trigger());
        await rested();

        scrollBody();
        await frames(10);
        const foot = Math.min(panel().getBoundingClientRect().bottom, window.innerHeight);
        const footer = panel()
          .querySelector<HTMLElement>('[data-part="footer"]')!
          .getBoundingClientRect();

        expect(Math.abs(footer.bottom - foot)).toBeLessThanOrEqual(1);
      },
    );
  });

  describe('6. the way out at the foot', () => {
    it.each(FAMILIES)('$name draws its foot when the consumer writes none', async (family) => {
      mount(family);
      await userEvent.click(family.trigger());
      await rested();
      const footer = panel().querySelector<HTMLElement>(':scope [data-part="footer"]');
      const close = footer?.querySelector<HTMLElement>('[data-part="close"]') ?? null;

      if (family.foot === 'close') {
        expect(close!.getBoundingClientRect().width).toBeGreaterThan(panel().clientWidth * 0.8);
      }

      if (family.foot === 'none') expect(panel().querySelector('[data-part="close"]')).toBeNull();
    });
  });

  describe('7. the radius', () => {
    it.each(FAMILIES.flatMap((family) => ['20px', '0px'].map((radius) => ({ family, radius }))))(
      '$family.name rounds its top corners by --slotted-sheet-radius: $radius',
      async ({ family, radius }) => {
        document.documentElement.style.setProperty('--slotted-sheet-radius', radius);
        mount(family);

        await userEvent.click(family.trigger());
        await rested();
        const style = getComputedStyle(panel());

        expect(style.borderTopLeftRadius).toBe(radius);
        expect(style.borderTopRightRadius).toBe(radius);
      },
    );
  });

  describe('8. reduced motion', () => {
    it.each(FAMILIES)('$name arrives and leaves at once', async (family) => {
      await cdp().send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
      });
      const exit = await openThenWatchExit(family);

      expect(exit.travels()).toBe(0);

      const box = panel().getBoundingClientRect();
      await drag(box.left + box.width / 2, box.top + 12, (window.innerHeight - box.top) * 0.6);
      await touch('touchEnd', box.left + box.width / 2, window.innerHeight - 4);
      await exit.lastTop();

      expect(exit.travels()).toBe(0);
    });
  });
});

/** What the application does to close the family on its own: `open={false}`. */
let closeFromOutside = () => undefined as void;

/** Renders the family, controlled by state the application also writes. */
function mount(family: Family, tall = false) {
  function Harness({ children }: { children: (props: FamilyProps) => ReactNode }) {
    const [open, setOpen] = useState(false);
    closeFromOutside = () => setOpen(false);

    return children({ onOpenChange: setOpen, open, tall });
  }

  render(<Harness>{(props) => family.render(props)}</Harness>);
}

/**
 * Opens the family and watches it leave: every frame's opacity of the panel
 * and every travel it runs, and where the panel stands when its layer
 * leaves the document.
 */
async function openThenWatchExit(family: Family) {
  mount(family);
  await userEvent.click(family.trigger());
  await rested();
  const watched = panel();
  const layerNode = layer();
  const opacities: string[] = [];
  let travels = 0;
  let travel: ReturnType<typeof timingOf> | null = null;
  let removedTop: number | null = null;
  const remove = Node.prototype.removeChild;
  const spy = vi.spyOn(Node.prototype, 'removeChild').mockImplementation(function (
    this: Node,
    child,
  ) {
    if (child === layerNode || child.contains(layerNode)) {
      removedTop = watched.getBoundingClientRect().top;
      opacities.push(getComputedStyle(watched).opacity);
    }

    return remove.call(this, child) as never;
  });
  let watching = true;
  const tick = () => {
    if (!watching || !watched.isConnected) return;
    opacities.push(getComputedStyle(watched).opacity);
    const [running] = watched.getAnimations();
    travels += running === undefined ? 0 : 1;
    if (running !== undefined) travel ??= timingOf(running);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  return {
    lastTop: async () => {
      /* Restored on a timeout too: a spy left in place wraps the next test's, and the two
         recurse until the stack runs out. */
      try {
        await vi.waitFor(() => expect(removedTop).not.toBeNull(), { timeout: 3000 });
      } finally {
        watching = false;
        spy.mockRestore();
      }

      return removedTop!;
    },
    opacities: () => opacities,
    travels: () => travels,
    /** Seen by the frame it ran in: a press takes longer to return than the exit lasts. */
    travel: async () => {
      await vi.waitFor(() => expect(travel).not.toBeNull(), { timeout: 3000 });

      return travel!;
    },
  };
}

/**
 * The panel's top in the first frame of its travel. A slow runner lets frames
 * of the travel pass before the test reads it, so the travel is read at time 0
 * and put back where it was, with no frame between.
 */
function topAtTravelStart(): number {
  const [travel] = panel().getAnimations();
  if (travel === undefined) return panel().getBoundingClientRect().top;

  const time = travel.currentTime;
  travel.pause();
  travel.currentTime = 0;
  const top = panel().getBoundingClientRect().top;
  travel.currentTime = time;
  travel.play();

  return top;
}

/** The first travel the panel runs from now, by its timing. */
async function firstTravel() {
  for (let index = 0; index < 60; index += 1) {
    const [travel] = panel().getAnimations();
    if (travel !== undefined) {
      return timingOf(travel);
    }

    await frames(1);
  }

  return null;
}

function timingOf(travel: Animation) {
  const { duration, easing } = travel.effect!.getComputedTiming();

  return { duration, easing };
}

/** The sheet has risen to its rest: laid out, and no travel in flight. */
async function rested() {
  await vi.waitFor(() => {
    expect(layer().hasAttribute('data-sheet-ready')).toBe(true);
    expect(layer().hasAttribute('data-sheet-moving')).toBe(false);
  });
  /* Ready is written a frame before the opening travel starts: on a loaded runner a press
     landed in between, and the rise that followed was read as the exit. */
  let still = 0;
  let top = Number.NaN;
  for (let index = 0; index < 120 && still < 3; index += 1) {
    await frames(1);
    const now = panel().getBoundingClientRect().top;
    still = now === top && panel().getAnimations().length === 0 ? still + 1 : 0;
    top = now;
  }
}

function layer() {
  return document.querySelector<HTMLElement>('[data-presentation="sheet"][data-sheet]')!;
}

function panel() {
  return layer().querySelector<HTMLElement>(':scope > [data-sheet-panel]')!;
}

async function pressScrim() {
  await userEvent.click(layer().querySelector<HTMLElement>(':scope > [data-part="backdrop"]')!, {
    position: { x: 195, y: 20 },
  });
}

/** Scrolls what scrolls in the sheet halfway: the layer under one scroll, the body otherwise. */
function scrollBody() {
  const body = panel().querySelector<HTMLElement>('[data-part="body"]')!;
  const scroller = layer().getAttribute('data-sheet') === 'panel' ? layer() : body;
  scroller.scrollTo({ behavior: 'instant', top: scroller.scrollHeight / 2 });
}

/** A finger down at a point and moved down by `by`, holding still before it lifts. */
async function drag(x: number, y: number, by: number) {
  await touch('touchStart', x, y);
  for (let step = 1; step <= 12; step += 1) {
    await touch('touchMove', x, y + (by * step) / 12);
    await frames(1);
  }

  await frames(6);
}

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) {
  const frameBox = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints:
      type === 'touchEnd' ? [] : [{ x: (frameBox?.left ?? 0) + x, y: (frameBox?.top ?? 0) + y }],
  });
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}

function content(tall: boolean) {
  return <div style={{ blockSize: tall ? 844 * 2 : 120 }}>Content</div>;
}

function rows(tall: boolean) {
  return Array.from({ length: tall ? 40 : 6 }, (_, index) => `Row ${String(index + 1)}`);
}
