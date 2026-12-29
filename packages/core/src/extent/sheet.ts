/**
 * The bottom sheet of every family that presents one — a bottom `Drawer`, and
 * the phone presentation of `Popover`, `Menu`, `Select` and the pickers —
 * moved by the platform's own scroll.
 *
 * The layer is a scroll container whose `scrollTop` is the visible height of
 * the panel: a spacer the height of the layer comes first, then the panel, so
 * scrolling down the layer lifts the panel into view. The stops are snap
 * points — zero-height markers at each visible height, and the panel's own end
 * for the highest — with `scroll-snap-type: y mandatory`. The finger, the
 * fling and the landing on a stop are then the compositor's, as smooth as any
 * scroll on the page and indifferent to a busy main thread. This module only
 * reads where the scroll came to rest and lays the stops out.
 *
 * The panel and its content are one scroll (`body` left out): pushing up lifts
 * the sheet to the top and goes on through the content. Or a part of the panel
 * scrolls on its own (`body`), inside a panel as tall as its highest stop, and a
 * touch it cannot scroll further passes on to the sheet.
 *
 * Lengths are pixels and extents are fractions of the layer's height.
 *
 * A travel the family asks for — the opening, the close, a stop the grabber
 * or a released mouse drag goes to — is not a smooth scroll, whose time and
 * curve are the browser's. The scroll jumps to the stop and the panel is
 * drawn where it was, then a Web Animations `transform` on the panel takes
 * that offset to nothing: on the compositor, as the scroll is, and in the
 * sheet's tokens. Up reads `--slotted-sheet-slide-duration` and
 * `--slotted-sheet-slide-easing`, down `--slotted-sheet-exit-duration` and
 * `--slotted-sheet-exit-easing`. The scrim's dim layer, which the scroll
 * drives, is animated along with the panel (`data-sheet-travel`), and a close
 * holds the sticky footer where the scroll left it. A travel marks the layer
 * `data-sheet-moving` until the panel arrives: the stylesheet holds the layer
 * drawn with an animation for that long, whatever hides the family's closed
 * layer, and its cancellation on arrival is the end of the exit, or of the
 * entrance, that `presence` waits for; `onHidden` reports a close's arrival in
 * its own frame.
 *
 * A finger released on the sheet is decided here, by `settleExtent` on the
 * release's position and velocity. A release that closes takes the landing
 * over from where the scroll stands: the close travel in the exit tokens, as
 * a scrim press gets, and not the browser's snap curve. A release onto an
 * open stop stays with the snap. A mouse pulls the sheet by its grip
 * (`grip`), and its release is decided the same way.
 *
 * Opening forces no layout: the stops are read once the browser has laid the
 * layer out (`afterLayout`), written in the next frame, and the scroll up
 * begins after the layout that follows. A forced layout in the commit that
 * opens a layer costs hundreds of milliseconds on a throttled phone.
 */

import { sheetDistance } from '../collection/reveal';
import { afterLayout } from '../measure';
import {
  addExtentSample,
  extentVelocity,
  orderSnapPoints,
  settleExtent,
  type ExtentSample,
} from './extent';
import { contentLength } from './gesture';

/** What a content sheet leaves above itself: a strip of scrim for the press outside. */
export const SHEET_RESERVE = 'var(--slotted-space-12, 4rem)';

/** How long a close by the hand waits before it reads the family's refusal. */
const REFUSED_CLOSE_MS = 300;
/** How long a scroll with no event is taken as ended where `scrollend` is missing. */
const SCROLL_IDLE_MS = 150;
/** How far below the top of the layer a sheet starts squaring its corners, in pixels. */
const SQUARE_REACH_PX = 64;
/**
 * How many frames a fling keeps the spacer folded for, once the content it ran
 * through fits the screen: the layer has nothing left to scroll, and the fling
 * ends on that edge when the compositor next moves it (`fitAgain`).
 */
const FLING_END_FRAMES = 3;
/** Two positions this close are the same stop. */
const SAME_PX = 2;
/** Where a key is the control's own, and scrolls nothing. */
const CONTROLS = 'button, input, select, textarea, [contenteditable], [role="slider"]';

export interface SheetOptions {
  /** The consumer's snap points, fractions of the layer. */
  readonly snapPoints: () => readonly number[];
  /** Whether the sheet rests at the height of its content (`size="content"`) or at its size step. */
  readonly content: () => boolean;
  /**
   * What a content sheet leaves above itself, a CSS length; and the size step,
   * a CSS length the panel resolves (`var(--_step)`).
   */
  readonly reserve: string;
  readonly step: string;
  /** Whether a scroll to the bottom closes the sheet. */
  readonly dismissible: () => boolean;
  /**
   * Whether content taller than the layer makes the top of the screen a stop
   * the sheet can be pulled up to; `true` when left out. Without it the sheet
   * rests a strip short of the top, and its `body` scrolls there.
   */
  readonly expand?: () => boolean;
  /**
   * The part that scrolls inside the panel, which is then as tall as its
   * highest stop; `null` or left out, the panel and its content are one scroll.
   */
  readonly body?: () => HTMLElement | null;
  /** The handle a mouse pulls the sheet by; a touch moves the sheet anywhere. */
  readonly grip?: () => HTMLElement | null;
  /**
   * A scroll came to rest on a stop, or the reader asked for the close: by a
   * release that closes, called as its travel starts, or by a scroll at rest
   * out of sight.
   */
  readonly onSettle: (at: number | 'close') => void;
  /**
   * The panel came to rest out of sight, by any way out: the end of a close,
   * reported in the frame it arrives, where the stylesheet's hold reports it a
   * frame later. Called for a close already asked for at a release too.
   */
  readonly onHidden?: () => void;
  /** Every scrolled frame, the visible fraction. Passive; leave it out when nothing reads it. */
  readonly onScroll?: (at: number) => void;
  /**
   * The fraction of the layer from which the page behind is dimmed whole
   * (`scrimFrom`). The dim is none up to the highest stop under it and grows
   * with the sheet's position to it, the way UIKit dims above its largest
   * undimmed detent; 0 or left out, the dim grows from closed to the lowest
   * stop.
   */
  readonly dimFrom?: () => number;
}

export interface Sheet {
  /**
   * Measures the stops, lays the markers and the panel out, and puts the sheet
   * at `extent` at once. It reads layout where it stands: outside an opening.
   */
  layout(extent: number): void;
  /**
   * Where the sheet rests with no extent asked for: the content's height or
   * the size step, or with snap points the stop nearest to it. As last laid out.
   */
  rest(): number;
  /** The stops, lowest first, as last laid out. */
  stops(): readonly number[];
  /**
   * The opening: lays out, then scrolls the sheet up from out of sight to
   * `extent`, or to its rest when it is `undefined`. Reads after layout and
   * writes in a frame of its own, so nothing is laid out early.
   */
  enter(extent: number | undefined): void;
  /** Whether an opening is still under way: the stops may not be laid out yet. */
  busy(): boolean;
  /** Moves the sheet to `extent` in the slide tokens' time and curve, or at once. */
  scrollTo(extent: number, smooth: boolean): void;
  /**
   * Lays the stops out again after an option the family reads changed under
   * an open sheet — `dismissible`, the snap points — keeping the sheet where
   * it stands, or on the stop it rests on.
   */
  update(): void;
  /**
   * The family's open state, told on every change: an opening travels up from
   * out of sight to `extent`, or to the rest; a close other than by the hand
   * travels down. A close the hand asked for that the family refused — still
   * open once a render has had time to land — goes back to the rest.
   */
  sync(open: boolean, extent?: number): void;
  /** The visible fraction now; `1` while the content scrolls under a sheet at the top. */
  at(): number;
  /**
   * A drag that is not a touch — a mouse on the grabber — which no scroll
   * takes. The snap is off while it moves. The end goes where `settleExtent`
   * sends it, with the release's velocity in fractions per second, or the
   * velocity of the last moves when none is given; a close is asked for as
   * its travel starts.
   */
  drag(): { move(distance: number): void; end(velocity?: number): void };
  destroy(): void;
}

