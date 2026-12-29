/**
 * The scroll mechanics of a header whose area collapses when the reader
 * scrolls past it and comes back when they return — SAP Fiori's Dynamic
 * Page, as `page-header` rebuilds it on one sticky root.
 *
 * The stylesheet does the moving. The root is `position: sticky` with a
 * negative offset the size of the header area, so scrolling takes the area
 * under the title and leaves the title where it is. What the stylesheet
 * cannot know is measured here and handed to it:
 *
 * - `--slotted-page-header-collapse`, the area's height, on the root;
 * - `--slotted-page-sticky-top`, the height of the chrome that stays, on the
 *   scroll container, so a section's sticky header and a table's sticky column
 *   header stop under it;
 * - whether the scroll has passed the area — `scrolled`, a fact — and whether
 *   the area was shown whole in place after it had — `revealed`, a state.
 *
 * A page that fills its height does not scroll: a list inside it does. Given
 * `contained`, the principal scroller inside that element scrolling down
 * snaps the area shut, and the same scroller back at its top opens it again.
 *
 * Below the compact size class none of this runs: the root is in the flow and
 * scrolls away with the page, so there is nothing to collapse, reveal or stop
 * under.
 *
 * The two bindings own the `expanded` and `pinned` values, because a request
 * with a reason and a cancel is theirs to route. This module tells them when a
 * scroll asks for a move, and they tell it when a value moved and why.
 *
 * Nothing here is framework-specific: an IntersectionObserver, two
 * ResizeObservers, two scroll listeners and a few numbers.
 */

import { COMPACT_BELOW } from '../measure';
import { createConceal, slideOf } from './conceal';
import { createFollowers } from './followers';
import { findScrollParent } from './scroll-parent';

export type StickyHeaderCollapse = 'scroll' | 'manual';

export interface StickyHeaderState {
  expanded: boolean;
  pinned: boolean;
  collapse: StickyHeaderCollapse;
}

export interface StickyHeaderOptions {
  /** The header's root: the element that sticks. */
  root: HTMLElement;
  /** The area that collapses, once it exists. */
  area: () => HTMLElement | null;
  /** The parts that stay at the top whatever the area does: the title area and the tabs. */
  chrome: () => HTMLElement[];
  /** The values the binding owns, read whenever a decision is taken. */
  state: () => StickyHeaderState;
  /** The measured fact changed. The binding writes `data-scrolled`. */
  onScrolled: (scrolled: boolean) => void;
  /** The revealed state changed. The binding writes `data-revealed`. */
  onRevealed: (revealed: boolean) => void;
  /** A scroll asks `expanded` to move. The binding requests it with the reason `scroll`. */
  onScrollRequest: (expanded: boolean) => void;
  /**
   * The header is too much of the screen to hold: expanded, it would take
   * more than `TALL_AREA_FRACTION` of the scrollport, or the frame is narrower
   * than `COMPACT_BELOW` — a phone. The binding writes `data-tall`, the stylesheet
   * hides the pin, and a held header is let go through `onPinRequest`.
   */
  onTall?: (tall: boolean) => void;
  /**
   * The frame is narrower than `COMPACT_BELOW`: a phone. The binding writes
   * `data-compact` and the stylesheet takes the root out of `sticky`; the
   * engine stops collapsing, revealing and publishing a sticky offset, and
   * opens an area a scroll had shut.
   */
  onCompact?: (compact: boolean) => void;
  /** The engine asks `pinned` to move. The binding requests it with the reason `programmatic`. */
  onPinRequest?: (pinned: boolean) => void;
  /**
   * The title area or the root holds at its sticky offset with the scroll
   * past its rest position, so content passes under the chrome. The binding writes
   * `data-stuck`; a variant with no ground of its own paints one there.
   * Never true while compact, nor in a page whose body scrolls on its own.
   */
  onStuck?: (stuck: boolean) => void;
  /**
   * The element whose scrolling descendants drive the collapse, when the
   * header's own scroller does not move — a page that fills its height.
   * Read on every scroll, so it may be `null` until the element exists. While
   * the header has no area, a contained scroll never collapses it.
   */
  contained?: () => HTMLElement | null;
  /**
   * Below the compact size class the header holds rather than scrolling
   * away: the area collapses by scroll as it does wider, and the stuck header
   * slides up out of the scrollport while the reader scrolls down and back in
   * when they scroll up (`./conceal`). Read whenever a decision is taken.
   */
  elastic?: () => boolean;
}

