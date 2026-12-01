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
  const document = layer.ownerDocument;
  const view = document.defaultView;
  const markers = document.createElement('div');
  markers.setAttribute('data-part', 'stops');
  markers.setAttribute('data-part-stops', '');
  /**
   * Two lengths the stylesheet resolves — the reserve above a content sheet
   * and the size step — held by probes that stay in the layer, so the layout
   * that places the panel measures them too and reading them lays nothing out.
   */
  const probe = (length: string) => {
    const element = document.createElement('div');
    element.style.cssText = `position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:0;block-size:${length};visibility:hidden;pointer-events:none`;
    markers.append(element);
    return element;
  };
  const reserve = probe(options.reserve);
  const step = probe(options.step);
  const stopsBox = document.createElement('div');
  stopsBox.style.display = 'contents';
  markers.append(stopsBox);
  layer.append(markers);

  let stops: number[] = [];
  let span = 0;
  /** Whether the stops have been laid out since this sheet last opened. */
  let laidOut = false;

  /**
   * How far the panel's top is from the top of what scrolls: the layer's
   * height, or nothing while the spacer is folded away (see `anchor`).
   */
  let shift = 0;
  /** Where the sheet is, in the coordinates of an unfolded layer. */
  const position = () => layer.scrollTop + shift;
  const at = () => (span > 0 ? Math.min(position(), span) / span : 0);

  /**
   * The panel's content height. In one scroll the rows take their content and
   * a last row takes what is left, so the parts' heights add up to the
   * content's; with a `body` that scrolls inside a panel of fixed height, its
   * scroll height is what it holds.
   */
  const natural = () => {
    const body = options.body?.() ?? null;
    if (body !== null) return contentLength(panel, body);
    /* Heights and not positions: a sticky part is drawn away from where it stands. */
    let total = 0;
    let parts = 0;
    for (const child of panel.children) {
      if (!(child instanceof HTMLElement) || child.offsetHeight === 0) continue;
      total += child.offsetHeight;
      parts += 1;
    }
    const gap = Number.parseFloat(view?.getComputedStyle(panel).rowGap ?? '') || 0;
    return panel.clientTop + total + Math.max(0, parts - 1) * gap;
  };

  /** The rest, as a fraction: the content's height capped short of the layer, or the size step. */
  let restAt = 1;

  /** Everything the stops need, read and nothing written. */
  const measure = () => {
    const height = layer.clientHeight;
    const own = natural();
    const scrolls = own > height + SAME_PX;
    const rest =
      height <= 0
        ? 1
        : options.content()
          ? Math.min(own, height - reserve.offsetHeight) / height
          : Math.min(step.offsetHeight, height) / height;
    const snaps = orderSnapPoints(options.snapPoints());
    /* Past the top of a panel taller than the layer the content scrolls: it is no stop, the top is. */
    const candidates =
      snaps.length === 0 ? [rest] : options.content() && !scrolls ? [...snaps, rest] : snaps;
    const laid = [...new Set(candidates)].filter((stop) => stop > 0).sort((a, b) => a - b);
    if (scrolls && (options.expand?.() ?? true) && (laid.at(-1) ?? 0) < 1) laid.push(1);
    return { height, rest, scrolls, stops: laid };
  };

  /** The signature of what was last written, so a layout that changed nothing writes nothing. */
  let written = '';
  const apply = (measured: ReturnType<typeof measure>) => {
    span = measured.height;
    if (shift > 0) shift = span;
    restAt = measured.rest;
    stops = measured.stops;
    const positions = [...(options.dismissible() ? [0] : []), ...stops].map((stop) =>
      Math.round(stop * span),
    );
    const top = Math.round((stops.at(-1) ?? 1) * span);
    const floor = Math.round((stops[0] ?? 1) * span);
    const signature = `${String(measured.scrolls)} ${String(top)} ${String(floor)} ${positions.join(',')}`;
    if (signature === written) return;
    written = signature;
    layer.toggleAttribute('data-sheet-scrolls', measured.scrolls);
    panel.style.setProperty('--slotted-sheet-height', `${String(top)}px`);
    layer.style.setProperty('--slotted-sheet-floor', `${String(floor)}px`);
    stopsBox.replaceChildren(
      ...positions.map((offset) => {
        const marker = document.createElement('div');
        marker.setAttribute('data-part', 'stop');
        marker.setAttribute('data-part-stop', '');
        marker.style.insetBlockStart = `${String(offset)}px`;
        return marker;
      }),
    );
  };

  const lay = () => {
    apply(measure());
  };

  /** The fraction a resting scroll is at: the stop it sits on, exactly. */
  const resting = (): number | 'close' => {
    const top = position();
    if (options.dismissible() && top <= SAME_PX) return 'close';
    const stop = stops.find((value) => Math.abs(value * span - top) <= SAME_PX);
    return stop ?? at();
  };

  const markTop = () => {
    const top = stops.at(-1);
    layer.toggleAttribute(
      'data-top-stop',
      top !== undefined && Math.abs(top * span - position()) <= SAME_PX,
    );
  };

  /**
   * Content past the top is read with the snap off (`data-sheet-content`):
   * with it on, any layout — a render, a row arriving — re-snaps the panel to
   * its start and throws the reader back to the top of the list. The snap is
   * back the moment the sheet is below the top again. The sticky resizer and
   * header have content under them from then on (`data-stuck`), and paint a
   * surface of their own only then.
   */
  let reading = false;
  const read = (on: boolean) => {
    if (on === reading) return;
    reading = on;
    layer.toggleAttribute('data-sheet-content', on);
    stick(on);
  };
  /* shortcut: a header or resizer mounted while content is read stays unmarked until the next
     crossing; observe the panel's children when a consumer mounts one there. */
  const stick = (on: boolean) => {
    for (const part of panel.querySelectorAll(
      ':scope > [data-part="resizer"], :scope > [data-part="header"]',
    ))
      part.toggleAttribute('data-stuck', on);
  };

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
  const anchor = (on: boolean) => {
    if (on === shift > 0) return;
    const top = position();
    shift = on ? span : 0;
    layer.toggleAttribute('data-sheet-anchored', on);
    layer.scrollTop = top - shift;
  };

  /** Off while a mouse drags, so a written `scrollTop` is not snapped under it. */
  let dragging = false;
  /** Fingers on the sheet: a scroll they move is a hand's, one without them a fling's. */
  let fingers = 0;
  /** The travel in flight: the panel's offset from where the scroll already is, easing to nothing. */
  let travel: Animation | null = null;
  /**
   * Ends a travel where it is drawn: the scroll takes the offset the panel
   * still had, so a finger that lands on a moving sheet holds it there.
   */
  const halt = () => {
    if (travel === null) return;
    const offset =
      view === null ? 0 : new view.DOMMatrixReadOnly(view.getComputedStyle(panel).transform).m42;
    travel.onfinish = null;
    travel.cancel();
    arrived();
    layer.scrollTop -= offset;
  };
  /** The scrim's dim layer along a travel, which the scroll that already landed would drive. */
  let dimming: Animation | null = null;
  /** What a travel wrote for its run, taken back: the snap, and the offset held for its first frame. */
  const arrived = () => {
    travel = null;
    dimming?.cancel();
    dimming = null;
    panel.style.removeProperty('transform');
    layer.removeAttribute('data-sheet-travel');
    layer.style.removeProperty('--slotted-sheet-dim');
    layer.style.removeProperty('--slotted-sheet-travel');
    layer.removeAttribute('data-sheet-moving');
    /* An opening keeps it off until its own travel: the stops it would snap to are not laid out. */
    if (!dragging && laidOut) layer.style.removeProperty('scroll-snap-type');
  };
  /** Between an opening's first frame, out of sight, and its arrival: that bottom is no close. */
  let entering = false;
  /**
   * Whether the stops moved under the sheet since it last settled: its
   * content was resized, and the sheet scrolled to keep its place or to snap
   * to the new stops. Such a scroll settles nothing unless the reader moved
   * the sheet too (`asked`): a hand, a wheel, a key, a drag or a travel.
   */
  let resized = false;
  let asked = false;
  /** A close already asked for at the release, which the travel's end does not ask for again. */
  let told = false;
  const settle = () => {
    moving = false;
    /* Nothing is laid out to settle on yet: the stops come with the opening's frame. */
    if (dragging || travel !== null || !laidOut) return;
    if (entering) {
      if (position() <= SAME_PX) return;
      entering = false;
    }
    markTop();
    const inContent = position() > span + SAME_PX;
    read(inContent);
    if (inContent && fingers === 0) anchor(true);
    const reader = (asked || !resized) && !told;
    asked = false;
    resized = false;
    told = false;
    const rested = resting();
    if (reader) options.onSettle(rested);
    if (reader && rested === 'close') refusedLater();
    if (rested === 'close') options.onHidden?.();
  };

  /** Where the hand held the sheet, for the velocity its release reads. */
  let samples: ExtentSample[] = [];
  const touched = (event: TouchEvent) => {
    const before = fingers;
    fingers = event.touches.length;
    if (fingers > 0 && before === 0) samples = [];
    if (fingers > 0) told = false;
    if (fingers > 0) halt();
    if (fingers > 0) anchor(false);
    else if (reading) anchor(true);
    /* A cancelled touch is the browser's: it decides nothing. */
    if (fingers === 0 && before > 0 && event.type === 'touchend') released(event.timeStamp);
  };

  /** The last finger lifted: an open stop is the snap's, which the finger's scroll already runs. */
  const released = (time: number) => {
    const moved = samples.length > 1;
    const velocity = extentVelocity(samples, time);
    samples = [];
    if (!moved || dragging || entering || !laidOut || reading) return;

    land(velocity, true);
  };

  /**
   * Where a released hand sends the sheet, by `settleExtent`. A close is a
   * close travel from where the scroll stands, asked for as it starts, as a
   * press on the scrim asks for it before its travel. `snap` leaves an open
   * stop to the platform's snap.
   */
  const land = (velocity: number, snap: boolean) => {
    const landing = settleExtent({
      dismissible: options.dismissible(),
      fraction: at(),
      span,
      stops,
      velocity,
    });
    if (landing !== 'close' && snap) return;

    glide(landing === 'close' ? 0 : landing * span, true);
    /* No travel to wait for: the jump has landed. */
    if (travel === null) {
      settle();
      return;
    }

    if (landing !== 'close') return;

    told = true;
    options.onSettle('close');
    refusedLater();
  };
  layer.addEventListener('touchstart', touched, { passive: true });
  layer.addEventListener('touchend', touched, { passive: true });
  layer.addEventListener('touchcancel', touched, { passive: true });

  const native = view !== null && 'onscrollend' in view;
  let idle: ReturnType<typeof setTimeout> | undefined;
  /** Between the first scroll event and the settle: a written position would cut it short. */
  let moving = false;
  const scrolled = (event: Event) => {
    moving = true;
    if (fingers > 0) asked = true;
    if (fingers > 0) samples = addExtentSample(samples, { at: event.timeStamp, fraction: at() });
    const top = position();
    /* Past the top the content is read with no snap, from the frame the scroll gets there. */
    if (!reading && top > span + SAME_PX) read(true);
    else if (reading && top < span - SAME_PX) read(false);
    options.onScroll?.(at());
    if (native) return;
    clearTimeout(idle);
    idle = setTimeout(settle, SCROLL_IDLE_MS);
  };
  layer.addEventListener('scroll', scrolled, { passive: true });
  /* A wheel, or a key that scrolls the layer rather than a control in it. */
  const steered = (event: Event) => {
    const target = event.target as Element | null;
    if (event.type === 'keydown' && target?.closest?.(CONTROLS) != null) return;
    asked = true;
  };
  layer.addEventListener('wheel', steered, { passive: true });
  layer.addEventListener('keydown', steered);
  if (native) layer.addEventListener('scrollend', settle);

  const observer =
    typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(() => {
          /* The first report, and any before the opening has laid out, is the opening's. */
          if (!laidOut) return;
          /* Content scrolled past the top keeps its place; a sheet on a stop keeps its stop,
             and a sheet at the height of its content follows the content. */
          const raw = position();
          const scrolled = raw > span + SAME_PX;
          const extent = at();
          const atRest = options.content() && Math.abs(raw - nearestRest() * span) <= SAME_PX;
          const before = written;
          lay();
          if (written !== before) resized = true;
          /* A scroll in flight — an opening, a close, a fling — keeps going. */
          if (entering || moving || written === before) return;
          const wanted = (scrolled ? raw : (atRest ? nearestRest() : extent) * span) - shift;
          if (Math.abs(layer.scrollTop - wanted) > 1) layer.scrollTop = wanted;
        });
  observer?.observe(layer);
  observer?.observe(panel);
  /**
   * The panel is held at least as tall as its highest stop, so content that
   * shrinks leaves the panel's own size as it was: its rows are watched too,
   * and a row mounted later is watched from then on.
   */
  const watchRows = () => {
    for (const child of panel.children) observer?.observe(child);
  };
  watchRows();
  const rows = typeof MutationObserver === 'undefined' ? null : new MutationObserver(watchRows);
  rows?.observe(panel, { childList: true });

  /** The opening in flight, and how to call it off. */
  let pending: (() => void) | null = null;
  /** A document with no layout engine reads and writes at once, as `afterLayout` does there. */
  const deferred = view !== null && typeof view.ResizeObserver === 'function';
  const nextFrame = (work: () => void) => {
    if (!deferred) {
      work();
      return () => undefined;
    }
    const id = view.requestAnimationFrame(work);
    return () => view.cancelAnimationFrame(id);
  };

  const nearestRest = () =>
    stops.reduce(
      (best, stop) => (Math.abs(stop - restAt) < Math.abs(best - restAt) ? stop : best),
      stops[0] ?? restAt,
    );

  /**
   * The time and curve of a travel up (`enter`) or down (`exit`): the sheet's
   * tokens as `sheet.css` resolves them on the layer, or the foundation's where
   * the stylesheet is not loaded.
   */
  const slide = (exit: boolean): KeyframeAnimationOptions | null => {
    if (view === null) return null;
    const style = view.getComputedStyle(layer);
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
  };

  /**
   * The scroll is put on `top` at once — a stop, so the snap keeps it — and
   * the panel is drawn where it was and animated there. A travel with no
   * motion — reduced motion, no Web Animations, no distance — is the jump.
   */
  const glide = (top: number, smooth: boolean) => {
    asked = true;
    halt();
    const from = layer.scrollTop;
    const reduced =
      typeof view?.matchMedia === 'function' &&
      view.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timing =
      smooth && !reduced && typeof panel.animate === 'function' && Math.abs(top - from) > 1
        ? slide(top < from)
        : null;
    scrollLayer(layer, top);
    if (timing === null) return;
    const offset = `translateY(${String(layer.scrollTop - from)}px)`;
    /* The panel's snap area is its transformed box: snapped, the scroll would follow the offset. */
    layer.style.scrollSnapType = 'none';
    /* An animation made after this frame's style applies from the next one; the scroll lands in this one. */
    panel.style.transform = offset;
    /* Set again in the task a halted travel took it away in: the hold runs on, uncancelled. */
    layer.setAttribute('data-sheet-moving', '');
    try {
      travel = panel.animate([{ transform: offset }, { transform: 'none' }], timing);
    } catch {
      /* An easing the engine cannot parse: the jump. */
      arrived();
      return;
    }
    travel.onfinish = () => {
      arrived();
      settle();
    };
    dim(from, layer.scrollTop, timing);
    /* A transform takes no part in sticky positioning: closed, the scroll would stick the footer to the panel's top. */
    if (layer.scrollTop <= SAME_PX) {
      layer.style.setProperty('--slotted-sheet-travel', `${String(from - layer.scrollTop)}px`);
    }
  };

  /**
   * The dim layer from where the panel is drawn to where it goes, on the
   * travel's curve. Its value is held on the layer for the first frame, as the
   * panel's offset is; it is whole from the lowest stop up, so a travel across
   * that stop reaches it at the point of the curve where the panel does.
   */
  const dim = (from: number, to: number, timing: KeyframeAnimationOptions) => {
    const backdrop = layer.querySelector<HTMLElement>(':scope > [data-part="backdrop"]');
    if (backdrop === null) return;
    const floor = Math.round((stops[0] ?? 1) * span);
    const share = (top: number) => (floor > 0 ? Math.min(top / floor, 1) : 1);
    const keyframes: Keyframe[] = [{ opacity: share(from) }, { opacity: share(to) }];
    if ((from - floor) * (to - floor) < 0) {
      keyframes.splice(1, 0, { offset: (floor - from) / (to - from), opacity: 1 });
    }
    layer.style.setProperty('--slotted-sheet-dim', String(share(from)));
    layer.setAttribute('data-sheet-travel', '');
    try {
      dimming = backdrop.animate(keyframes, { ...timing, pseudoElement: '::before' });
    } catch {
      /* No pseudo-element animations: the layer is held at the start until the panel arrives. */
    }
  };

  /** The open state the family last told, under `sync`. */
  let shown = false;
  let refusal: ReturnType<typeof setTimeout> | undefined;
  /* A frame later the state of an accepted close is not there yet, and reading it then brought a closing sheet back up. */
  const refusedLater = () => {
    clearTimeout(refusal);
    refusal = setTimeout(() => {
      if (shown && at() === 0) scrollToExtent(nearestRest(), true);
    }, REFUSED_CLOSE_MS);
  };

  const scrollToExtent = (extent: number, smooth: boolean) => {
    anchor(false);
    glide(extent * span, smooth);
  };

  const sheet: Sheet = {
    layout(extent) {
      pending?.();
      pending = null;
      halt();
      anchor(false);
      read(false);
      lay();
      laidOut = true;
      layer.style.removeProperty('scroll-snap-type');
      layer.setAttribute('data-sheet-ready', '');
      layer.scrollTop = extent * span;
      markTop();
    },

    rest: nearestRest,

    stops: () => stops,

    busy: () => entering || !laidOut,

    enter(extent) {
      pending?.();
      entering = true;
      laidOut = false;
      layer.removeAttribute('data-sheet-ready');
      /* Off before the exit is cut short, and until the travel starts: the scroll lands between stops, and the snap would jump it to one. */
      layer.style.scrollSnapType = 'none';
      halt();
      anchor(false);
      read(false);
      let measured: ReturnType<typeof measure> | null = null;
      let cancelFrame: () => void = () => undefined;
      let cancelStart: () => void = () => undefined;
      const cancelRead = afterLayout(
        document,
        () => {
          measured = measure();
        },
        () => {
          cancelFrame = nextFrame(() => {
            if (measured === null) return;
            apply(measured);
            laidOut = true;
            /* The snap comes on with the stops it snaps to; before, it snapped the panel's end. */
            layer.setAttribute('data-sheet-ready', '');
            cancelStart = afterLayout(document, () => {
              const target = extent ?? nearestRest();
              scrollToExtent(target, true);
              if (travel === null) layer.style.removeProperty('scroll-snap-type');
              /* An opening that arrived at once — reduced motion, no Web Animations — is over. */
              if (Math.abs(position() - target * span) <= SAME_PX) entering = false;
            });
          });
        },
      );
      pending = () => {
        cancelRead();
        cancelFrame();
        cancelStart();
      };
    },

    scrollTo: scrollToExtent,

    sync(open, extent) {
      if (open === shown) return;

      shown = open;
      if (open) sheet.enter(extent);
      else if (at() > 0) scrollToExtent(0, true);
    },

    at,

    drag() {
      halt();
      anchor(false);
      dragging = true;
      asked = true;
      const from = layer.scrollTop;
      layer.style.scrollSnapType = 'none';
      return {
        move(distance) {
          layer.scrollTop = from + distance;
        },
        end(velocity) {
          if (velocity !== undefined) {
            layer.style.removeProperty('scroll-snap-type');
            dragging = false;
            land(velocity, false);
            return;
          }

          const top = layer.scrollTop;
          const positions = [...(options.dismissible() ? [0] : []), ...stops].map(
            (stop) => stop * span,
          );
          const nearest = positions.reduce(
            (best, value) => (Math.abs(value - top) < Math.abs(best - top) ? value : best),
            positions[0] ?? top,
          );
          layer.style.removeProperty('scroll-snap-type');
          dragging = false;
          glide(nearest, true);
          /* No travel to wait for: the jump has landed, or there was nowhere to go. */
          if (travel === null) settle();
        },
      };
    },

    destroy() {
      pending?.();
      travel?.cancel();
      arrived();
      observer?.disconnect();
      rows?.disconnect();
      clearTimeout(idle);
      clearTimeout(refusal);
      layer.removeEventListener('scroll', scrolled);
      layer.removeEventListener('wheel', steered);
      layer.removeEventListener('keydown', steered);
      layer.removeEventListener('touchstart', touched);
      layer.removeEventListener('touchend', touched);
      layer.removeEventListener('touchcancel', touched);
      layer.removeEventListener('scrollend', settle);
      markers.remove();
      panel.style.removeProperty('--slotted-sheet-height');
      layer.style.removeProperty('--slotted-sheet-floor');
      layer.removeAttribute('data-top-stop');
      layer.removeAttribute('data-sheet-scrolls');
      layer.removeAttribute('data-sheet-content');
      stick(false);
      layer.removeAttribute('data-sheet-anchored');
      layer.removeAttribute('data-sheet-ready');
      stopPull();
    },
  };
  const stopPull =
    options.grip === undefined ? () => undefined : pullByGrip(layer, options.grip, sheet);

  return sheet;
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