export interface ContentSheetOptions {
  /** The part that scrolls inside the panel; left out, the panel and its content are one scroll. */
  readonly body?: (() => HTMLElement | null) | undefined;
  /** Whether the family is open now. */
  readonly isOpen: () => boolean;
  /** A hand asked for the close: a release past the threshold, or a pull by the grip. */
  readonly onClose: () => void;
  /** The panel arrived out of sight while the family is closed: its exit is over. */
  readonly onHidden: () => void;
}

/** Makes a panel a bottom sheet the reader pulls between snap points, or down to close it. */
export function attachSheet(layer: HTMLElement, panel: HTMLElement, options: SheetOptions): Sheet {
  return new SheetController(layer, panel, options);
}

/**
 * The bottom sheet of a family whose phone presentation is one: `Popover`,
 * `Menu`, `Select` and the pickers, in either binding. The sheet rests at the
 * height of its content, capped a strip short of the screen, with no other
 * stop, so its last row is always in sight and a longer content scrolls; a
 * mouse pulls it by the panel's `[data-part="grip"]`. The family keeps what is
 * its own — the open state, focus, dismissal and the role — and tells the
 * sheet its open state with `sync`.
 */
export function attachContentSheet(
  layer: HTMLElement,
  panel: HTMLElement,
  options: ContentSheetOptions,
): Sheet {
  return attachSheet(layer, panel, {
    body: () => options.body?.() ?? null,
    content: () => true,
    dismissible: () => true,
    expand: () => false,
    grip: () => panel.querySelector<HTMLElement>(':scope > [data-part="grip"]'),
    onHidden: () => {
      if (!options.isOpen()) options.onHidden();
    },
    onSettle: (at) => {
      if (at === 'close' && options.isOpen()) options.onClose();
    },
    reserve: SHEET_RESERVE,
    snapPoints: () => [],
    step: '0px',
  });
}

type BlockMargin = 'margin-top' | 'margin-bottom';

/** What `measure` reads, and nothing written. */
interface Measured {
  /** The height of the footer that sticks to the foot of the screen over the content, or 0. */
  readonly foot: number;
  /** The height of the header that sticks to the top of the screen over the content, or 0. */
  readonly head: number;
  readonly height: number;
  readonly rest: number;
  readonly scrolls: boolean;
  readonly stops: number[];
}

/** One sheet on one layer and panel, from `attachSheet` until `destroy`. */
class SheetController implements Sheet {
  private readonly view: (Window & typeof globalThis) | null;
  private readonly markers: HTMLElement;
  /**
   * Two lengths the stylesheet resolves — the reserve above a content sheet
   * and the size step — held by probes that stay in the layer, so the layout
   * that places the panel measures them too and reading them lays nothing out.
   */
  private readonly reserve: HTMLElement;
  private readonly step: HTMLElement;
  private readonly stopsBox: HTMLElement;
  private readonly native: boolean;
  /** A document with no layout engine reads and writes at once, as `afterLayout` does there. */
  private readonly deferred: boolean;
  private readonly observer: ResizeObserver | null;
  private readonly rows: MutationObserver | null;
  private readonly stopPull: () => void;
  private readonly stopViewport: () => void;

  private laidStops: number[] = [];
  private span = 0;
  /** Whether the stops have been laid out since this sheet last opened. */
  private laidOut = false;
  /**
   * How far the panel's top is from the top of what scrolls: the layer's
   * height, or nothing while the spacer is folded away (see `anchor`).
   */
  private shift = 0;
  /** The rest, as a fraction: the content's height capped short of the layer, or the size step. */
  private restAt = 1;
  /** The signature of what was last written, so a layout that changed nothing writes nothing. */
  private written = '';
  private reading = false;

  /** Off while a mouse drags, so a written `scrollTop` is not snapped under it. */
  private dragging = false;
  /** Fingers on the sheet: a scroll they move is a hand's, one without them a fling's. */
  private fingers = 0;
  /** The travel in flight: the panel's offset from where the scroll already is, easing to nothing. */
  private travel: Animation | null = null;
  /** The scrim's dim layer along a travel, which the scroll that already landed would drive. */
  private dimming: Animation | null = null;
  /** The backdrop's fade along a released hand's close (`fade`). */
  private fading: Animation | null = null;
  /** Between an opening's first frame, out of sight, and its arrival: that bottom is no close. */
  private entering = false;
  /**
   * Whether the stops moved under the sheet since it last settled: its
   * content was resized, and the sheet scrolled to keep its place or to snap
   * to the new stops. Such a scroll settles nothing unless the reader moved
   * the sheet too (`asked`): a hand, a wheel, a key, a drag or a travel.
   */
  private resized = false;
  private asked = false;
  /** A close already asked for at the release, which the travel's end does not ask for again. */
  private told = false;
  /** Where the hand held the sheet, for the velocity its release reads. */
  private samples: ExtentSample[] = [];
  /** The snap taken off under a finger heading for the close (`aim`). */
  private unsnapped = false;
  /** A released hand's close in flight (`leave`), which a close the family asks for joins. */
  private leaving = false;
  /** The last `--slotted-sheet-square` written, so a scroll that changes nothing writes nothing. */
  private squared = '';
  /**
   * The floor of a sheet the reader cannot dismiss, in pixels: the spacer
   * above the panel is this much shorter (`--slotted-sheet-base`), so the
   * scroll's own edge is the lowest stop and no hand takes the sheet below it.
   */
  private base = 0;
  /** Whether the spacer is folded away while content is read (`anchor`). */
  private anchored = false;
  /**
   * Where an opening travels from, kept as it is asked for. A family that
   * moves focus into the panel as it opens has the browser scroll the layer to
   * that field before the stops are laid out: travelling from that scroll, the
   * opening had nowhere left to go and the sheet appeared at once.
   */
  private entryFrom = 0;
  /** Whether this layer opened before: one that never did has never been scrolled. */
  private opened = false;
  /** The stops as positions, last laid out: the markers stand at these less the floor. */
  private marked: number[] = [];
  private idle: ReturnType<typeof setTimeout> | undefined;
  /** Between the first scroll event and the settle: a written position would cut it short. */
  private moving = false;
  /** The opening in flight, and how to call it off. */
  private pending: (() => void) | null = null;
  /** The look at what took the focus, on the next frame (`focused`); cancels it. */
  private looking: (() => void) | null = null;
  /** The unfolding a fling holds back (`fitAgain`), and how to call it off. */
  private unfolding: (() => void) | null = null;
  /** The relayout a resize asked for, on the next frame; cancels it. */
  private resizing: (() => void) | null = null;
  /** The open state the family last told, under `sync`. */
  private shown = false;
  private refusal: ReturnType<typeof setTimeout> | undefined;
  /** A released hand's close on its way to the family (`land`), and how to call it off. */
  private telling: (() => void) | null = null;

  constructor(
    private readonly layer: HTMLElement,
    private readonly panel: HTMLElement,
    private readonly options: SheetOptions,
  ) {
    const document = layer.ownerDocument;
    this.view = document.defaultView;
    this.markers = document.createElement('div');
    this.markers.setAttribute('data-part', 'stops');
    this.markers.setAttribute('data-part-stops', '');
    this.reserve = this.probe(options.reserve);
    this.step = this.probe(options.step);
    this.stopsBox = document.createElement('div');
    this.stopsBox.style.display = 'contents';
    this.markers.append(this.stopsBox);
    layer.append(this.markers);

    this.native = this.view !== null && 'onscrollend' in this.view;
    this.deferred = this.view !== null && typeof this.view.ResizeObserver === 'function';
    this.listen();

    this.observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(this.observed);
    this.observer?.observe(layer);
    this.observer?.observe(panel);
    this.watchRows();
    this.rows =
      typeof MutationObserver === 'undefined' ? null : new MutationObserver(this.watchRows);
    this.rows?.observe(panel, { childList: true });

    this.stopPull =
      options.grip === undefined ? () => undefined : pullByGrip(layer, options.grip, this);
    this.stopViewport = followViewportTop(layer, this.view);
  }

