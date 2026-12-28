import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlDatePicker } from '@slotted/angular/date-picker';
import { SlDialog, SlDialogBody, SlDialogHeader, SlDialogTitle } from '@slotted/angular/dialog';
import { SlDrawer, SlDrawerBody, SlDrawerHeader, SlDrawerTitle } from '@slotted/angular/drawer';
import { SlMenu, SlMenuItem } from '@slotted/angular/menu';
import {
  SlPopover,
  SlPopoverBody,
  SlPopoverContent,
  SlPopoverHeader,
  SlPopoverLayer,
  SlPopoverTitle,
  SlPopoverTrigger,
} from '@slotted/angular/popover';
import { SlSelect, SlSelectItem } from '@slotted/angular/select';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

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

/* Taken before any test watches a removal, so a failed test leaves the next one the originals. */
const removeChild = Node.prototype.removeChild;
const remove = Element.prototype.remove;

const TALL = 'style="display: block; block-size: 1688px"';
const SHORT = 'style="display: block; block-size: 120px"';

interface Family {
  readonly name: string;
  readonly template: (tall: boolean) => string;
  /**
   * What the family draws at the panel's foot when the consumer writes no
   * footer: a full-width Close, or nothing, which is the documented default
   * of a sheet that commits on a choice.
   */
  readonly foot: 'close' | 'none';
  /** Whether the family can hold content twice the viewport's height. */
  readonly grows: boolean;
}

const rows = (tall: boolean) =>
  Array.from({ length: tall ? 40 : 6 }, (_, index) => `Row ${String(index + 1)}`);

/**
 * #258: the twin of `sheet.conformance.motion.browser.test.tsx` in `@slotted/react`.
 * Six families present a bottom sheet on a phone, and each case below must
 * give the same answer for all six, in either binding.
 */
const FAMILIES: readonly Family[] = [
  {
    name: 'sl-drawer side="bottom"',
    foot: 'close',
    grows: true,
    template: (tall) => `<sl-drawer [(open)]="open" side="bottom">
        <header slDrawerHeader><h2 slDrawerTitle>Sheet</h2></header>
        <div slDrawerBody><div ${tall ? TALL : SHORT}>Content</div></div>
      </sl-drawer>`,
  },
  {
    name: 'slPopover presentation="auto"',
    foot: 'close',
    grows: true,
    template: (tall) => `<ng-container slPopover [(open)]="open" presentation="auto">
        <button slPopoverTrigger type="button">Open</button>
        <ng-template slPopoverLayer>
          <div slPopoverContent>
            <div slPopoverHeader><div slPopoverTitle>Sheet</div></div>
            <div slPopoverBody><div ${tall ? TALL : SHORT}>Content</div></div>
          </div>
        </ng-template>
      </ng-container>`,
  },
  {
    name: 'sl-dialog presentation="auto"',
    foot: 'close',
    grows: true,
    template: (tall) => `<sl-dialog [(open)]="open">
        <header slDialogHeader><h2 slDialogTitle>Sheet</h2></header>
        <div slDialogBody><div ${tall ? TALL : SHORT}>Content</div></div>
      </sl-dialog>`,
  },
  {
    name: 'sl-menu',
    foot: 'none',
    grows: true,
    template: (tall) => `<sl-menu [(open)]="open" presentation="auto">
        ${rows(tall)
          .map((label) => `<button slMenuItem>${label}</button>`)
          .join('')}
      </sl-menu>`,
  },
  {
    name: 'sl-select',
    foot: 'none',
    grows: true,
    template: (tall) => `<sl-select [(open)]="open" presentation="auto">
        ${rows(tall)
          .map((label) => `<sl-select-item value="${label}">${label}</sl-select-item>`)
          .join('')}
      </sl-select>`,
  },
  {
    name: 'slDatePicker',
    foot: 'none',
    grows: false,
    template: () =>
      `<div slDatePicker aria-label="Due date" [open]="open()" (openChange)="open.set($event.value)"></div>`,
  },
];

@Component({
  standalone: true,
  imports: [
    SlDatePicker,
    SlDialog,
    SlDialogBody,
    SlDialogHeader,
    SlDialogTitle,
    SlDrawer,
    SlDrawerBody,
    SlDrawerHeader,
    SlDrawerTitle,
    SlMenu,
    SlMenuItem,
    SlPopover,
    SlPopoverBody,
    SlPopoverContent,
    SlPopoverHeader,
    SlPopoverLayer,
    SlPopoverTitle,
    SlPopoverTrigger,
    SlSelect,
    SlSelectItem,
  ],
  template: '',
})
class Host {
  readonly open = signal(false);
}