export interface StickyHeaderHandle {
  /** Whether the scroll has passed the area. */
  scrolled: () => boolean;
  /** Whether the area is shown whole in place although the scroll has passed it. */
  revealed: () => boolean;
  /** The element the header scrolls inside, or `null` for the viewport. */
  scroller: () => HTMLElement | null;
  /** Whether the root is stuck at its own sticky offset with the scroll past its rest position. */
  stuck: () => boolean;
  /** Whether the header is too much of the screen to hold; see `onTall`. */
  tall: () => boolean;
  /** Whether the frame is narrower than the compact size class; see `onCompact`. */
  compact: () => boolean;
  /** Whether an elastic header has slid out of the scrollport whole. */
  concealed: () => boolean;
  /**
   * `expanded` moved. `by` says who moved it: the toggle (`control`), the pin
   * (`pin`), the application (`programmatic`) or this module (`scroll`).
   * Expanding by the control or by the application while the scroll has passed
   * the area reveals it in place; collapsing ends any reveal.
   */
  expandedChanged: (expanded: boolean, by: 'control' | 'pin' | 'programmatic' | 'scroll') => void;
  /** `pinned` moved. Letting go while stuck reveals rather than dropping the root. */
  pinnedChanged: (pinned: boolean) => void;
  /** Measures again and republishes, after something outside moved. */
  refresh: () => void;
  destroy: () => void;
}

/** The custom property the root reads for its negative sticky offset. */
export const COLLAPSE_PROPERTY = '--slotted-page-header-collapse';
/**
 * The custom property the area reads as its `clip-path`: an inset that cuts
 * away the part the title area covers, so the title needs no ground of its own
 * to hide the area sliding under it and the header keeps the root's one ground
 * everywhere. Absent while nothing is covered, and open on the other three
 * sides, so a focus ring or a shadow the content draws past the area stays whole.
 */
export const AREA_CLIP_PROPERTY = '--slotted-page-header-area-clip';
/** The custom property the scroller carries for everything that sticks under the chrome. */
export const STICKY_TOP_PROPERTY = '--slotted-page-sticky-top';
/**
 * The custom property the root reads for its scroller's block-start padding.
 * A scroller holds what sticks at its padding edge, so a header at an offset
 * of 0 stopped that far below the scroller's edge and content showed above
 * it; the stylesheet subtracts this to stick flush with the edge.
 */
export const SCROLL_PADDING_PROPERTY = '--slotted-page-header-scroll-padding';
/**
 * The custom property an elastic header's title reads for how far it has
 * stepped down: 0 at rest, absent, to 1 once the page has scrolled by
 * `TITLE_DISTANCE`. The size follows the scroll, so no frame jumps.
 */
export const TITLE_STEP_PROPERTY = '--slotted-page-header-title-step';
/** The scroll an elastic title takes to step down from its size at rest, in pixels. */
export const TITLE_DISTANCE = 48;
/**
 * The custom property an elastic header's title area reads for the height it
 * has at rest, and keeps while the page is scrolled. A header that grew
 * shorter as its title stepped down had scroll anchoring take the same pixels
 * off the scroll, which near the top put it back at 0 and grew the title
 * again: a slow drag never left the top.
 */
export const REST_SIZE_PROPERTY = '--slotted-page-header-rest-size';

/**
 * A reveal ends on the next scroll of more than this many pixels. Two, because
 * a sub-pixel scroll event is what a trackpad emits at rest and a layout
 * change can move the scroll position by a fraction on its own.
 */
export const REVEAL_SCROLL_THRESHOLD = 2;
/** How long after a reveal begins a small scroll is taken for an anchoring correction, in milliseconds. */
export const REVEAL_SETTLE_WINDOW = 400;
/** The largest scroll, in pixels, that scroll anchoring is taken to have made on its own. */
export const ANCHOR_CORRECTION = 24;
/** How long an armed fold waits for the area to shrink before the transition is given back, in milliseconds. */
export const FOLD_TIMEOUT = 600;
/**
 * A contained scroll collapses the area once it is past this many pixels. A
 * list nudged by a few pixels — a rubber band, a focus scrolled into view — is
 * not the reader leaving the top.
 */
export const CONTAINED_COLLAPSE_AT = 16;

/**
 * A contained scroller is the principal one — the one whose scroll moves the
 * header — when it is not a form control and its client block size is at
 * least this share of the contained element's. The rows of a list that fills
 * the body pass; a textarea, and a short scroll area beside the list, do not.
 */
export const PRINCIPAL_SCROLL_FRACTION = 0.5;

/** What scrolls to show its own text, never the content the header heads. */
const FORM_CONTROL = 'input, select, textarea, [contenteditable]:not([contenteditable="false"])';

/**
 * The header area does not re-open in place when it is taller than this share
 * of the scrollport: expanding scrolls to the top instead. sap.f's
 * `_headerBiggerThanAllowedToBeExpandedInTitleArea` takes the same rule.
 */
export const TALL_AREA_FRACTION = 0.6;

/** The area changing height in the flow under a scrolled page. */
interface Folding {
  /** The area's height as last compensated. */
  from: number;
  /** The area is under the title: the change is instant and compensated whole. */
  hidden: boolean;
  /** The area opens in place once it has its room back. */
  reveals: boolean;
  /** The scroll position at which the root's top edge meets the edge it holds at. */
  start: number;
  /** The scroller's inline `overflow-anchor`, given back when the change is over. */
  anchor: string;
  /** Ends a change that never lands: the binding kept the area as it was. */
  timer: ReturnType<typeof setTimeout>;
}