  layout(extent: number) {
    this.pending?.();
    this.pending = null;
    this.halt();
    this.anchor(false);
    this.read(false);
    this.lay();
    this.laidOut = true;
    this.layer.style.removeProperty('scroll-snap-type');
    this.layer.setAttribute('data-sheet-ready', '');
    this.layer.scrollTop = extent * this.span - this.shift;
    this.rebase();
    this.markTop();
  }

  rest(): number {
    return this.laidStops.reduce(
      (best, stop) => (Math.abs(stop - this.restAt) < Math.abs(best - this.restAt) ? stop : best),
      this.laidStops[0] ?? this.restAt,
    );
  }

  stops(): readonly number[] {
    return this.laidStops;
  }

  busy(): boolean {
    return this.entering || !this.laidOut;
  }

  enter(extent: number | undefined) {
    this.pending?.();
    this.laidOut = false;
    this.layer.removeAttribute('data-sheet-ready');
    /* Off before the exit is cut short, and until the travel starts: the scroll lands between stops, and the snap would jump it to one. */
    this.layer.style.scrollSnapType = 'none';
    const cut = this.travel !== null;
    /* The close cut short before the opening is marked: stopping a travel ends an opening. */
    this.halt();
    this.entering = true;
    this.anchor(false);
    this.read(false);
    /* Where the opening travels from: out of sight, or where a close was drawing it. A layer
       that never opened stands at its top, and reading its scroll in the commit that mounted
       the panel laid the page out once more. */
    this.entryFrom = this.opened || cut ? this.position() : this.shift;
    this.opened = true;

    const document = this.layer.ownerDocument;
    let measured: Measured | null = null;
    let cancelFrame: () => void = () => undefined;
    let cancelStart: () => void = () => undefined;
    const cancelRead = afterLayout(
      document,
      () => {
        measured = this.measure();
      },
      () => {
        cancelFrame = this.nextFrame(() => {
          if (measured === null) return;
          this.apply(measured);
          this.laidOut = true;
          /* The snap comes on with the stops it snaps to; before, it snapped the panel's end. */
          this.layer.setAttribute('data-sheet-ready', '');
          cancelStart = afterLayout(document, () => this.rise(extent));
        });
      },
    );
    this.pending = () => {
      cancelRead();
      cancelFrame();
      cancelStart();
    };
  }

  scrollTo(extent: number, smooth: boolean) {
    /* The family's close, told after a released hand's: `leave` is already taking the panel there. */
    if (this.leaving && extent === 0) return;

    this.anchor(false);
    this.glide(extent * this.span, smooth);
  }

  update() {
    if (!this.laidOut || this.entering) return;

    this.relayout(this.moving);
  }

  sync(open: boolean, extent?: number) {
    if (open === this.shown) return;

    this.shown = open;
    if (open) this.enter(extent);
    else if (this.at() > 0) this.scrollTo(0, true);
  }

  at(): number {
    return this.span > 0 ? Math.min(this.position(), this.span) / this.span : 0;
  }

  drag(): { move(distance: number): void; end(velocity?: number): void } {
    this.halt();
    this.anchor(false);
    this.dragging = true;
    this.asked = true;
    const from = this.layer.scrollTop;
    this.layer.style.scrollSnapType = 'none';
    let samples: ExtentSample[] = [];
    const now = () => this.view?.performance.now() ?? Date.now();

    return {
      move: (distance) => {
        this.layer.scrollTop = from + distance;
        samples = addExtentSample(samples, { at: now(), fraction: this.at() });
      },
      end: (velocity) => {
        this.dragging = false;
        /* Decided with the snap still off: given back first, the next read re-snapped the scroll,
           and a close left from there with no travel. A travel gives it back on arrival. */
        this.land(velocity ?? extentVelocity(samples, now()), false);
        if (this.travel === null) this.layer.style.removeProperty('scroll-snap-type');
      },
    };
  }

  destroy() {
    this.pending?.();
    this.resizing?.();
    this.looking?.();
    this.cancelUnfolding();
    this.travel?.cancel();
    this.arrived();
    this.observer?.disconnect();
    this.rows?.disconnect();
    clearTimeout(this.idle);
    clearTimeout(this.refusal);
    this.cancelTelling();
    this.unlisten();
    this.markers.remove();
    this.panel.style.removeProperty('--slotted-sheet-height');
    this.panel.style.removeProperty('--slotted-sheet-head');
    this.panel.style.removeProperty('--slotted-sheet-foot');
    this.layer.style.removeProperty('--slotted-sheet-floor');
    this.layer.style.removeProperty('--slotted-sheet-dim-start');
    this.layer.style.removeProperty('--slotted-sheet-dim-end');
    this.layer.style.removeProperty('--slotted-sheet-square');
    this.layer.style.removeProperty('--slotted-sheet-base');
    this.layer.removeAttribute('data-top-stop');
    this.layer.removeAttribute('data-sheet-scrolls');
    this.layer.removeAttribute('data-sheet-content');
    this.stick(false);
    this.layer.removeAttribute('data-sheet-anchored');
    this.layer.removeAttribute('data-sheet-ready');
    this.stopPull();
    this.stopViewport();
  }

  /** The hand on the layer, and what moves its scroll. */
  private listen() {
    this.layer.addEventListener('touchstart', this.touched, { passive: true });
    this.layer.addEventListener('touchend', this.touched, { passive: true });
    this.layer.addEventListener('touchcancel', this.touched, { passive: true });
    this.layer.addEventListener('scroll', this.scrolled, { passive: true });
    this.layer.addEventListener('wheel', this.steered, { passive: true });
    this.layer.addEventListener('keydown', this.steered);
    this.layer.addEventListener('focusin', this.focused);
    if (this.native) this.layer.addEventListener('scrollend', this.settle);
    this.view?.addEventListener('resize', this.followViewport);
  }

  private unlisten() {
    this.layer.removeEventListener('scroll', this.scrolled);
    this.layer.removeEventListener('wheel', this.steered);
    this.layer.removeEventListener('keydown', this.steered);
    this.layer.removeEventListener('focusin', this.focused);
    this.layer.removeEventListener('touchstart', this.touched);
    this.layer.removeEventListener('touchend', this.touched);
    this.layer.removeEventListener('touchcancel', this.touched);
    this.layer.removeEventListener('scrollend', this.settle);
    this.view?.removeEventListener('resize', this.followViewport);
  }

  private probe(length: string): HTMLElement {
    const element = this.layer.ownerDocument.createElement('div');
    element.style.cssText = `position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:0;block-size:${length};visibility:hidden;pointer-events:none`;
    this.markers.append(element);

    return element;
  }

  /** Where the sheet is, in the coordinates of an unfolded layer. */
  private position(): number {
    return this.layer.scrollTop + this.shift;
  }

