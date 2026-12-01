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
   * takes. The snap is off while it moves. The end goes to the nearest stop,
   * or, given the release's velocity in fractions per second, where
   * `settleExtent` sends it; a close is asked for as its travel starts.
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

/** What `measure` reads, and nothing written. */
interface Measured {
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
  private idle: ReturnType<typeof setTimeout> | undefined;
  /** Between the first scroll event and the settle: a written position would cut it short. */
  private moving = false;
  /** The opening in flight, and how to call it off. */
  private pending: (() => void) | null = null;
  /** The open state the family last told, under `sync`. */
  private shown = false;
  private refusal: ReturnType<typeof setTimeout> | undefined;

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
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(this.relayout);
    this.observer?.observe(layer);
    this.observer?.observe(panel);
    this.watchRows();
    this.rows =
      typeof MutationObserver === 'undefined' ? null : new MutationObserver(this.watchRows);
    this.rows?.observe(panel, { childList: true });

    this.stopPull =
      options.grip === undefined ? () => undefined : pullByGrip(layer, options.grip, this);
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
    this.layer.scrollTop = extent * this.span;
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
    this.entering = true;
    this.laidOut = false;
    this.layer.removeAttribute('data-sheet-ready');
    /* Off before the exit is cut short, and until the travel starts: the scroll lands between stops, and the snap would jump it to one. */
    this.layer.style.scrollSnapType = 'none';
    this.halt();
    this.anchor(false);
    this.read(false);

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
    this.anchor(false);
    this.glide(extent * this.span, smooth);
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