const height = (element: HTMLElement | null | undefined) => element?.offsetHeight ?? 0;

/** Runs a page header that sticks, collapses as the page scrolls and opens again. */
export function createStickyHeader(options: StickyHeaderOptions): StickyHeaderHandle {
  const { root } = options;
  const doc = root.ownerDocument;
  const view = doc.defaultView;
  const scroller = findScrollParent(root);
  /** Where the sticky-top property is written: the scroller, or the document. */
  const target = scroller ?? doc.documentElement;
  const scrollSource: EventTarget | null = scroller ?? view;

  let scrolled = false;
  let revealed = false;
  let tall = false;
  let compact = false;
  /**
   * The root is travelling back to its offset after a reveal ended, and the
   * area is still in the scrollport on the way: an "in" report during that
   * travel is the reveal's own geometry, not a scroll back. Honoring it set
   * `scrolled` false, the area's track went to `0fr`, the content shortened,
   * the scroll position moved, the observer reported again, and the header
   * expanded and collapsed without end. The report is ignored until the area
   * is out again or the reader scrolls up.
   */
  let settling = false;
  /**
   * When the last reveal began. The title grows by a few pixels as the header
   * expands, everything under it moves by as much, and scroll anchoring moves
   * the scroll position by the same few pixels to keep the content still —
   * a scroll event the reader did not make, arriving one or two frames after
   * the reveal. Inside that window a small delta is the correction, not a
   * scroll, and the reveal holds.
   */
  let revealedAt = 0;
  /**
   * The area changing height in the flow while the page is scrolled. That
   * takes room from above the reader, or puts it there, and everything under
   * it would jump by as much. The scroll position moves with every step of
   * the change instead, before paint; see `landFold`.
   */
  let folding: Folding | null = null;
  /** The scroller's block-start padding as last published. */
  let measuredPadding = 0;
  /** The area's height as last published, before any fold under way. */
  let measuredArea = 0;
  /** Who collapsed the area last, which decides whether a return scroll re-opens it. */
  let collapsedBy: 'control' | 'scroll' | null = null;
  /**
   * Where each contained scroller stood at its last event. `scroll` does not
   * bubble, so the document hears every one in the capture phase, and a
   * sideways scroll fires it with the block position unchanged: that event
   * says nothing about the top and is dropped.
   */
  const containedTops = new WeakMap<Element, number>();
  /** The area was shut by a contained scroll, the only collapse a contained return re-opens. */
  let collapsedByContained = false;
  /** Read when the engine starts: reading it forces a layout. */
  let lastTop = 0;
  let frame = 0;
  /** What the chrome covers below the sticky edge while it is whole in the scrollport. */
  let covered = 0;
  /** Whether an elastic header is anywhere but whole, with what sticks under it at the edge. */
  let away = false;
  /** The root's width when the title area's height at rest was last read; another wraps it anew. */
  let restWidth = -1;
  /** The fact last reported through `onStuck`. */
  let stuckChrome = false;
  /** Whether the clip is following a transition frame by frame. */
  let following = false;
  let stuckFrame = 0;
  let destroyed = false;
  const followers = createFollowers(root, scroller);
  /**
   * Whether the first measurement was taken. Nothing is measured while the
   * binding mounts: reading a box there forced a synchronous layout of the
   * page just committed. The first measurement waits for the size observer's
   * first report, delivered after layout, and the header stays as rendered —
   * expanded, not scrolled — until then.
   */
  let started = false;

  let intersections: IntersectionObserver | undefined;
  /** The margin the observer was built with, so a change in the title re-builds it. */
  let observedAbove = -1;
  /** What stood above the area while it was last open. */
  let openAbove = 0;

  /**
   * What stands between the root's top edge and the area: the title area, and
   * whatever the binding put above it. Stuck, the root stops at minus the
   * area's height, so the area's bottom edge lands exactly under the title —
   * inside the scrollport, and covered. An observer over the whole scrollport
   * therefore never reports it out; one whose top edge is moved down by the
   * title's height does, and the extra pixel keeps an edge-adjacent area from
   * counting as intersecting.
   */
  function aboveArea() {
    const area = options.area();
    if (area === null) return 0;
    return Math.max(
      0,
      Math.round(area.getBoundingClientRect().top - root.getBoundingClientRect().top),
    );
  }

  /**
   * How far down the observer's top edge moves. An area the scroll collapsed
   * is held to the height the title had open: the title steps down as the
   * area collapses and uncovers a strip of it, and the strip, read as the area
   * coming back, opened it, grew the title and shut it again. Never so far
   * that a small area could not report itself in at the top.
   */
  function observerInset() {
    const above = aboveArea();
    const { expanded } = options.state();
    if (expanded) openAbove = above;
    if (expanded || collapsedBy !== 'scroll') return above;

    return Math.max(above, Math.min(openAbove, above + height(options.area()) - 2));
  }

  function scrollTop() {
    return scroller?.scrollTop ?? view?.scrollY ?? 0;
  }

  /**
   * The scroller's block-start padding, as last measured: the viewport has
   * none that sticky reads. Measured with the sizes rather than on every
   * scroll, because a style read per scroll event is a style recalculation.
   */
  function scrollPadding() {
    return measuredPadding;
  }

  function measurePadding() {
    if (scroller === null) return;

    measuredPadding = Number.parseFloat(view?.getComputedStyle(scroller).paddingTop ?? '') || 0;
  }

  function scrollportHeight() {
    return scroller?.clientHeight ?? view?.innerHeight ?? 0;
  }

  /** The edge things stick against: the scroller's padding box, or the viewport's top. */
  function stickyEdge() {
    /* A bordered scroller holds what sticks `clientTop` pixels below its border box, and its
       padding more below that: offsets are read from there. */
    return scroller
      ? scroller.getBoundingClientRect().top + scroller.clientTop + scrollPadding()
      : 0;
  }

  /** An element's resolved `top`: the offset it sticks at, below the edge. */
  function offset(element: HTMLElement) {
    return Number.parseFloat(view?.getComputedStyle(element).top ?? '') || 0;
  }

  function stuck() {
    if (flowing() || !started) return false;
    /* The slide of an elastic header is a translate, which the box reports. */
    const rootTop = root.getBoundingClientRect().top + slideOf(root);
    return Math.abs(rootTop - stickyEdge() - offset(root)) < 1 && scrollTop() > 0;
  }

  /**
   * The chrome holds with the scroll past rest; see `onStuck`. The title area
   * at its offset covers the header area sliding under it; the root at its
   * own covers a floating title area, which stands a border below the root.
   */
  function chromeStuck() {
    const title = options.chrome()[0];
    if (flowing() || title === undefined || scrollTop() <= 0) return false;
    return (
      stuck() ||
      Math.abs(title.getBoundingClientRect().top + slideOf(root) - stickyEdge() - offset(title)) < 1
    );
  }

  function measureStuck() {
    if (destroyed) return;
    stepTitle();
    clipArea();
    publishTop();
    const next = chromeStuck();
    if (next === stuckChrome) return;
    stuckChrome = next;
    options.onStuck?.(next);
    /* A floating header takes its inset once stuck: the sticky top moves with it. */
    schedule();
  }

  /**
   * Steps an elastic title down with the scroll, and holds its area at the
   * height it has at rest. That height is read with both properties absent,
   * as the page leaves the top and again when the width changes. A contained
   * scroll moves no page to follow, so its collapse is the whole step.
   */
  function stepTitle() {
    const title = options.chrome()[0];
    const step = collapsedByContained ? 1 : Math.min(Math.max(scrollTop() / TITLE_DISTANCE, 0), 1);
    if (title === undefined || step === 0 || !elastic()) {
      restWidth = -1;
      root.style.removeProperty(TITLE_STEP_PROPERTY);
      root.style.removeProperty(REST_SIZE_PROPERTY);

      return;
    }

    const width = root.clientWidth;
    if (width !== restWidth) {
      restWidth = width;
      /* The step has a transition, which would hold the size it had. */
      title.style.transitionProperty = 'none';
      root.style.removeProperty(TITLE_STEP_PROPERTY);
      root.style.removeProperty(REST_SIZE_PROPERTY);
      root.style.setProperty(REST_SIZE_PROPERTY, `${title.getBoundingClientRect().height}px`);
      title.style.removeProperty('transition-property');
    }

    const next = step.toFixed(3);
    if (root.style.getPropertyValue(TITLE_STEP_PROPERTY) !== next) {
      root.style.setProperty(TITLE_STEP_PROPERTY, next);
    }
  }

  /** Clips the part of the area the title area covers; see `AREA_CLIP_PROPERTY`. */
  function clipArea() {
    const area = options.area();
    const title = options.chrome()[0];
    if (area === null || title === undefined) return;

    const box = area.getBoundingClientRect();
    const under = title.getBoundingClientRect().bottom - box.top;
    const clip = Math.round(Math.min(Math.max(under, 0), box.bottom - box.top));
    if (clip === 0) area.style.removeProperty(AREA_CLIP_PROPERTY);
    else area.style.setProperty(AREA_CLIP_PROPERTY, `inset(${clip}px -100vmax -100vmax)`);
  }

  /**
   * Publishes the offset for what sticks under the chrome. While an elastic
   * header is anywhere but whole the property keeps its value and what sticks
   * is moved to the edge itself; see `./followers`. Held at the whole height,
   * a section's header stood apart from the chrome with content passing
   * through the gap.
   */
  function publishTop() {
    const top = flowing() ? 0 : covered;
    if (target.style.getPropertyValue(STICKY_TOP_PROPERTY) !== `${top}px`) {
      target.style.setProperty(STICKY_TOP_PROPERTY, `${top}px`);
    }

    const next = !flowing() && slideOf(root) > 0;
    if (next === away) return;

    away = next;
    if (away) followers.lift(covered);
    else followers.restore();
  }

  /**
   * A reveal, a fold, a floating inset or a settling slide moves the header
   * with a transition and no scroll: the clip and the sticky offset follow it
   * frame by frame while any transition inside the root runs. An animation
   * does not count: a spinner in the header would keep this running for good.
   */
  function followTransition() {
    if (following || view === null) return;

    following = true;
    const step = () => {
      if (destroyed) return;

      clipArea();
      publishTop();
      const animations = root.getAnimations?.({ subtree: true }) ?? [];
      if (animations.some((animation) => 'transitionProperty' in animation)) {
        view.requestAnimationFrame(step);
        return;
      }

      following = false;
    };
    view.requestAnimationFrame(step);
  }

  function scheduleStuck() {
    if (stuckFrame !== 0 || view === null) return;
    stuckFrame = view.requestAnimationFrame(() => {
      stuckFrame = 0;
      measureStuck();
    });
  }

  function setScrolled(next: boolean) {
    if (next === scrolled) return;
    scrolled = next;
    options.onScrolled(next);
  }

  function setRevealed(next: boolean) {
    if (next === revealed) return;
    revealed = next;
    if (next) revealedAt = now();
    options.onRevealed(next);
  }

  function now() {
    return typeof performance === 'undefined' ? Date.now() : performance.now();
  }

  /** Moves the scroll for the engine's own reasons: the reader scrolled nothing. */
  function setScrollTop(next: number) {
    const before = scrollTop();
    if (scroller !== null) scroller.scrollTop = next;
    else view?.scrollTo({ top: next });
    lastTop = scrollTop();
    conceal?.moved(lastTop - before);
  }

  /**
   * Follows the area as it folds or unfolds in the flow. `hidden`, the area is
   * under the title and the reader sees none of it: the change is instant. An
   * area in sight keeps its transition.
   */
  function armFold(hidden: boolean, reveals = false) {
    const area = options.area();
    if (area === null || scrollTop() <= 0) return;

    /* What the flow will lose: the height last published, because once the
       transition is cancelled the area measures as already folded. */
    const from = hidden && !reveals ? Math.max(measuredArea, height(area)) : height(area);
    const passed = stickyEdge() - flowTop() - slideOf(root);
    releaseFold();
    folding = {
      from,
      hidden,
      reveals,
      start: scrollTop() - passed,
      anchor: target.style.overflowAnchor,
      timer: setTimeout(releaseFold, FOLD_TIMEOUT),
    };
    /* The browser's own scroll anchoring would compensate the change a second time. */
    target.style.overflowAnchor = 'none';
    if (!hidden) return;

    /* `transition-property: none` rather than a zero duration: a transition
       that a forced layout already started keeps its own duration, and only
       a property it no longer matches cancels it. The root's offset is
       cancelled with it and the collapse offset goes to nothing in the same
       step, so the root does not set off for the old offset and slide back.
       A slide on its way to settling goes on. */
    area.style.transitionProperty = 'none';
    root.style.transitionProperty = 'translate';
    if (!reveals) root.style.setProperty(COLLAPSE_PROPERTY, '0px');
  }

  function releaseFold() {
    if (folding === null) return;

    const { anchor, hidden, timer } = folding;
    folding = null;
    clearTimeout(timer);
    target.style.overflowAnchor = anchor;
    if (hidden) {
      options.area()?.style.removeProperty('transition-property');
      root.style.removeProperty('transition-property');
    } else if (!destroyed) {
      /* The reports of the fold's own geometry were dropped: the observer says where it ended. */
      observeArea();
    }
  }

  /**
   * Runs in the size observer's callback: after layout and before paint.
   * Whatever the flow lost since the last frame the scroll gives back, and
   * what it gained the scroll takes. An area half under the title gives back
   * the half that is covered, so the half in sight folds at the same pace.
   */
  function landFold() {
    if (folding === null) return;

    const { from, hidden, reveals, start } = folding;
    const current = height(options.area());
    if (current !== from) {
      const passed = scrollTop() - start;
      const share = hidden ? 1 : Math.min(1, Math.max(0, passed) / Math.max(from, 1));
      setScrollTop(Math.max(0, scrollTop() + (current - from) * share));
      folding.from = current;
      clearTimeout(folding.timer);
      folding.timer = setTimeout(releaseFold, FOLD_TIMEOUT);
    }

    if (reveals) landReveal(current);
    else if (current === 0) releaseFold();
  }

  /**
   * The area unfolded under the title, with the root moved up by its height:
   * nothing on screen has changed. From there it opens in place as an area
   * the scroll went past does, by the slide of the root alone.
   */
  function landReveal(area: number) {
    measuredArea = area;
    root.style.setProperty(COLLAPSE_PROPERTY, `${area}px`);
    /* The offset is computed with the transition off, and slides from there. */
    offset(root);
    releaseFold();
    if (options.state().expanded) openInPlace();
  }

  /**
   * Publishes both properties, coalesced into one frame. The collapse
   * transition changes the area's height on every frame, and a property
   * written on the scroll container invalidates its whole subtree — so the
   * write waits for the frame and happens once per frame at most.
   */
  function publish() {
    if (destroyed || !started) return;
    const { collapse, pinned } = options.state();
    const area = height(options.area());
    if (folding === null) measuredArea = area;
    root.style.setProperty(COLLAPSE_PROPERTY, `${area}px`);
    const chrome = options.chrome().reduce((sum, part) => sum + height(part), 0);
    /* A floating header holds its title area an inset below the edge. */
    const title = options.chrome()[0];
    /* The stylesheet takes the scroller's padding off every offset; the inset is what is left. */
    measurePadding();
    const padding = scrollPadding();
    const inset = title === undefined ? 0 : offset(title) + padding;
    /* The compact class is a phone's, read from the frame: a header narrower
       than the class in a wider frame — a pane beside a list — still sticks
       inside the scroller it stands in. */
    const frame = view?.innerWidth ?? root.clientWidth;
    const narrow = frame > 0 && frame < COMPACT_BELOW;
    if (narrow !== compact) setCompact(narrow);
    const held = pinned || revealed || collapse === 'manual';
    /* Compact, nothing of the header stays at the top for anything to stop under. */
    /* What sticks under the chrome is held from the same padding edge the root is. */
    root.style.setProperty(SCROLL_PADDING_PROPERTY, `${padding}px`);
    covered = inset + chrome + (held ? area : 0) - padding;
    /* Pinned, or no longer elastic, while it was out: nothing else would bring it back. */
    if (pinned || !elastic()) conceal?.show();
    publishTop();
    /* Too much of the screen to hold: on a phone, pinned, the header took
       nearly the whole height and left nothing to read. */
    const next = chrome + area > scrollportHeight() * TALL_AREA_FRACTION || narrow;
    if (next !== tall) {
      tall = next;
      options.onTall?.(tall);
    }
    if (tall && pinned) options.onPinRequest?.(false);
    /* The title grew or shrank: the observer's margin is stale. */
    if (observerInset() !== observedAbove) observeArea();
    measureStuck();
  }

  /**
   * Crossing into the compact class ends whatever the scroll was holding: a
   * reveal, a fold under way, the fact itself. An area a scroll had shut is
   * opened again, because in the flow nothing would ever scroll it back; one
   * the control or the application shut stays shut.
   */
  function setCompact(next: boolean) {
    compact = next;
    options.onCompact?.(next);
    if (next && !elastic()) {
      releaseFold();
      settling = false;
      setRevealed(false);
      setScrolled(false);
      const byScroll = collapsedBy === 'scroll' || collapsedByContained;
      if (byScroll) collapsedBy = null;
      collapsedByContained = false;
      observeArea();
      if (byScroll && !options.state().expanded) options.onScrollRequest(true);
      return;
    }
    observeArea();
  }

  function elastic() {
    return options.elastic?.() ?? false;
  }

  /** Compact and not elastic: the root is in the flow and scrolls away with the page. */
  function flowing() {
    return compact && !elastic();
  }

  /** From the scroller's edge to the lowest row the root draws, the pill that hangs below it included. */
  function extent() {
    let bottom = root.getBoundingClientRect().bottom;
    for (const row of root.querySelectorAll(':scope > * > *')) {
      bottom = Math.max(bottom, row.getBoundingClientRect().bottom);
    }

    return Math.max(0, Math.ceil(bottom + slideOf(root) - stickyEdge() + scrollPadding()));
  }

  /**
   * How far the scroll has gone since the root began to hold. Where a sticky
   * box would stand in the flow is not readable while it holds, so the root is
   * made static for the one measurement, with no frame painted in between.
   */
  function travel() {
    return Math.max(0, root.getBoundingClientRect().top - flowTop());
  }

  /** Where the root's top edge would stand in the flow. */
  function flowTop() {
    const { position } = root.style;
    root.style.position = 'static';
    const { top } = root.getBoundingClientRect();
    root.style.position = position;

    return top;
  }

  function schedule() {
    if (frame !== 0 || view === null) return;
    frame = view.requestAnimationFrame(() => {
      frame = 0;
      publish();
    });
  }

  const conceal =
    options.elastic === undefined
      ? undefined
      : createConceal({
          root,
          scroller,
          enabled: () => elastic() && !options.state().pinned,
          stuck,
          extent,
          travel,
          onMoved: scheduleStuck,
          /* A list that grew while the header was away brought sections of its own. */
          onRest: () => {
            if (away) followers.lift(covered);
          },
        });

  /* ── Sizes ─────────────────────────────────────────────────────────────── */

  const sizes =
    typeof ResizeObserver === 'undefined'
      ? undefined
      : new ResizeObserver(() => {
          if (!started) {
            start();
            return;
          }
          landFold();
          schedule();
        });
  function observeSizes() {
    if (sizes === undefined) return;
    sizes.disconnect();
    const area = options.area();
    if (area !== null) sizes.observe(area);
    for (const part of options.chrome()) sizes.observe(part);
    /* The root's width and the scroller's height decide whether the header may be held. */
    sizes.observe(root);
    if (scroller !== null) sizes.observe(scroller);
  }
  observeSizes();

  /* ── The fact ──────────────────────────────────────────────────────────── */

  /**
   * Stuck at the negative offset, the area is entirely above the scrollport
   * and the observer reports it out. While revealed the report is ignored: the
   * root at 0 brings the area back into view and the observer would otherwise
   * undo the reveal it just caused. While pinned the area is always in view
   * and the fact is simply false.
   */
  function onIntersection(entries: IntersectionObserverEntry[]) {
    const entry = entries[entries.length - 1];
    if (entry === undefined || destroyed || flowing()) return;
    const { collapse, expanded, pinned } = options.state();
    if (collapse === 'manual') return;
    /* The last pixels of an area folding in sight are under the title, and read as scrolled past. */
    if (revealed || folding !== null) return;
    /* An area the control folded to nothing has no box to report on, and an
       area cannot have been scrolled past while nothing is scrolled. */
    if (entry.boundingClientRect?.height === 0) return;
    const out = !entry.isIntersecting;
    if (out && scrollTop() <= 0) return;
    if (settling) {
      if (!out) return;
      settling = false;
    }
    const wasScrolled = scrolled;
    if (!out && wasScrolled && !expanded && collapsedBy !== 'scroll') {
      /* The control folded it while scrolled and the reader is back: the
         area folds here rather than re-opening, with the scroll compensated. */
      armFold(true);
    }
    setScrolled(out);
    if (out) {
      /**
       * Only the crossing asks the area to collapse. The observer is rebuilt
       * whenever the title changes height, and its first report repeats the
       * fact it already knew; in Angular that report landed between the
       * control setting `expanded` and the binding telling the engine, and
       * the repeat asked the area to close again before it had opened.
       */
      if (!wasScrolled && expanded && !pinned) {
        collapsedBy = 'scroll';
        options.onScrollRequest(false);
      }
      return;
    }
    if (!expanded && collapsedBy === 'scroll') options.onScrollRequest(true);
  }

  function observeArea() {
    intersections?.disconnect();
    intersections = undefined;
    observedAbove = -1;
    const area = options.area();
    if (area === null || typeof IntersectionObserver === 'undefined') return;
    if (options.state().collapse === 'manual' || flowing()) return;
    observedAbove = observerInset();
    intersections = new IntersectionObserver(onIntersection, {
      root: scroller,
      rootMargin: `-${observedAbove + 1}px 0px 0px 0px`,
      threshold: 0,
    });
    intersections.observe(area);
  }

  function start() {
    if (started || destroyed) return;
    started = true;
    lastTop = scrollTop();
    /* Publishing observes the area: the observer's margin is a measurement. */
    publish();
  }
  /* With no size observer, the first frame stands in for its first report. */
  const startFrame = sizes === undefined ? (view?.requestAnimationFrame(start) ?? 0) : 0;

  /* ── The reveal ends on the next scroll ────────────────────────────────── */

  function onScroll() {
    if (!started) return;
    scheduleStuck();
    const top = scrollTop();
    const delta = top - lastTop;
    lastTop = top;
    if (settling && delta < 0) {
      /* The reader is scrolling up through the travel: the observer decides again. */
      settling = false;
      observeArea();
      return;
    }
    if (!revealed) return;
    if (delta < 0) {
      /**
       * Scrolling up keeps the reveal: the reader is heading where the area
       * shows anyway, and ending it here snapped the title and re-opened it
       * a frame later. Once the root leaves the scroller's edge the area is
       * at its natural place, and the reveal is over without anything moving.
       */
      if (scrollTop() > 0 && stuck()) return;
      revealed = false;
      options.onRevealed(false);
      setScrolled(false);
      collapsedBy = null;
      return;
    }
    if (delta <= REVEAL_SCROLL_THRESHOLD) return;
    if (now() - revealedAt < REVEAL_SETTLE_WINDOW && delta <= ANCHOR_CORRECTION) return;
    setRevealed(false);
    settling = true;
    collapsedBy = 'scroll';
    options.onScrollRequest(false);
  }
  scrollSource?.addEventListener('scroll', onScroll, { passive: true });
  /* A floating title area slides to its inset: the offset is read once it lands. */
  root.addEventListener('transitionend', schedule);
  root.addEventListener('transitionrun', followTransition);
  /* The viewport as scroller has no box to observe; its size arrives as a resize. */
  if (scroller === null) view?.addEventListener('resize', schedule);

  /* ── A scroll inside the contained element ─────────────────────────────── */

  function onContainedScroll(event: Event) {
    if (destroyed || !started) return;
    const element = event.target;
    if (!(element instanceof Element) || element === scroller) return;
    const contained = options.contained?.();
    if (!contained?.contains(element)) return;
    const top = element.scrollTop;
    const previous = containedTops.get(element) ?? 0;
    containedTops.set(element, top);
    if (top === previous || flowing()) return;
    const { collapse, expanded, pinned } = options.state();
    if (collapse !== 'scroll' || pinned) return;
    if (!principal(element, contained)) return;
    /* With no header area a collapse hides nothing: it only steps the title
       down and resizes every pane under the header. */
    if (expanded && options.area() !== null && top > CONTAINED_COLLAPSE_AT && top > previous) {
      collapsedByContained = true;
      options.onScrollRequest(false);
      return;
    }
    if (!expanded && collapsedByContained && top <= 0) {
      collapsedByContained = false;
      options.onScrollRequest(true);
    }
  }
  /**
   * The scroller the reader reads the body in, as opposed to one they type
   * into or glance at. Measured on the event rather than cached, because a
   * pane resized by a splitter changes the answer without a scroll.
   */
  function principal(element: Element, contained: HTMLElement) {
    if (element.matches(FORM_CONTROL)) return false;
    return element.clientHeight >= contained.clientHeight * PRINCIPAL_SCROLL_FRACTION;
  }

  if (options.contained !== undefined) {
    doc.addEventListener('scroll', onContainedScroll, { capture: true, passive: true });
  }

  /* ── What the binding tells us ─────────────────────────────────────────── */

  function expandedChanged(expanded: boolean, by: 'control' | 'pin' | 'programmatic' | 'scroll') {
    /* Before the first measurement nothing is scrolled: the start reads the state as it stands. */
    if (!started) return;
    /* Opened by anything, or shut by someone other than a scroll: a contained
       return no longer has a collapse of its own to undo. */
    if (expanded || by !== 'scroll') collapsedByContained = false;
    if (flowing()) {
      /* In the flow the area opens and folds where it stands: nothing to
         reveal, and no scroll to compensate, because the reader is looking
         at the toggle that moved it. */
      collapsedBy = expanded ? null : 'control';
      lastTop = scrollTop();
      schedule();
      return;
    }
    if (expanded) {
      if (by !== 'scroll') openInPlace();
      if (by !== 'scroll' && !scrolled) collapsedBy = null;
      if (by === 'scroll') collapsedBy = null;
    } else {
      if (revealed) settling = true;
      else if (!scrolled) armFold(false);
      setRevealed(false);
      if (by !== 'scroll') collapsedBy = 'control';
    }
    lastTop = scrollTop();
    schedule();
  }

  /** Opens an area the reader has scrolled past, or folded and scrolled away from. */
  function openInPlace() {
    if (options.state().pinned) {
      armFold(false);
      return;
    }

    if (scrolled || options.area() === null) {
      if (height(options.area()) <= scrollportHeight() * TALL_AREA_FRACTION) {
        setRevealed(true);
        return;
      }

      /* Too tall to hold under the title: go to the top instead. */
      if (scroller !== null) scroller.scrollTo({ top: 0 });
      else view?.scrollTo({ top: 0 });
      return;
    }

    if (!stuck()) {
      armFold(false);
      return;
    }

    /* Folded in the flow: it takes its room back under the title first. */
    armFold(true, true);
    setScrolled(true);
  }

  function pinnedChanged(pinned: boolean) {
    if (!started) return;
    if (pinned) {
      setRevealed(false);
    } else if (stuck() && options.state().expanded) {
      /* Let go while stuck: reveal rather than drop the root under the reader. */
      if (!scrolled) setScrolled(true);
      setRevealed(true);
      lastTop = scrollTop();
    }
    schedule();
  }

  function refresh() {
    if (!started) return;
    observeSizes();
    observeArea();
    schedule();
  }

  function destroy() {
    destroyed = true;
    if (startFrame !== 0) view?.cancelAnimationFrame(startFrame);
    if (frame !== 0) view?.cancelAnimationFrame(frame);
    if (stuckFrame !== 0) view?.cancelAnimationFrame(stuckFrame);
    releaseFold();
    conceal?.destroy();
    followers.restore();
    sizes?.disconnect();
    intersections?.disconnect();
    scrollSource?.removeEventListener('scroll', onScroll);
    root.removeEventListener('transitionend', schedule);
    root.removeEventListener('transitionrun', followTransition);
    options.area()?.style.removeProperty(AREA_CLIP_PROPERTY);
    if (scroller === null) view?.removeEventListener('resize', schedule);
    doc.removeEventListener('scroll', onContainedScroll, { capture: true });
    root.style.removeProperty(COLLAPSE_PROPERTY);
    root.style.removeProperty(SCROLL_PADDING_PROPERTY);
    root.style.removeProperty(REST_SIZE_PROPERTY);
    root.style.removeProperty(TITLE_STEP_PROPERTY);
    target.style.removeProperty(STICKY_TOP_PROPERTY);
  }

  return {
    scrolled: () => scrolled,
    revealed: () => revealed,
    scroller: () => scroller,
    stuck,
    tall: () => tall,
    compact: () => compact,
    concealed: () => conceal?.concealed() ?? false,
    expandedChanged,
    pinnedChanged,
    refresh,
    destroy,
  };
}