  /**
   * The panel's content height. In one scroll the rows take their content and
   * a last row takes what is left, so the parts' heights add up to the
   * content's; with a `body` that scrolls inside a panel of fixed height, its
   * scroll height is what it holds.
   */
  private natural(): number {
    const body = this.options.body?.() ?? null;
    if (body !== null) return contentLength(this.panel, body);

    /**
     * Heights and not positions: a sticky part is drawn away from where it
     * stands. In a grid or a flex panel margins do not collapse, and add to
     * the panel's height or take from it: a separator's stand it apart, and a
     * header that takes the grip's row into its own box stands that much
     * higher.
     */
    const style = this.view?.getComputedStyle(this.panel);
    const laid = /grid|flex/.test(style?.display ?? '');
    let total = 0;
    let parts = 0;
    for (const child of this.parts(this.panel)) {
      if (child.offsetHeight === 0) continue;
      total += child.offsetHeight + (laid ? this.margins(child) : 0);
      parts += 1;
    }

    /* The grip counts in place of the top padding; the foot's padding, a home indicator's
       inset in a panel that ends in rows of its own, is the panel's height too. */
    const gap = Number.parseFloat(style?.rowGap ?? '') || 0;
    const foot = Number.parseFloat(style?.paddingBottom ?? '') || 0;

    return this.panel.clientTop + total + Math.max(0, parts - 1) * gap + foot;
  }

  /**
   * The parts laid out in the panel. A host drawn as `display: contents` — a
   * binding's element around a part it renders — has no box of its own: its
   * children stand in the panel in its place.
   */
  private *parts(parent: Element): Generator<HTMLElement> {
    for (const child of parent.children) {
      if (!(child instanceof HTMLElement)) continue;
      if (this.view?.getComputedStyle(child).display === 'contents') yield* this.parts(child);
      else yield child;
    }
  }

  /** The block margins of a part of the panel; an `auto` one is free space, and counts as none. */
  private margins(part: HTMLElement): number {
    const style = this.view?.getComputedStyle(part);
    if (style === undefined) return 0;

    const margin = (side: BlockMargin) => {
      const drawn = Number.parseFloat(style.getPropertyValue(side)) || 0;

      return drawn > 0 && isAutoMargin(part, side) ? 0 : drawn;
    };

    return margin('margin-top') + margin('margin-bottom');
  }

  /** Everything the stops need, read and nothing written. */
  private measure(): Measured {
    const height = this.layer.clientHeight;
    const own = this.natural();
    const scrolls = own > height + SAME_PX;
    /* Over a virtual keyboard the room is short: a content sheet takes all of it, the strip left. */
    const reserve = this.keyboard() > 0 ? 0 : this.reserve.offsetHeight;
    const rest =
      height <= 0
        ? 1
        : this.options.content()
          ? Math.min(own, height - reserve) / height
          : Math.min(this.step.offsetHeight, height) / height;
    const snaps = orderSnapPoints(this.options.snapPoints());
    /* Past the top of a panel taller than the layer the content scrolls: it is no stop, the top is. */
    const candidates =
      snaps.length === 0 ? [rest] : this.options.content() && !scrolls ? [...snaps, rest] : snaps;
    const laid = [...new Set(candidates)].filter((stop) => stop > 0).sort((a, b) => a - b);
    if (scrolls && (this.options.expand?.() ?? true) && (laid.at(-1) ?? 0) < 1) laid.push(1);

    /* A body that scrolls between the header and the footer has nothing stuck over it. */
    const between = (this.options.body?.() ?? null) !== null;

    return {
      foot: between ? 0 : this.foot(),
      head: between ? 0 : this.head(),
      height,
      rest,
      scrolls,
      stops: laid,
    };
  }

  /**
   * The header a family sticks to the top of the panel's scroll, as tall as it
   * is drawn, rounded down: a part stuck under it tucks under its edge. The
   * rounded `offsetHeight` of a header 98.9 pixels tall left a device pixel's
   * row between them, and the rows scrolling under showed through it.
   */
  private head(): number {
    const header = this.panel.querySelector<HTMLElement>(
      ':scope > [data-part="header"], :scope > [data-part="step"], :scope > form > [data-part="header"]',
    );

    return header === null ? 0 : Math.floor(header.getBoundingClientRect().height);
  }

  /** The footer a family sticks to the foot of the panel's scroll, as tall as it is drawn, rounded up. */
  private foot(): number {
    const footer = this.panel.querySelector<HTMLElement>(
      ':scope > [data-part="footer"], :scope > form > [data-part="footer"]',
    );

    return footer === null ? 0 : Math.ceil(footer.getBoundingClientRect().height);
  }

  /** What the virtual keyboard covers, as the family writes it on the layer (`--slotted-keyboard-inset`). */
  private keyboard(): number {
    if (this.view === null) return 0;

    const inset = this.view
      .getComputedStyle(this.layer)
      .getPropertyValue('--slotted-keyboard-inset');

    return Number.parseFloat(inset) || 0;
  }

  private apply(measured: Measured) {
    this.span = measured.height;
    if (this.anchored) this.shift = this.span;
    this.restAt = measured.rest;
    this.laidStops = measured.stops;
    this.rebase();
    const positions = this.closeAndStops().map((stop) => Math.round(stop * this.span));
    const top = Math.round((this.laidStops.at(-1) ?? 1) * this.span);
    const floor = Math.round((this.laidStops[0] ?? 1) * this.span);
    const signature = `${String(measured.scrolls)} ${String(top)} ${String(floor)} ${String(measured.head)} ${String(measured.foot)} ${positions.join(',')} ${this.dimRange().join(',')}`;
    if (signature === this.written) return;

    this.written = signature;
    this.layer.toggleAttribute('data-sheet-scrolls', measured.scrolls);
    this.panel.style.setProperty('--slotted-sheet-height', `${String(top)}px`);
    /* What sticks inside the content — a group's label, a band of chips — sticks under it. */
    this.panel.style.setProperty('--slotted-sheet-head', `${String(measured.head)}px`);
    /* What takes the focus is scrolled clear of both. */
    this.panel.style.setProperty('--slotted-sheet-foot', `${String(measured.foot)}px`);
    this.layer.style.setProperty('--slotted-sheet-floor', `${String(floor)}px`);
    const [dimStart, dimEnd] = this.dimRange();
    this.layer.style.setProperty('--slotted-sheet-dim-start', `${String(dimStart)}px`);
    this.layer.style.setProperty('--slotted-sheet-dim-end', `${String(dimEnd)}px`);
    this.marked = positions;
    this.placeMarkers();
  }

  /** The stops in the scroll's coordinates: a sheet with a floor scrolls that much less. */
  private placeMarkers() {
    this.stopsBox.replaceChildren(...this.marked.map((offset) => this.marker(offset - this.base)));
  }

  private marker(offset: number): HTMLElement {
    const marker = this.layer.ownerDocument.createElement('div');
    marker.setAttribute('data-part', 'stop');
    marker.setAttribute('data-part-stop', '');
    marker.style.insetBlockStart = `${String(offset)}px`;

    return marker;
  }

  /** The stops, with the close in front of them while a scroll to the bottom closes. */
  private closeAndStops(): number[] {
    return [...(this.options.dismissible() ? [0] : []), ...this.laidStops];
  }

  private lay() {
    this.apply(this.measure());
  }

  /** The fraction a resting scroll is at: the stop it sits on, exactly. */
  private resting(): number | 'close' {
    const top = this.position();
    if (this.options.dismissible() && top <= SAME_PX) return 'close';

    const stop = this.laidStops.find((value) => Math.abs(value * this.span - top) <= SAME_PX);

    return stop ?? this.at();
  }

  private markTop() {
    const top = this.laidStops.at(-1);
    this.layer.toggleAttribute(
      'data-top-stop',
      top !== undefined && Math.abs(top * this.span - this.position()) <= SAME_PX,
    );
  }

  /**
   * Content past the top is read with the snap off (`data-sheet-content`):
   * with it on, any layout — a render, a row arriving — re-snaps the panel to
   * its start and throws the reader back to the top of the list. The snap is
   * back the moment the sheet is below the top again. The sticky resizer and
   * header have content under them from then on (`data-stuck`), and paint a
   * surface of their own only then.
   */
  private read(on: boolean) {
    if (on === this.reading) return;

    this.reading = on;
    this.layer.toggleAttribute('data-sheet-content', on);
    this.stick(on);
  }