    return {
      move: (distance) => {
        this.layer.scrollTop = from + distance;
      },
      end: (velocity) => {
        this.layer.style.removeProperty('scroll-snap-type');
        this.dragging = false;
        if (velocity === undefined) this.toNearest();
        else this.land(velocity, false);
      },
    };
  }

  destroy() {
    this.pending?.();
    this.travel?.cancel();
    this.arrived();
    this.observer?.disconnect();
    this.rows?.disconnect();
    clearTimeout(this.idle);
    clearTimeout(this.refusal);
    this.unlisten();
    this.markers.remove();
    this.panel.style.removeProperty('--slotted-sheet-height');
    this.layer.style.removeProperty('--slotted-sheet-floor');
    this.layer.removeAttribute('data-top-stop');
    this.layer.removeAttribute('data-sheet-scrolls');
    this.layer.removeAttribute('data-sheet-content');
    this.stick(false);
    this.layer.removeAttribute('data-sheet-anchored');
    this.layer.removeAttribute('data-sheet-ready');
    this.stopPull();
  }

  /** The hand on the layer, and what moves its scroll. */
  private listen() {
    this.layer.addEventListener('touchstart', this.touched, { passive: true });
    this.layer.addEventListener('touchend', this.touched, { passive: true });
    this.layer.addEventListener('touchcancel', this.touched, { passive: true });
    this.layer.addEventListener('scroll', this.scrolled, { passive: true });
    this.layer.addEventListener('wheel', this.steered, { passive: true });
    this.layer.addEventListener('keydown', this.steered);
    if (this.native) this.layer.addEventListener('scrollend', this.settle);
  }

  private unlisten() {
    this.layer.removeEventListener('scroll', this.scrolled);
    this.layer.removeEventListener('wheel', this.steered);
    this.layer.removeEventListener('keydown', this.steered);
    this.layer.removeEventListener('touchstart', this.touched);
    this.layer.removeEventListener('touchend', this.touched);
    this.layer.removeEventListener('touchcancel', this.touched);
    this.layer.removeEventListener('scrollend', this.settle);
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

    /* Heights and not positions: a sticky part is drawn away from where it stands. */
    let total = 0;
    let parts = 0;
    for (const child of this.panel.children) {
      if (!(child instanceof HTMLElement) || child.offsetHeight === 0) continue;
      total += child.offsetHeight;
      parts += 1;
    }

    const gap = Number.parseFloat(this.view?.getComputedStyle(this.panel).rowGap ?? '') || 0;

    return this.panel.clientTop + total + Math.max(0, parts - 1) * gap;
  }

  /** Everything the stops need, read and nothing written. */
  private measure(): Measured {
    const height = this.layer.clientHeight;
    const own = this.natural();
    const scrolls = own > height + SAME_PX;
    const rest =
      height <= 0
        ? 1
        : this.options.content()
          ? Math.min(own, height - this.reserve.offsetHeight) / height
          : Math.min(this.step.offsetHeight, height) / height;
    const snaps = orderSnapPoints(this.options.snapPoints());
    /* Past the top of a panel taller than the layer the content scrolls: it is no stop, the top is. */
    const candidates =
      snaps.length === 0 ? [rest] : this.options.content() && !scrolls ? [...snaps, rest] : snaps;
    const laid = [...new Set(candidates)].filter((stop) => stop > 0).sort((a, b) => a - b);
    if (scrolls && (this.options.expand?.() ?? true) && (laid.at(-1) ?? 0) < 1) laid.push(1);

    return { height, rest, scrolls, stops: laid };
  }

  private apply(measured: Measured) {
    this.span = measured.height;
    if (this.shift > 0) this.shift = this.span;
    this.restAt = measured.rest;
    this.laidStops = measured.stops;
    const positions = this.closeAndStops().map((stop) => Math.round(stop * this.span));
    const top = Math.round((this.laidStops.at(-1) ?? 1) * this.span);
    const floor = Math.round((this.laidStops[0] ?? 1) * this.span);
    const signature = `${String(measured.scrolls)} ${String(top)} ${String(floor)} ${positions.join(',')}`;
    if (signature === this.written) return;

    this.written = signature;
    this.layer.toggleAttribute('data-sheet-scrolls', measured.scrolls);
    this.panel.style.setProperty('--slotted-sheet-height', `${String(top)}px`);
    this.layer.style.setProperty('--slotted-sheet-floor', `${String(floor)}px`);
    this.stopsBox.replaceChildren(...positions.map((offset) => this.marker(offset)));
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
    if (on === this.shift > 0) return;

    const top = this.position();
    this.shift = on ? this.span : 0;
    this.layer.toggleAttribute('data-sheet-anchored', on);
    this.layer.scrollTop = top - this.shift;
  }

  /**
   * Ends a travel where it is drawn: the scroll takes the offset the panel
   * still had, so a finger that lands on a moving sheet holds it there.
   */
  private halt() {
    if (this.travel === null) return;

    const offset =
      this.view === null
        ? 0
        : new this.view.DOMMatrixReadOnly(this.view.getComputedStyle(this.panel).transform).m42;
    this.travel.onfinish = null;
    this.travel.cancel();
    this.arrived();
    this.layer.scrollTop -= offset;
  }

  /** What a travel wrote for its run, taken back: the snap, and the offset held for its first frame. */
  private arrived() {
    this.travel = null;
    this.dimming?.cancel();
    this.dimming = null;
    this.panel.style.removeProperty('transform');
    this.layer.removeAttribute('data-sheet-travel');
    this.layer.style.removeProperty('--slotted-sheet-dim');
    this.layer.style.removeProperty('--slotted-sheet-travel');
    this.layer.removeAttribute('data-sheet-moving');
    /* An opening keeps it off until its own travel: the stops it would snap to are not laid out. */
    if (!this.dragging && this.laidOut) this.layer.style.removeProperty('scroll-snap-type');
  }

  private readonly settle = () => {
    this.moving = false;
    /* Nothing is laid out to settle on yet: the stops come with the opening's frame. */
    if (this.dragging || this.travel !== null || !this.laidOut) return;
    if (this.entering) {
      if (this.position() <= SAME_PX) return;
      this.entering = false;
    }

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
    const before = this.fingers;
    this.fingers = event.touches.length;
    if (this.fingers > 0 && before === 0) this.samples = [];
    if (this.fingers > 0) this.told = false;
    if (this.fingers > 0) this.halt();
    if (this.fingers > 0) this.anchor(false);
    else if (this.reading) this.anchor(true);
    /* A cancelled touch is the browser's: it decides nothing. */
    if (this.fingers === 0 && before > 0 && event.type === 'touchend') {
      this.released(event.timeStamp);
    }
  };

  /** The last finger lifted: an open stop is the snap's, which the finger's scroll already runs. */
  private released(time: number) {
    const moved = this.samples.length > 1;
    const velocity = extentVelocity(this.samples, time);
    this.samples = [];
    if (!moved || this.dragging || this.entering || !this.laidOut || this.reading) return;

    this.land(velocity, true);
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

    this.glide(landing === 'close' ? 0 : landing * this.span, true);
    /* No travel to wait for: the jump has landed. */
    if (this.travel === null) {
      this.settle();
      return;
    }

    if (landing !== 'close') return;

    this.told = true;
    this.options.onSettle('close');
    this.refusedLater();
  }

  /** A mouse drag let go with no velocity: the nearest stop. */
  private toNearest() {
    const top = this.layer.scrollTop;
    const positions = this.closeAndStops().map((stop) => stop * this.span);
    const nearest = positions.reduce(
      (best, value) => (Math.abs(value - top) < Math.abs(best - top) ? value : best),
      positions[0] ?? top,
    );
    this.glide(nearest, true);
    /* No travel to wait for: the jump has landed, or there was nowhere to go. */
    if (this.travel === null) this.settle();
  }

  private readonly scrolled = (event: Event) => {
    this.moving = true;
    if (this.fingers > 0) this.asked = true;
    if (this.fingers > 0) {
      this.samples = addExtentSample(this.samples, { at: event.timeStamp, fraction: this.at() });
    }

    const top = this.position();
    /* Past the top the content is read with no snap, from the frame the scroll gets there. */
    if (!this.reading && top > this.span + SAME_PX) this.read(true);
    else if (this.reading && top < this.span - SAME_PX) this.read(false);
    this.options.onScroll?.(this.at());
    if (this.native) return;

    clearTimeout(this.idle);
    this.idle = setTimeout(this.settle, SCROLL_IDLE_MS);
  };

  /* A wheel, or a key that scrolls the layer rather than a control in it. */
  private readonly steered = (event: Event) => {
    const target = event.target as Element | null;
    if (event.type === 'keydown' && target?.closest?.(CONTROLS) != null) return;

    this.asked = true;
  };

  /**
   * The layer or the panel changed size. The first report, and any before the
   * opening has laid out, is the opening's. Content scrolled past the top
   * keeps its place; a sheet on a stop keeps its stop, and a sheet at the
   * height of its content follows the content. A scroll in flight — an
   * opening, a close, a fling — keeps going.
   */
  private readonly relayout = () => {
    if (!this.laidOut) return;

    const raw = this.position();
    const scrolled = raw > this.span + SAME_PX;
    const extent = this.at();
    const atRest = this.options.content() && Math.abs(raw - this.rest() * this.span) <= SAME_PX;
    const before = this.written;
    this.lay();
    if (this.written !== before) this.resized = true;
    if (this.entering || this.moving || this.written === before) return;

    const wanted = (scrolled ? raw : (atRest ? this.rest() : extent) * this.span) - this.shift;
    if (Math.abs(this.layer.scrollTop - wanted) > 1) this.layer.scrollTop = wanted;
  };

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

  /** The opening's travel up, once the stops are laid out. */
  private rise(extent: number | undefined) {
    const target = extent ?? this.rest();
    this.scrollTo(target, true);
    if (this.travel === null) this.layer.style.removeProperty('scroll-snap-type');
    /* An opening that arrived at once — reduced motion, no Web Animations — is over. */
    if (Math.abs(this.position() - target * this.span) <= SAME_PX) this.entering = false;
  }

  /**
   * The time and curve of a travel up (`enter`) or down (`exit`): the sheet's
   * tokens as `sheet.css` resolves them on the layer, or the foundation's where
   * the stylesheet is not loaded.
   */
  private slide(exit: boolean): KeyframeAnimationOptions | null {
    if (this.view === null) return null;

    const style = this.view.getComputedStyle(this.layer);
    const read = (name: string) => style.getPropertyValue(name).trim();
    const duration = milliseconds(
      read(exit ? '--_sheet-exit-duration' : '--_sheet-slide-duration') ||
        read(exit ? '--slotted-duration-medium' : '--slotted-duration-long'),
    );
    if (duration === null) return null;

    return {
      duration,
      easing:
        read(exit ? '--_sheet-exit-easing' : '--_sheet-slide-easing') ||
        read(exit ? '--slotted-easing-exit' : '--slotted-easing-standard') ||
        'ease',
    };
  }

  /**
   * The scroll is put on `top` at once — a stop, so the snap keeps it — and
   * the panel is drawn where it was and animated there. A travel with no
   * motion — reduced motion, no Web Animations, no distance — is the jump.
   */
  private glide(top: number, smooth: boolean) {
    this.asked = true;
    this.halt();
    const from = this.layer.scrollTop;
    const reduced =
      typeof this.view?.matchMedia === 'function' &&
      this.view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing =
      smooth && !reduced && typeof this.panel.animate === 'function' && Math.abs(top - from) > 1
        ? this.slide(top < from)
        : null;
    scrollLayer(this.layer, top);
    if (timing === null) return;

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
    this.dim(from, this.layer.scrollTop, timing);
    /* A transform takes no part in sticky positioning: closed, the scroll would stick the footer to the panel's top. */
    if (this.layer.scrollTop <= SAME_PX) {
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
   */
  private dim(from: number, to: number, timing: KeyframeAnimationOptions) {
    const backdrop = this.layer.querySelector<HTMLElement>(':scope > [data-part="backdrop"]');
    if (backdrop === null) return;

    const floor = Math.round((this.laidStops[0] ?? 1) * this.span);
    const share = (top: number) => (floor > 0 ? Math.min(top / floor, 1) : 1);
    const keyframes: Keyframe[] = [{ opacity: share(from) }, { opacity: share(to) }];
    if ((from - floor) * (to - floor) < 0) {
      keyframes.splice(1, 0, { offset: (floor - from) / (to - from), opacity: 1 });
    }

    this.layer.style.setProperty('--slotted-sheet-dim', String(share(from)));
    this.layer.setAttribute('data-sheet-travel', '');
    try {
      this.dimming = backdrop.animate(keyframes, { ...timing, pseudoElement: '::before' });
    } catch {
      /* No pseudo-element animations: the layer is held at the start until the panel arrives. */
    }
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