describe('a bottom sheet, the same in every family (#258)', () => {
  beforeEach(async () => {
    await page.viewport(390, 844);
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    for (const [name, value] of TOKENS) document.documentElement.style.setProperty(name, value);
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
    document.documentElement.removeAttribute('style');
    await cdp().send('Emulation.setEmulatedMedia', { features: [] });
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  });

  describe('1. entrance', () => {
    it.each(FAMILIES)('$name travels up in the slide tokens', async (family) => {
      const host = mount(family);

      host.open.set(true);
      const travel = await firstTravel();

      expect(travel).toMatchObject(SLIDE);
      await rested();
    });
  });

  describe('2. exit by every way but the hand', () => {
    const ways = [
      ['a press on the scrim', () => pressScrim()],
      ['Escape', () => userEvent.keyboard('{Escape}')],
      ['open=false', (host: Host) => host.open.set(false)],
    ] as const;

    it.each(FAMILIES.flatMap((family) => ways.map(([way, act]) => ({ act, family, way }))))(
      '$family.name leaves by $way in the exit tokens, below the viewport before it unmounts',
      async ({ act, family }) => {
        const { exit, host } = await openThenWatchExit(family);

        await act(host);

        expect(await exit.travel()).toMatchObject(EXIT);
        expect(await exit.lastTop()).toBeGreaterThanOrEqual(window.innerHeight - 1);
      },
    );

    it.each(FAMILIES.filter((family) => family.foot === 'close'))(
      '$name leaves by its Close in the exit tokens, below the viewport before it unmounts',
      async (family) => {
        const { exit } = await openThenWatchExit(family);

        panel().querySelector<HTMLElement>('[data-part="close"]')!.click();

        expect(await exit.travel()).toMatchObject(EXIT);
        expect(await exit.lastTop()).toBeGreaterThanOrEqual(window.innerHeight - 1);
      },
    );
  });

  describe('3. exit by a finger released past the threshold', () => {
    it.each(FAMILIES)(
      '$name travels on from the released offset in the exit tokens, opaque',
      async (family) => {
        const { exit } = await openThenWatchExit(family);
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
      const host = mount(family);
      host.open.set(true);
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
        const host = mount(family, true);
        host.open.set(true);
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
      const host = mount(family);
      host.open.set(true);
      await rested();
      const close = panel().querySelector<HTMLElement>('[data-part="footer"] [data-part="close"]');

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
        const host = mount(family);

        host.open.set(true);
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
      const { exit } = await openThenWatchExit(family);

      expect(exit.travels()).toBe(0);

      const box = panel().getBoundingClientRect();
      await drag(box.left + box.width / 2, box.top + 12, (window.innerHeight - box.top) * 0.6);
      await touch('touchEnd', box.left + box.width / 2, window.innerHeight - 4);
      await exit.lastTop();

      expect(exit.travels()).toBe(0);
    });
  });
});

/** Renders the family, its open state a signal the test writes as the application would. */
function mount(family: Family, tall = false): Host {
  TestBed.overrideComponent(Host, { set: { template: family.template(tall) } });
  const fixture = TestBed.createComponent(Host);
  fixture.autoDetectChanges();

  return fixture.componentInstance;
}

/**
 * Opens the family and watches it leave: every frame's opacity of the panel
 * and every travel it runs, and where the panel stands when its layer
 * leaves the document.
 */
async function openThenWatchExit(family: Family) {
  const host = mount(family);
  host.open.set(true);
  await rested();
  const watched = panel();

  const layerNode = layer()!;
  const opacities: string[] = [];
  let travels = 0;
  let travel: ReturnType<typeof timingOf> | null = null;
  let removedTop: number | null = null;
  const leaving = () => {
    if (removedTop !== null) return;
    removedTop = watched.getBoundingClientRect().top;
    opacities.push(getComputedStyle(watched).opacity);
  };
  const spies = [
    vi.spyOn(Node.prototype, 'removeChild').mockImplementation(function (this: Node, child) {
      if (child === layerNode || child.contains(layerNode)) leaving();
      return removeChild.call(this, child) as never;
    }),
    vi.spyOn(Element.prototype, 'remove').mockImplementation(function (this: Element) {
      if (this === layerNode || this.contains(layerNode)) leaving();
      remove.call(this);
    }),
  ];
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

  const exit = {
    lastTop: async () => {
      await vi.waitFor(() => expect(removedTop).not.toBeNull(), { timeout: 3000 });
      watching = false;
      for (const spy of spies) spy.mockRestore();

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

  return { exit, host };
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
    const [travel] = layer() === null ? [] : panel().getAnimations();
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
    expect(layer()?.hasAttribute('data-sheet-ready')).toBe(true);
    expect(layer()?.hasAttribute('data-sheet-moving')).toBe(false);
  });
  await frames(2);
}

function layer() {
  return document.querySelector<HTMLElement>('[data-presentation="sheet"][data-sheet]');
}

function panel() {
  return layer()!.querySelector<HTMLElement>(':scope > [data-sheet-panel]')!;
}

async function pressScrim() {
  await userEvent.click(layer()!.querySelector<HTMLElement>(':scope > [data-part="backdrop"]')!, {
    position: { x: 195, y: 20 },
  });
}

/** Scrolls what scrolls in the sheet halfway: the layer under one scroll, the body otherwise. */
function scrollBody() {
  const body = panel().querySelector<HTMLElement>('[data-part="body"]')!;
  const scroller = layer()!.getAttribute('data-sheet') === 'panel' ? layer()! : body;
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

/**
 * A touch at a point of the test frame. The runner draws the frame scaled
 * inside its own page, and the input domain takes the page's coordinates.
 */
async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) {
  const frameBox = window.frameElement?.getBoundingClientRect();
  const scale = frameBox === undefined ? 1 : frameBox.width / window.innerWidth;
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints:
      type === 'touchEnd'
        ? []
        : [{ x: (frameBox?.left ?? 0) + x * scale, y: (frameBox?.top ?? 0) + y * scale }],
  });
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