  /* shortcut: a header or resizer mounted while content is read stays unmarked until the next
     crossing; observe the panel's children when a consumer mounts one there. */
  private stick(on: boolean) {
    for (const part of this.panel.querySelectorAll(
      ':scope > [data-part="resizer"], :scope > [data-part="header"]',
    ))
      part.toggleAttribute('data-stuck', on);
  }

  /**
   * While content is read and no finger is down, the spacer above the panel is
   * folded away (`data-sheet-anchored`) and `scrollTop` moves by as much in the
   * same frame, so nothing on screen moves. The top of the content is then the
   * top of what scrolls: a fling out of the content ends there, on the
   * platform's own edge, as a nested list's does. Neither a written
   * `scrollTop` nor a hidden overflow ends a fling in Chrome; an edge does. A
   * finger on the sheet unfolds it first, so a pull from the top of the
   * content goes on moving the sheet down.
   */
  private anchor(on: boolean) {
    if (on === this.anchored) return;

    this.cancelUnfolding();
    const top = this.position();
    this.anchored = on;
    this.shift = on ? this.span : this.base;
    this.layer.toggleAttribute('data-sheet-anchored', on);
    this.layer.scrollTop = top - this.shift;
  }

  /**
   * The floor of a sheet the reader cannot dismiss, laid under it once it has
   * arrived: the lowest stop, or none. The sheet stays where it is drawn, and
   * one on its way out below a new floor keeps the scroll it has.
   */
  private rebase() {
    if (this.entering || !this.laidOut) return;

    const floor = this.options.dismissible() ? 0 : Math.round((this.laidStops[0] ?? 0) * this.span);
    if (floor === this.base) return;

    const top = this.position();
    if (floor > 0 && top < floor - SAME_PX) return;

    this.floorAt(floor, top);
  }

  /** The floor taken away, so a close the family asks for can take the sheet out of sight. */
  private unbase() {
    if (this.base === 0) return;

    this.floorAt(0, this.position());
  }

  private floorAt(floor: number, top: number) {
    this.base = floor;
    this.placeMarkers();
    if (floor > 0) this.layer.style.setProperty('--slotted-sheet-base', `${String(floor)}px`);
    else this.layer.style.removeProperty('--slotted-sheet-base');
    if (this.anchored) return;

    this.shift = floor;
    this.layer.scrollTop = top - floor;
  }

  /**
   * Ends a travel where it is drawn: the scroll takes the offset the panel
   * still had, so a finger that lands on a moving sheet holds it there.
   */
  private halt(hold = false) {
    if (this.travel === null) return;

    const offset =
      this.view === null
        ? 0
        : new this.view.DOMMatrixReadOnly(this.view.getComputedStyle(this.panel).transform).m42;
    this.travel.onfinish = null;
    this.travel.cancel();
    this.arrived();
    /* An opening cut short is over: the bottom a close then reaches is that close's arrival. */
    if (this.entering) this.entered();
    /* A finger holds the sheet where it is drawn: given back, the snap jumped it to a stop. */
    if (hold) this.unsnapped = true;
    /* Off for the write, whoever stops the travel: `arrived` gave the snap back, and a scroll
       written between two stops was snapped to one before the next travel read it. A close asked
       for during the opening left from the open stop: the panel jumped up, then went down. The
       travel that follows gives it back on arrival, and a jump as it lands (`glide`). */
    if (hold || offset !== 0) this.layer.style.scrollSnapType = 'none';
    this.layer.scrollTop -= offset;
  }

  /** What a travel wrote for its run, taken back: the snap, and the offset held for its first frame. */
  private arrived() {
    this.travel = null;
    this.leaving = false;
    this.fading?.cancel();
    this.fading = null;
    this.layer.removeAttribute('data-sheet-leaving');
    this.dimming?.cancel();
    this.dimming = null;
    this.panel.style.removeProperty('transform');
    this.layer.removeAttribute('data-sheet-travel');
    this.layer.style.removeProperty('--slotted-sheet-dim');
    this.layer.style.removeProperty('--slotted-sheet-travel');
    this.layer.removeAttribute('data-sheet-moving');
    this.snapBack();
  }

  /**
   * The snap given back, unless something still holds it off: a mouse drag, a finger (`aim`,
   * `halt`), or an opening before its own travel, whose stops are not laid out.
   */
  private snapBack() {
    if (this.dragging || this.unsnapped || !this.laidOut) return;

    this.layer.style.removeProperty('scroll-snap-type');
  }

  private readonly settle = () => {
    this.moving = false;
    /* Nothing is laid out to settle on yet: the stops come with the opening's frame. */
    if (this.dragging || this.travel !== null || !this.laidOut) return;
    if (this.entering) {
      if (this.position() <= SAME_PX) return;
      this.entered();
    }

    /* The fling is over: what it held back is done now, before the stop is read. */
    if (this.unfolding !== null) this.unfold();
    this.markTop();
    const inContent = this.position() > this.span + SAME_PX;
    this.read(inContent);
    if (inContent && this.fingers === 0) this.anchor(true);
    const reader = (this.asked || !this.resized) && !this.told;
    this.asked = false;
    this.resized = false;
    this.told = false;
    const rested = this.resting();
    if (reader) this.options.onSettle(rested);
    if (reader && rested === 'close') this.refusedLater();
    if (rested === 'close') this.options.onHidden?.();
  };

  private readonly touched = (event: TouchEvent) => {
    /* A press on the scrim dismisses; it does not take hold of the sheet. */
    if (event.type === 'touchstart' && !this.panel.contains(event.target as Node | null)) return;

    const before = this.fingers;
    this.fingers = event.touches.length;
    if (this.fingers > 0 && before === 0) this.samples = [];
    if (this.fingers > 0) this.told = false;
    if (this.fingers > 0) this.halt(true);
    if (this.fingers > 0) this.anchor(false);
    else if (this.reading) this.anchor(true);
    /* A cancelled touch is the browser's: it decides nothing. */
    if (this.fingers === 0 && before > 0 && event.type === 'touchend') {
      this.released(event.timeStamp);
    }

    if (this.fingers === 0) this.resnap();
  };

  /**
   * The last finger lifted: an open stop is the snap's, which the finger's
   * scroll already runs — unless `aim` took the snap off, and the travel
   * goes there instead.
   */
  private released(time: number) {
    const moved = this.samples.length > 1;
    const velocity = extentVelocity(this.samples, time);
    this.samples = [];
    if (this.dragging || this.entering || !this.laidOut || this.reading) return;
    /* A sheet held still after a travel was stopped has no snap to land it: the travel does. */
    if (!moved && !this.unsnapped) return;

    this.land(velocity, !this.unsnapped);
  }

  /** The snap `aim` took off, given back; a travel gives it back on arrival. */
  private resnap() {
    if (!this.unsnapped) return;

    this.unsnapped = false;
    if (this.travel === null) this.layer.style.removeProperty('scroll-snap-type');
  }

  /**
   * Where a released hand sends the sheet, by `settleExtent`. A close is a
   * close travel from where the scroll stands, asked for as it starts, as a
   * press on the scrim asks for it before its travel. `snap` leaves an open
   * stop to the platform's snap.
   */
  private land(velocity: number, snap: boolean) {
    const landing = settleExtent({
      dismissible: this.options.dismissible(),
      fraction: this.at(),
      span: this.span,
      stops: this.laidStops,
      velocity,
    });
    if (landing !== 'close' && snap) return;

    if (landing === 'close') this.leave();
    else this.glide(landing * this.span, true);
    /* No travel to wait for: the jump has landed. */
    if (this.travel === null) {
      this.settle();
      return;
    }

    if (landing !== 'close') return;

    this.told = true;
    /* Told two frames on, once the travel is drawn: a family that closes renders in the task it
       is told in, and that render, ahead of the travel's first frame, held the panel and the
       scrim still under the lifted finger for as long as it took, then cut to the travel's end. */
    this.cancelTelling();
    this.telling = this.nextFrame(() => {
      this.telling = this.nextFrame(() => {
        this.telling = null;
        this.options.onSettle('close');
        this.refusedLater();
      });
    });
  }

  private cancelTelling() {
    this.telling?.();
    this.telling = null;
  }

  /**
   * The close of a released hand. While a fast hand moves, the main thread's
   * `scrollTop` lags the compositor's: a travel drawn from it put the panel
   * back where the scroll was frames earlier, above the finger, and slid it
   * down from there. Nothing is read or written here: the panel slides down
   * by the height it showed, on top of a scroll that only goes on down (the
   * snap is off), and the scroll goes to the bottom once the panel is out of
   * sight.
   */
  private leave() {
    this.halt();
    const shown = this.position();
    const reduced =
      typeof this.view?.matchMedia === 'function' &&
      this.view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing =
      !reduced && typeof this.panel.animate === 'function' && shown > 1 ? this.slide('exit') : null;
    if (timing === null) {
      this.glide(0, true);
      return;
    }

    this.asked = true;
    this.layer.style.scrollSnapType = 'none';
    this.layer.setAttribute('data-sheet-moving', '');
    try {
      this.travel = this.panel.animate(
        [{ transform: 'none' }, { transform: `translateY(${String(shown)}px)` }],
        { ...timing, fill: 'forwards' },
      );
    } catch {
      /* An easing the engine cannot parse: the jump. */
      this.arrived();
      this.glide(0, true);
      return;
    }

    this.leaving = true;
    const travel = this.travel;
    travel.onfinish = () => {
      /* In one task with the hold let go: no frame draws the panel back at the scroll it left. */
      scrollLayer(this.layer, 0);
      travel.effect?.updateTiming({ fill: 'none' });
      this.arrived();
      this.settle();
    };
    this.fade(timing);
  }

  /**
   * The scrim along a released hand's close. It goes on following the scroll
   * the compositor runs, and the whole backdrop fades over the travel on top
   * of it: a value written from `scrollTop`, which lags a fast hand, dimmed
   * the scrim back for the first frames of the close (`data-sheet-leaving`
   * keeps the closed layer's clear scrim off until the arrival).
   */
  private fade(timing: KeyframeAnimationOptions) {
    const backdrop = this.layer.querySelector<HTMLElement>(':scope > [data-part="backdrop"]');
    if (backdrop === null) return;

    this.layer.setAttribute('data-sheet-leaving', '');
    try {
      this.fading = backdrop.animate([{ opacity: 1 }, { opacity: 0 }], {
        ...timing,
        easing: 'linear',
        fill: 'forwards',
      });
    } catch {
      /* No Web Animations: the scrim follows the scroll alone, and clears at the arrival. */
    }
  }

  private readonly scrolled = (event: Event) => {
    /* A focus moved into the opening panel scrolls the layer to it before the stops are laid
       out; put back before the frame is drawn, the panel stays out of sight until it travels. */
    if (this.entering && !this.laidOut) {
      if (Math.abs(this.position() - this.entryFrom) > 1) {
        this.layer.scrollTop = this.entryFrom - this.shift;
      }
      return;
    }

    this.moving = true;
    if (this.fingers > 0) this.asked = true;
    if (this.fingers > 0) {
      this.samples = addExtentSample(this.samples, { at: event.timeStamp, fraction: this.at() });
      this.aim(event.timeStamp);
    }

    const top = this.position();
    this.square(top);
    /* Past the top the content is read with no snap, from the frame the scroll gets there. Not
       before the stops are laid out: the span is not known, and a focus scrolling the opening
       layer read as content past the top, which a later touch folded the sheet out of sight for. */
    if (this.laidOut && !this.entering) {
      if (!this.reading && top > this.span + SAME_PX) this.read(true);
      else if (this.reading && top < this.span - SAME_PX) this.read(false);
    }
    this.options.onScroll?.(this.at());
    if (this.native) return;

    clearTimeout(this.idle);
    this.idle = setTimeout(this.settle, SCROLL_IDLE_MS);
  };

  /**
   * The platform snaps at the lift, on the compositor, before the release is
   * read, and neither a written scroll nor an `overflow` ends that snap. A
   * release that closed while the snap headed for an open stop had the snap
   * add its remaining distance to the close: the panel rose on its way out,
   * and left again. Under a finger heading for the close the snap is off, so
   * the lift starts nothing the close has to undo.
   */
  private aim(time: number) {
    if (this.entering || !this.laidOut || this.reading) return;

    const closing =
      settleExtent({
        dismissible: this.options.dismissible(),
        fraction: this.at(),
        span: this.span,
        stops: this.laidStops,
        velocity: extentVelocity(this.samples, time),
      }) === 'close';
    if (closing === this.unsnapped) return;

    this.unsnapped = closing;
    if (closing) this.layer.style.scrollSnapType = 'none';
    else this.layer.style.removeProperty('scroll-snap-type');
  }

  /**
   * How far the sheet has come into the last `SQUARE_REACH_PX` below the top
   * of the layer, 0 to 1, written for a family that squares its corners there
   * (`--slotted-sheet-square`). A value and not an animation on the panel:
   * the panel's animations are its travels.
   */
  private square(top: number) {
    const share = this.span > 0 ? (top - (this.span - SQUARE_REACH_PX)) / SQUARE_REACH_PX : 0;
    const value = Math.min(Math.max(share, 0), 1).toFixed(3);
    if (value === this.squared) return;

    this.squared = value;
    this.layer.style.setProperty('--slotted-sheet-square', value);
  }

  /* A wheel, or a key that scrolls the layer rather than a control in it. */
  private readonly steered = (event: Event) => {
    const target = event.target as Element | null;
    if (event.type === 'keydown' && target?.closest?.(CONTROLS) != null) return;

    this.asked = true;
  };

  /**
   * The browser scrolls what takes the focus into view, and the snap takes the
   * sheet back when that place is between two stops: the control ended behind
   * the footer. The sheet then goes to the first stop that shows it, or on
   * into the content past the top.
   */
  private readonly focused = (event: FocusEvent) => {
    const target = event.target as HTMLElement | null;
    this.looking?.();
    this.looking = this.nextFrame(() => {
      this.looking = null;
      const busy = this.busy() || this.dragging || this.fingers > 0 || this.travel !== null;
      if (busy || target === null || !target.matches(':focus-visible')) return;

      const distance = sheetDistance(target, this.layer);
      if (distance <= 0) return;

      const wanted = this.position() + distance;
      const stop = this.laidStops.find((value) => value * this.span >= wanted - SAME_PX);
      this.layer.scrollTop =
        (stop === undefined ? Math.max(wanted, this.span) : stop * this.span) - this.shift;
    });
  };

  /**
   * A resize of the panel's content relays the stops on the next frame, once
   * for every part that resized in this one. Laid out inside the observer's
   * delivery, the panel's new height resized what it observes again, and
   * every content that grew — a field's error under it — reported
   * "ResizeObserver loop completed with undelivered notifications".
   *
   * A resize of the layer itself relays them in this delivery (`followLayer`).
   */
  private readonly observed = (entries: readonly ResizeObserverEntry[]) => {
    if (entries.some((entry) => entry.target === this.layer)) {
      this.followLayer();
      return;
    }

    if (this.resizing !== null) return;

    /* Read here: content that shrank under the scroll moves it too, and says so before the frame. */
    const flung = this.moving;
    let ran = false;
    const cancel = this.nextFrame(() => {
      ran = true;
      this.resizing = null;
      this.relayout(flung);
    });
    if (!ran) this.resizing = cancel;
  };

  /**
   * The layer resized — a virtual keyboard that resizes the viewport — and the
   * stops are relaid at once. The panel's place on screen is the layer's
   * height less the scroll: deferred to the next frame, the panel stood at the
   * old scroll in the new height for a frame or two, off by the keyboard's
   * height. The window's `resize` runs before the frame's callbacks, so none
   * of them reads the panel out of place; the observer's delivery catches a
   * layer resized by anything else before paint. The layer is the shallowest
   * box observed, so what the relayout resizes under it is delivered later in
   * the same frame and reports no loop.
   */
  private readonly followLayer = () => {
    this.resizing?.();
    this.resizing = null;
    this.relayout(this.moving);
  };

  /* A closed layer drawn with no box has nothing to follow. */
  private readonly followViewport = () => {
    if (this.layer.clientHeight > 0) this.followLayer();
  };

  /**
   * The layer or the panel changed size. The first report, and any before the
   * opening has laid out, is the opening's. Content scrolled past the top
   * keeps its place; a sheet on a stop keeps its stop, and a sheet at the
   * height of its content follows the content. A scroll in flight — an
   * opening, a close, a fling — keeps going.
   */
  private relayout(flung: boolean) {
    if (!this.laidOut) return;

    const raw = this.position();
    const scrolled = raw > this.span + SAME_PX;
    const extent = this.at();
    const atRest = this.options.content() && Math.abs(raw - this.rest() * this.span) <= SAME_PX;
    const before = this.written;
    this.lay();
    if (this.written !== before) this.resized = true;
    if (this.anchored && !this.layer.hasAttribute('data-sheet-scrolls')) {
      this.fitAgain(flung);
      return;
    }

    this.cancelUnfolding();
    if (this.entering || this.moving || this.written === before) return;

    const wanted = (scrolled ? raw : (atRest ? this.rest() : extent) * this.span) - this.shift;
    if (Math.abs(this.layer.scrollTop - wanted) > 1) this.layer.scrollTop = wanted;
  }

  /**
   * Content read past the top that shrank until it fits the screen. The folded
   * spacer leaves nothing to scroll, and the panel stood at the top of the
   * screen with the page under it.
   *
   * With a fling in flight the spacer stays folded until the fling has ended:
   * unfolded under it, the scroll had somewhere to go, and the fling ran on to
   * the close. The panel is drawn at its place meanwhile.
   */
  private fitAgain(flung: boolean) {
    if (!flung || !this.deferred) {
      this.unfold();
      return;
    }

    const room = Math.max(0, this.layer.clientHeight - this.panel.offsetHeight);
    this.panel.style.transform = `translateY(${String(room)}px)`;
    this.unfolding ??= this.afterFrames(FLING_END_FRAMES, () => this.unfold());
  }

  /** Content that fits is off the top: the sheet stands on its highest stop, spacer and all. */
  private unfold() {
    this.read(false);
    this.anchor(false);
    this.layer.scrollTop = (this.laidStops.at(-1) ?? 1) * this.span - this.shift;
    this.markTop();
  }

  /** Calls off an unfolding held back, and gives the panel back to where it is laid out. */
  private cancelUnfolding() {
    if (this.unfolding === null) return;

    this.unfolding();
    this.unfolding = null;
    this.panel.style.removeProperty('transform');
  }

  /**
   * The panel is held at least as tall as its highest stop, so content that
   * shrinks leaves the panel's own size as it was: its rows are watched too,
   * and a row mounted later is watched from then on.
   */
  private readonly watchRows = () => {
    for (const child of this.panel.children) this.observer?.observe(child);
  };

  private nextFrame(work: () => void): () => void {
    if (!this.deferred || this.view === null) {
      work();
      return () => undefined;
    }

    const { view } = this;
    const id = view.requestAnimationFrame(work);

    return () => view.cancelAnimationFrame(id);
  }

  /** Work `count` frames from now, and the function that calls it off. */
  private afterFrames(count: number, work: () => void): () => void {
    let cancel: () => void = () => undefined;
    const wait = (left: number) => {
      cancel = this.nextFrame(() => {
        if (left > 1) wait(left - 1);
        else work();
      });
    };
    wait(count);

    return () => cancel();
  }

  /** The opening's travel up, once the stops are laid out. */
  private rise(extent: number | undefined) {
    const target = extent ?? this.rest();
    this.anchor(false);
    this.glide(target * this.span, true, this.entryFrom);
    if (this.travel === null) this.layer.style.removeProperty('scroll-snap-type');
    /* An opening that arrived at once — reduced motion, no Web Animations — is over. */
    if (Math.abs(this.position() - target * this.span) <= SAME_PX) this.entered();
  }

  /** The opening is over: a floor the sheet keeps is laid under it now, where nothing shows it. */
  private entered() {
    this.entering = false;
    this.rebase();
  }

  /**
   * The time and curve of a travel: the opening (`enter`) and every way out
   * (`exit`) in the sheet's tokens as `sheet.css` resolves them on the layer,
   * or the foundation's where the stylesheet is not loaded. A travel between
   * two open stops (`move`) keeps the slide's time on a curve soft at both
   * ends (`--_sheet-move-easing`): the enter curve starts at its fastest and
   * the exit curve ends at it, so a stop asked for by a control lurched off
   * or slammed in.
   */
  private slide(kind: 'enter' | 'exit' | 'move'): KeyframeAnimationOptions | null {
    if (this.view === null) return null;

    const exit = kind === 'exit';
    const style = this.view.getComputedStyle(this.layer);
    const read = (name: string) => style.getPropertyValue(name).trim();
    const duration = milliseconds(
      read(exit ? '--_sheet-exit-duration' : '--_sheet-slide-duration') ||
        read(exit ? '--slotted-duration-medium' : '--slotted-duration-long'),
    );
    if (duration === null) return null;

    const easing =
      kind === 'move'
        ? read('--_sheet-move-easing') || read('--slotted-easing-standard')
        : read(exit ? '--_sheet-exit-easing' : '--_sheet-slide-easing') ||
          read(exit ? '--slotted-easing-exit' : '--slotted-easing-standard');

    return { duration, easing: easing || 'ease' };
  }

  /**
   * The scroll is put on `top` at once — a stop, so the snap keeps it — and
   * the panel is drawn where it was and animated there. A travel with no
   * motion — reduced motion, no Web Animations, no distance — is the jump.
   */
  private glide(top: number, smooth: boolean, origin?: number) {
    this.asked = true;
    this.halt();
    if (top <= SAME_PX) this.unbase();
    /* `top` is a position; the scroll is that less the floor or the folded spacer. */
    const target = top - this.shift;
    /* Where the panel is drawn from: where the scroll is, or the position the caller kept. */
    const from = origin === undefined ? this.layer.scrollTop : origin - this.shift;
    const reduced =
      typeof this.view?.matchMedia === 'function' &&
      this.view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing =
      smooth && !reduced && typeof this.panel.animate === 'function' && Math.abs(target - from) > 1
        ? this.slide(top <= SAME_PX ? 'exit' : this.entering ? 'enter' : 'move')
        : null;
    scrollLayer(this.layer, target);
    if (timing === null) {
      this.snapBack();
      return;
    }

    this.travelFrom(from, timing);
  }

  /** The panel drawn where it was, and animated to where the scroll already is. */
  private travelFrom(from: number, timing: KeyframeAnimationOptions) {
    const offset = `translateY(${String(this.layer.scrollTop - from)}px)`;
    /* The panel's snap area is its transformed box: snapped, the scroll would follow the offset. */
    this.layer.style.scrollSnapType = 'none';
    /* An animation made after this frame's style applies from the next one; the scroll lands in this one. */
    this.panel.style.transform = offset;
    /* Set again in the task a halted travel took it away in: the hold runs on, uncancelled. */
    this.layer.setAttribute('data-sheet-moving', '');
    try {
      this.travel = this.panel.animate([{ transform: offset }, { transform: 'none' }], timing);
    } catch {
      /* An easing the engine cannot parse: the jump. */
      this.arrived();
      return;
    }

    this.travel.onfinish = () => {
      this.arrived();
      this.settle();
    };
    this.dim(from + this.shift, this.position(), timing);
    /* A transform takes no part in sticky positioning: closed, the scroll would stick the footer to the panel's top. */
    if (this.position() <= SAME_PX) {
      this.layer.style.setProperty(
        '--slotted-sheet-travel',
        `${String(from - this.layer.scrollTop)}px`,
      );
    }
  }

  /**
   * The dim layer from where the panel is drawn to where it goes, on the
   * travel's curve. Its value is held on the layer for the first frame, as the
   * panel's offset is; it is whole from the lowest stop up, so a travel across
   * that stop reaches it at the point of the curve where the panel does.
   *
   * A close is the exception: the exit curve keeps most of its distance for
   * its last frames, and a sheet resting above the lowest stop reaches that
   * stop late, so the scrim held whole and went out in two frames. Closing,
   * it clears over the whole travel at an even pace.
   */
  private dim(from: number, to: number, timing: KeyframeAnimationOptions) {
    const backdrop = this.layer.querySelector<HTMLElement>(':scope > [data-part="backdrop"]');
    if (backdrop === null) return;

    const [start, end] = this.dimRange();
    const share = (top: number) =>
      end > start ? Math.min(Math.max((top - start) / (end - start), 0), 1) : 1;
    const closing = to <= SAME_PX;
    /* The dim is linear in the position between its two ends and flat outside them: a travel
       across an end turns there. */
    const turns = closing
      ? []
      : [start, end]
          .filter((edge) => (from - edge) * (to - edge) < 0)
          .map((edge) => ({ offset: (edge - from) / (to - from), opacity: share(edge) }))
          .sort((a, b) => a.offset - b.offset);
    const keyframes: Keyframe[] = [{ opacity: share(from) }, ...turns, { opacity: share(to) }];

    this.layer.style.setProperty('--slotted-sheet-dim', String(share(from)));
    this.layer.setAttribute('data-sheet-travel', '');
    try {
      this.dimming = backdrop.animate(keyframes, {
        ...timing,
        ...(closing ? { easing: 'linear' } : {}),
        pseudoElement: '::before',
      });
    } catch {
      /* No pseudo-element animations: the layer is held at the start until the panel arrives. */
    }
  }

  /**
   * The positions, in pixels from closed, where the dim starts and where it is
   * whole: closed to the lowest stop, or, from `dimFrom`, the highest stop
   * under it to it.
   */
  private dimRange(): [number, number] {
    const from = this.options.dimFrom?.() ?? 0;
    if (from <= 0) return [0, Math.round((this.laidStops[0] ?? 1) * this.span)];

    const under = this.laidStops.filter((stop) => stop < from - 1e-6);

    return [Math.round((under.at(-1) ?? 0) * this.span), Math.round(from * this.span)];
  }

  /* A frame later the state of an accepted close is not there yet, and reading it then brought a closing sheet back up. */
  private refusedLater() {
    clearTimeout(this.refusal);
    this.refusal = setTimeout(() => {
      if (this.shown && this.at() === 0) this.scrollTo(this.rest(), true);
    }, REFUSED_CLOSE_MS);
  }
}

/**
 * A mouse or a pen pulling the sheet by its grip, which no scroll takes. Its
 * release reads the velocity of the last moves, as a finger's does.
 */
function pullByGrip(layer: HTMLElement, grip: () => HTMLElement | null, sheet: Sheet): () => void {
  let pull: {
    readonly handle: ReturnType<Sheet['drag']>;
    readonly id: number;
    readonly y: number;
    samples: ExtentSample[];
  } | null = null;

  const down = (event: PointerEvent) => {
    const handle = grip();
    if (pull !== null || event.pointerType === 'touch' || event.button !== 0) return;
    if (handle === null || !(event.target instanceof Node) || !handle.contains(event.target))
      return;

    event.preventDefault();
    handle.setPointerCapture?.(event.pointerId);
    pull = {
      handle: sheet.drag(),
      id: event.pointerId,
      samples: [{ at: event.timeStamp, fraction: sheet.at() }],
      y: event.clientY,
    };
  };

  const move = (event: PointerEvent) => {
    if (pull === null || event.pointerId !== pull.id) return;

    pull.handle.move(pull.y - event.clientY);
    pull.samples = addExtentSample(pull.samples, { at: event.timeStamp, fraction: sheet.at() });
  };

  /* A cancelled pull is released where it stands, with no velocity. */
  const up = (event: PointerEvent) => {
    if (pull === null || event.pointerId !== pull.id) return;

    const { handle, samples } = pull;
    pull = null;
    handle.end(event.type === 'pointerup' ? extentVelocity(samples, event.timeStamp) : 0);
  };

  layer.addEventListener('pointerdown', down);
  layer.addEventListener('pointermove', move);
  layer.addEventListener('pointerup', up);
  layer.addEventListener('pointercancel', up);

  return () => {
    layer.removeEventListener('pointerdown', down);
    layer.removeEventListener('pointermove', move);
    layer.removeEventListener('pointerup', up);
    layer.removeEventListener('pointercancel', up);
  };
}

/**
 * The top of the visual viewport, on the layer (`--slotted-sheet-viewport-top`).
 * Over a virtual keyboard the browser moves the visible area down the page to
 * show a focused field; the family's keyboard inset follows its bottom, and
 * with this the layer is the visible area exactly, wherever the browser put
 * it. Without it the layer's top, and the header, went off the screen and
 * came back as the reader moved between fields.
 */
function followViewportTop(layer: HTMLElement, view: (Window & typeof globalThis) | null) {
  const viewport = view?.visualViewport;
  if (viewport === null || viewport === undefined) return () => undefined;

  let written = -1;
  const write = () => {
    const top = Math.max(0, Math.round(viewport.offsetTop));
    if (top === written) return;

    written = top;
    if (top === 0) layer.style.removeProperty('--slotted-sheet-viewport-top');
    else layer.style.setProperty('--slotted-sheet-viewport-top', `${String(top)}px`);
  };
  write();
  viewport.addEventListener('resize', write);
  viewport.addEventListener('scroll', write);

  return () => {
    viewport.removeEventListener('resize', write);
    viewport.removeEventListener('scroll', write);
    layer.style.removeProperty('--slotted-sheet-viewport-top');
  };
}

/**
 * Whether a margin is `auto`, which `getComputedStyle` reads as the pixels it
 * fills. Firefox before 161 has no `computedStyleMap`. There a child with no
 * box is asked, whose style reads the value it inherits as it was computed: it
 * lays nothing out, and is gone before anything is drawn.
 */
function isAutoMargin(part: HTMLElement, side: BlockMargin): boolean {
  if (typeof part.computedStyleMap === 'function') {
    return part.computedStyleMap().get(side)?.toString() === 'auto';
  }

  const document = part.ownerDocument;
  const probe = document.createElement('span');
  probe.style.cssText = `display:none!important;${side}:inherit!important`;
  part.append(probe);
  const inherited = document.defaultView?.getComputedStyle(probe).getPropertyValue(side);
  probe.remove();

  return inherited === 'auto';
}

/** `scrollTo` where the element has it; a document with no layout engine only has `scrollTop`. */
function scrollLayer(layer: HTMLElement, top: number) {
  if (typeof layer.scrollTo === 'function') layer.scrollTo({ behavior: 'instant', top });
  else layer.scrollTop = top;
}

/** A CSS time in milliseconds, or `null` when it is not one. */
function milliseconds(time: string): number | null {
  const match = /^(-?[\d.]+)(ms|s)$/.exec(time.trim());
  if (match === null) return null;
  const value = Number(match[1]) * (match[2] === 's' ? 1000 : 1);
  return Number.isFinite(value) && value >= 0 ? value : null;
}
