import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { COMPACT_BELOW } from '../measure';
import {
  AREA_CLIP_PROPERTY,
  COLLAPSE_PROPERTY,
  CONTAINED_COLLAPSE_AT,
  createStickyHeader,
  PRINCIPAL_SCROLL_FRACTION,
  REST_SIZE_PROPERTY,
  SCROLL_PADDING_PROPERTY,
  STICKY_TOP_PROPERTY,
  TITLE_DISTANCE,
  TITLE_STEP_PROPERTY,
} from './sticky-header';
import { SCROLL_IDLE, SHIFT_PROPERTY } from './conceal';
import { findScrollParent } from './scroll-parent';
import type { StickyHeaderHandle, StickyHeaderState } from './sticky-header';

/**
 * The observers are stubs the test drives by hand, because what is under test
 * is the rule — when a scroll collapses, when a return re-opens, when a press
 * reveals — and not a layout engine. Heights are stated on the elements.
 */
class FakeIntersectionObserver {
  static instances: FakeIntersectionObserver[] = [];
  readonly callback: IntersectionObserverCallback;
  readonly root: Element | Document | null;
  readonly rootMargin: string;
  constructor(callback: IntersectionObserverCallback, init?: IntersectionObserverInit) {
    this.callback = callback;
    this.root = init?.root ?? null;
    this.rootMargin = init?.rootMargin ?? '';
    FakeIntersectionObserver.instances.push(this);
  }
  observe() {}
  disconnect() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
  report(isIntersecting: boolean, height = 1) {
    this.callback(
      [{ isIntersecting, boundingClientRect: { height } } as IntersectionObserverEntry],
      this as never,
    );
  }
}

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  readonly callback: ResizeObserverCallback;
  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    FakeResizeObserver.instances.push(this);
  }
  observe() {}
  disconnect() {}
  unobserve() {}
  fire() {
    this.callback([], this as never);
  }
}

function sized(element: HTMLElement, height: number) {
  Object.defineProperty(element, 'offsetHeight', { configurable: true, value: height });
  return element;
}

/** Read before any test spies on it. */
const computedStyle = window.getComputedStyle.bind(window);

/** What the stylesheet does with the slide: a translate, which the root's box reports. */
function drawSlide(root: HTMLElement, scroller: HTMLElement) {
  const slid = () => Number.parseFloat(root.style.getPropertyValue(SHIFT_PROPERTY)) || 0;
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element) => {
    const style = computedStyle(element);
    if (element === root) Object.defineProperty(style, 'translate', { value: `0px ${-slid()}px` });

    return style;
  });
  vi.spyOn(root, 'getBoundingClientRect').mockImplementation(() => {
    const top = (root.style.position === 'static' ? -scroller.scrollTop : 0) - slid();

    return { top, bottom: top + 60 } as DOMRect;
  });
}

/**
 * The root as the first thing in its scroller: at the edge while it holds, and
 * where the scroll took it while it does not or is measured in the flow.
 */
function standAtTop(root: HTMLElement, scroller: HTMLElement, holds = true) {
  vi.spyOn(scroller, 'getBoundingClientRect').mockImplementation(() => ({ top: 0 }) as DOMRect);
  vi.spyOn(root, 'getBoundingClientRect').mockImplementation(() => {
    const flows = !holds || root.style.position === 'static';

    return { top: flows ? -scroller.scrollTop : 0, bottom: 0 } as DOMRect;
  });
}

function scene({
  scrollerHeight = 400,
  contained,
  withArea = true,
}: {
  scrollerHeight?: number;
  /** Given the page body, returns what the header is told is contained. */
  contained?: (body: HTMLElement) => HTMLElement | null;
  /** Whether the header has a header area: a header of a title alone has none. */
  withArea?: boolean;
} = {}) {
  const scroller = document.createElement('div');
  scroller.style.overflowY = 'auto';
  Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: scrollerHeight });
  const root = document.createElement('header');
  const title = sized(document.createElement('div'), 60);
  const area = sized(document.createElement('div'), 120);
  const tabs = sized(document.createElement('div'), 40);
  root.append(title, area, tabs);
  /* A filled page: the body under the header holds a list that scrolls on its own. */
  const body = document.createElement('div');
  const list = document.createElement('div');
  body.append(list);
  scroller.append(root, body);
  document.body.append(scroller);

  const state: StickyHeaderState = { expanded: true, pinned: false, collapse: 'scroll' };
  const onScrolled = vi.fn();
  const onRevealed = vi.fn();
  const onStuck = vi.fn();
  const onScrollRequest = vi.fn((expanded: boolean) => {
    state.expanded = expanded;
    handle.expandedChanged(expanded, 'scroll');
  });
  const handle: StickyHeaderHandle = createStickyHeader({
    root,
    area: () => (withArea ? area : null),
    chrome: () => [title, tabs],
    state: () => state,
    onScrolled,
    onRevealed,
    onScrollRequest,
    onStuck,
    ...(contained === undefined ? {} : { contained: () => contained(body) }),
  });
  /* The size observer's first report, after layout: the engine's first measurement. */
  FakeResizeObserver.instances.at(-1)?.fire();
  const io = FakeIntersectionObserver.instances.at(-1) as FakeIntersectionObserver;
  return {
    area,
    handle,
    io,
    list,
    onRevealed,
    onScrollRequest,
    onScrolled,
    onStuck,
    root,
    scroller,
    state,
    title,
  };
}

describe('createStickyHeader', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver);
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      callback(0);
      return 0;
    });
    vi.stubGlobal('cancelAnimationFrame', () => {});
    FakeIntersectionObserver.instances = [];
    FakeResizeObserver.instances = [];
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 });
  });

  it('finds the element the header scrolls inside', () => {
    const { root, scroller, handle } = scene();
    expect(findScrollParent(root)).toBe(scroller);
    expect(handle.scroller()).toBe(scroller);
    handle.destroy();
  });

  /**
   * Stuck, the root stops at minus the area's height and the area's bottom
   * edge lands exactly under the title, inside the scrollport and covered. In
   * Chrome an observer over the whole scrollport kept reporting it in, and the
   * header never snapped in Storybook while every fake said it did. The
   * observer's top edge therefore moves down by what stands above the area.
   */
  it('observes the area under a top margin the size of what stands above it', () => {
    const { area, io, root, handle } = scene();
    /* jsdom lays nothing out: the root and the area share a top, so the margin is the one pixel. */
    expect(io.rootMargin).toBe('-1px 0px 0px 0px');

    let top = 60;
    vi.spyOn(root, 'getBoundingClientRect').mockImplementation(() => ({ top: 0 }) as DOMRect);
    vi.spyOn(area, 'getBoundingClientRect').mockImplementation(() => ({ top }) as DOMRect);
    handle.refresh();
    expect((FakeIntersectionObserver.instances.at(-1) as FakeIntersectionObserver).rootMargin).toBe(
      '-61px 0px 0px 0px',
    );

    /* The title wrapped to a second line: the size observer fires, the margin follows. */
    top = 84;
    const built = FakeIntersectionObserver.instances.length;
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).callback([], {} as ResizeObserver);
    expect(FakeIntersectionObserver.instances.length).toBe(built + 1);
    expect((FakeIntersectionObserver.instances.at(-1) as FakeIntersectionObserver).rootMargin).toBe(
      '-85px 0px 0px 0px',
    );
    handle.destroy();
  });

  it('publishes the collapse height on the root and the chrome height on the scroller', () => {
    const { handle, root, scroller } = scene();
    expect(root.style.getPropertyValue(COLLAPSE_PROPERTY)).toBe('120px');
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('100px');
    handle.destroy();
    expect(root.style.getPropertyValue(COLLAPSE_PROPERTY)).toBe('');
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('');
  });

  /**
   * The title steps down as the scroll collapses the area, and uncovers a
   * strip of it. Read as the area coming back, the strip opened it, grew the
   * title and shut it again: a slow drag opened and shut the area 29 times.
   */
  it('holds an area the scroll collapsed to the height the title had open', () => {
    const { area, root, scroller, handle, state } = scene();
    let top = 84;
    vi.spyOn(root, 'getBoundingClientRect').mockImplementation(() => ({ top: 0 }) as DOMRect);
    vi.spyOn(area, 'getBoundingClientRect').mockImplementation(() => ({ top }) as DOMRect);
    const margin = () => FakeIntersectionObserver.instances.at(-1)?.rootMargin;
    const resize = () => FakeResizeObserver.instances.at(-1)?.fire();
    resize();
    scroller.scrollTop = 300;
    FakeIntersectionObserver.instances.at(-1)?.report(false);
    expect(state.expanded).toBe(false);

    top = 60;
    resize();

    expect(margin()).toBe('-85px 0px 0px 0px');

    /* A small area still reports itself in once the page is back at the top. */
    sized(area, 20);
    resize();

    expect(margin()).toBe('-79px 0px 0px 0px');

    state.expanded = true;
    handle.expandedChanged(true, 'scroll');

    expect(margin()).toBe('-61px 0px 0px 0px');
    handle.destroy();
  });

  it('observes the area against the scroller rather than the viewport', () => {
    const { io, scroller, handle } = scene();
    expect(io.root).toBe(scroller);
    handle.destroy();
  });

  /** The scroll passes the area: the fact flips and expanded is asked to move. */
  it('collapses with the reason scroll when the area leaves, and re-opens when it returns', () => {
    const { handle, io, onScrollRequest, onScrolled, scroller, state } = scene();

    /* The reader has scrolled: only then can the area have left. */
    scroller.scrollTop = 300;
    io.report(false);
    expect(onScrolled).toHaveBeenLastCalledWith(true);
    expect(onScrollRequest).toHaveBeenLastCalledWith(false);
    expect(state.expanded).toBe(false);

    io.report(true);
    expect(onScrolled).toHaveBeenLastCalledWith(false);
    expect(onScrollRequest).toHaveBeenLastCalledWith(true);
    expect(state.expanded).toBe(true);
    handle.destroy();
  });

  /** Collapsed by the control, a return scroll does not re-open the area. */
  it('leaves an area the control collapsed alone when the scroll returns', () => {
    const { handle, io, onScrollRequest, state } = scene();
    state.expanded = false;
    handle.expandedChanged(false, 'control');

    io.report(false);
    io.report(true);
    expect(onScrollRequest).not.toHaveBeenCalled();
    handle.destroy();
  });

  /** Expanding by the control while scrolled past reveals in place. */
  it('reveals the area in place when the control opens it while the scroll has passed it', () => {
    const { handle, io, onRevealed, onScrolled, scroller, state } = scene();
    /* The reader has scrolled: only then can the area have left. */
    scroller.scrollTop = 300;
    io.report(false);
    onScrolled.mockClear();

    state.expanded = true;
    handle.expandedChanged(true, 'control');
    expect(onRevealed).toHaveBeenLastCalledWith(true);
    expect(handle.revealed()).toBe(true);

    /* The root at 0 brings the area back into view; the report is ignored. */
    io.report(true);
    expect(onScrolled).not.toHaveBeenCalled();
    expect(handle.scrolled()).toBe(true);
    handle.destroy();
  });

  /** A reveal ends on the next scroll, with the reason scroll. */
  it('ends a reveal on the next scroll of more than two pixels', () => {
    const { handle, io, onRevealed, onScrollRequest, scroller, state } = scene();
    /* The reader has scrolled: only then can the area have left. */
    scroller.scrollTop = 300;
    io.report(false);
    state.expanded = true;
    handle.expandedChanged(true, 'control');
    onScrollRequest.mockClear();

    scroller.scrollTop = 301;
    scroller.dispatchEvent(new Event('scroll'));
    expect(onScrollRequest).not.toHaveBeenCalled();

    scroller.scrollTop = 340;
    scroller.dispatchEvent(new Event('scroll'));
    expect(onRevealed).toHaveBeenLastCalledWith(false);
    expect(onScrollRequest).toHaveBeenLastCalledWith(false);
    handle.destroy();
  });

  /** Pinned, the chrome that stays includes the area. */
  it('counts the area into the chrome while pinned or revealed', () => {
    const { handle, scroller, state } = scene();
    state.pinned = true;
    handle.pinnedChanged(true);
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('220px');
    state.pinned = false;
    handle.pinnedChanged(false);
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('100px');
    handle.destroy();
  });

  /** A header taller than six tenths of the scrollport goes to the top instead of revealing. */
  it('scrolls to the top rather than revealing an area taller than the scrollport allows', () => {
    const { area, handle, io, onRevealed, scroller, state } = scene({ scrollerHeight: 150 });
    sized(area, 120);
    scroller.scrollTo = vi.fn();
    /* The reader has scrolled: only then can the area have left. */
    scroller.scrollTop = 300;
    io.report(false);
    state.expanded = true;
    handle.expandedChanged(true, 'control');
    expect(scroller.scrollTo).toHaveBeenCalledWith({ top: 0 });
    expect(onRevealed).not.toHaveBeenCalled();
    handle.destroy();
  });

  /** Under manual collapse no scroll ever moves expanded. */
  /**
   * Scrolled past, revealed by the control, collapsed by the control: the root
   * travels back to its offset and the observer sees the area in on the way.
   * Honored, that report emptied the area, moved the scroll and started a
   * loop of expand and collapse. It is ignored until the area is out again.
   */
  it('ignores the area coming into view while the root travels back after a reveal', () => {
    const { handle, io, onScrollRequest, onScrolled, scroller, state } = scene();
    /* The reader has scrolled: only then can the area have left. */
    scroller.scrollTop = 300;
    io.report(false);
    expect(state.expanded).toBe(false);
    state.expanded = true;
    handle.expandedChanged(true, 'control');
    expect(handle.revealed()).toBe(true);

    state.expanded = false;
    handle.expandedChanged(false, 'control');
    expect(handle.revealed()).toBe(false);
    onScrolled.mockClear();
    onScrollRequest.mockClear();

    io.report(true);
    expect(onScrolled).not.toHaveBeenCalled();
    expect(onScrollRequest).not.toHaveBeenCalled();
    expect(handle.scrolled()).toBe(true);

    /* Out again: the travel is over and the fact is reported as before. */
    io.report(false);
    io.report(true);
    expect(onScrolled).toHaveBeenLastCalledWith(false);
    handle.destroy();
  });

  it('lets a scroll up through the travel decide again', () => {
    const { handle, io, scroller, state } = scene();
    scroller.scrollTop = 400;
    scroller.dispatchEvent(new Event('scroll'));
    io.report(false);
    state.expanded = true;
    handle.expandedChanged(true, 'control');
    state.expanded = false;
    handle.expandedChanged(false, 'control');
    const built = FakeIntersectionObserver.instances.length;

    scroller.scrollTop = 100;
    scroller.dispatchEvent(new Event('scroll'));
    expect(FakeIntersectionObserver.instances.length).toBe(built + 1);
    handle.destroy();
  });

  /**
   * Folded to nothing by the control, the area is a zero-height box on the
   * observer's edge, and a browser reports it out; honored, that set
   * `scrolled` at the top of the page and opened the fold again.
   */
  it('ignores a report on an area with no height, and an "out" while nothing is scrolled', () => {
    const { handle, io, onScrolled, scroller } = scene();
    io.report(false, 0);
    expect(onScrolled).not.toHaveBeenCalled();
    scroller.scrollTop = 0;
    io.report(false);
    expect(onScrolled).not.toHaveBeenCalled();
    scroller.scrollTop = 300;
    io.report(false);
    expect(onScrolled).toHaveBeenLastCalledWith(true);
    expect(handle.scrolled()).toBe(true);
    handle.destroy();
  });

  /**
   * The observer is rebuilt when the title changes height and repeats the
   * fact it knew. Between the control setting `expanded` and the binding
   * telling the engine, that repeat asked the area to close again in Angular.
   */
  it('asks to collapse on the crossing only, never on a repeated out report', () => {
    const { handle, io, onScrollRequest, scroller, state } = scene();
    scroller.scrollTop = 300;
    io.report(false);
    expect(onScrollRequest).toHaveBeenCalledTimes(1);
    /* The control set it, the binding has not told the engine yet. */
    state.expanded = true;
    io.report(false);
    expect(onScrollRequest).toHaveBeenCalledTimes(1);
    handle.expandedChanged(true, 'control');
    expect(handle.revealed()).toBe(true);
    handle.destroy();
  });

  /**
   * Scroll anchoring moves the position by the few pixels the title grew as
   * the reveal began; that is not the reader scrolling, and the reveal holds.
   * A real scroll of more than that, or any scroll later on, ends it.
   */
  it('holds a reveal through the small scroll that anchoring makes as the title grows', () => {
    vi.useFakeTimers();
    try {
      const { handle, io, onRevealed, scroller, state } = scene();
      scroller.scrollTop = 300;
      io.report(false);
      state.expanded = true;
      handle.expandedChanged(true, 'control');
      expect(handle.revealed()).toBe(true);

      scroller.scrollTop = 305;
      scroller.dispatchEvent(new Event('scroll'));
      expect(handle.revealed()).toBe(true);

      scroller.scrollTop = 360;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onRevealed).toHaveBeenLastCalledWith(false);
      handle.destroy();
    } finally {
      vi.useRealTimers();
    }
  });

  /**
   * The control folded the area while the page was scrolled and the reader
   * comes back up: the area folds here rather than re-opening, and as the fold
   * lands the scroll moves up by what the flow lost, before paint, so nothing
   * on screen moves. Before this the fold animated, the content shortened,
   * the observer reported again, and the header flickered all the way up.
   */
  it('folds instantly and compensates the scroll when a control-folded area comes back into view', () => {
    const { area, handle, io, onScrolled, onScrollRequest, scroller, state } = scene();
    scroller.scrollTop = 300;
    io.report(false);
    state.expanded = true;
    handle.expandedChanged(true, 'control');
    state.expanded = false;
    handle.expandedChanged(false, 'control');
    onScrollRequest.mockClear();

    scroller.scrollTop = 150;
    scroller.dispatchEvent(new Event('scroll'));
    (FakeIntersectionObserver.instances.at(-1) as FakeIntersectionObserver).report(true);
    expect(onScrolled).toHaveBeenLastCalledWith(false);
    expect(onScrollRequest).not.toHaveBeenCalled();
    expect(area.style.transitionProperty).toBe('none');

    /* The binding folded the track: the size observer sees the area at nothing. */
    sized(area, 0);
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).callback([], {} as ResizeObserver);
    expect(scroller.scrollTop).toBe(30);
    expect(area.style.transitionProperty).toBe('');
    handle.destroy();
  });

  /**
   * Folded at rest and opened with the page scrolled, the area grew in the
   * flow above the reader, scroll anchoring moved the scroll for it on every
   * frame, and the header slid away for a scroll the reader never made. It
   * takes its room back at once instead, under the title, and opens as an area
   * the scroll went past does.
   */
  it('gives a folded area its room back under the title before it opens in place', () => {
    const { area, handle, onRevealed, onScrolled, root, scroller, state } = scene();
    standAtTop(root, scroller);
    state.expanded = false;
    handle.expandedChanged(false, 'control');
    sized(area, 0);
    scroller.scrollTop = 300;

    state.expanded = true;
    handle.expandedChanged(true, 'control');
    expect(onRevealed).not.toHaveBeenCalled();
    expect(onScrolled).toHaveBeenLastCalledWith(true);
    expect(area.style.transitionProperty).toBe('none');
    expect(scroller.style.overflowAnchor).toBe('none');

    sized(area, 120);
    FakeResizeObserver.instances.at(-1)?.fire();
    expect(scroller.scrollTop).toBe(420);
    expect(root.style.getPropertyValue(COLLAPSE_PROPERTY)).toBe('120px');
    expect(onRevealed).toHaveBeenLastCalledWith(true);
    expect(area.style.transitionProperty).toBe('');
    expect(root.style.transitionProperty).toBe('');
    expect(scroller.style.overflowAnchor).toBe('');
    handle.destroy();
  });

  /**
   * A quarter of the area is under the title: a quarter of what the fold takes
   * is given back to the scroll, so the part in sight folds at one pace. Given
   * back whole, all of it went in one frame.
   */
  it('folds an area half under the title in proportion, and opens it back the same way', () => {
    const { area, handle, onScrolled, root, scroller, state } = scene();
    const io = () => FakeIntersectionObserver.instances.at(-1) as FakeIntersectionObserver;
    const sizes = FakeResizeObserver.instances.at(-1) as FakeResizeObserver;
    const fold = (height: number) => {
      sized(area, height);
      sizes.fire();

      return scroller.scrollTop;
    };
    standAtTop(root, scroller, false);
    scroller.scrollTop = 30;
    state.expanded = false;
    handle.expandedChanged(false, 'control');
    expect(area.style.transitionProperty).toBe('');

    expect([fold(80), fold(40)]).toEqual([20, 10]);
    /* The last pixels are under the title: a report of them drew the area whole again for a frame. */
    io().report(false);
    expect(onScrolled).not.toHaveBeenCalled();

    state.expanded = true;
    handle.expandedChanged(true, 'control');
    expect([fold(80), fold(120)]).toEqual([20, 30]);

    state.expanded = false;
    handle.expandedChanged(false, 'control');
    expect(fold(0)).toBe(0);
    expect(scroller.style.overflowAnchor).toBe('');
    handle.destroy();
  });

  /**
   * Scrolling up keeps a reveal; once the root leaves the scroller's edge the
   * area is where it would be anyway and the reveal ends without a move.
   */
  it('keeps a reveal on a scroll up, and lets it go once the root is off the edge', () => {
    const { handle, io, onRevealed, onScrolled, root, scroller, state } = scene();
    scroller.scrollTop = 300;
    io.report(false);
    state.expanded = true;
    handle.expandedChanged(true, 'control');
    /* Stuck: the root sits on the scroller's edge while the reveal holds. */
    const rect = vi
      .spyOn(root, 'getBoundingClientRect')
      .mockImplementation(() => ({ top: 0 }) as DOMRect);
    vi.spyOn(scroller, 'getBoundingClientRect').mockImplementation(() => ({ top: 0 }) as DOMRect);

    scroller.scrollTop = 200;
    scroller.dispatchEvent(new Event('scroll'));
    expect(handle.revealed()).toBe(true);

    /* Above its natural top the root leaves the edge. */
    rect.mockImplementation(() => ({ top: 40 }) as DOMRect);
    scroller.scrollTop = 100;
    scroller.dispatchEvent(new Event('scroll'));
    expect(onRevealed).toHaveBeenLastCalledWith(false);
    expect(onScrolled).toHaveBeenLastCalledWith(false);
    expect(state.expanded).toBe(true);
    handle.destroy();
  });

  /**
   * Too much of the screen to hold: on a phone a pinned header took nearly
   * the whole height. The fact is written, and a held header is let go.
   */
  it('says the header is tall when it would take most of the scrollport, and lets a held one go', () => {
    const onTall = vi.fn();
    const onPinRequest = vi.fn();
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 400 });
    const root = document.createElement('header');
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1024 });
    const title = sized(document.createElement('div'), 80);
    const area = sized(document.createElement('div'), 120);
    root.append(title, area);
    scroller.append(root);
    document.body.append(scroller);
    const state: StickyHeaderState = { expanded: true, pinned: true, collapse: 'scroll' };
    const handle = createStickyHeader({
      root,
      area: () => area,
      chrome: () => [title],
      state: () => state,
      onScrolled: vi.fn(),
      onRevealed: vi.fn(),
      onScrollRequest: vi.fn(),
      onTall,
      onPinRequest,
    });
    /* 200 of 400: held. */
    expect(handle.tall()).toBe(false);
    expect(onPinRequest).not.toHaveBeenCalled();

    /* The area grows past six tenths of the scrollport. */
    sized(area, 200);
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).callback([], {} as ResizeObserver);
    expect(onTall).toHaveBeenLastCalledWith(true);
    expect(onPinRequest).toHaveBeenLastCalledWith(false);

    /* A phone's width says the same whatever the height. */
    state.pinned = false;
    sized(area, 40);
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 390 });
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).callback([], {} as ResizeObserver);
    expect(handle.tall()).toBe(true);
    handle.destroy();
  });

  /**
   * Started inside the binding's mount, the engine read the boxes of a page
   * just committed and forced a synchronous layout of it. The first
   * measurement waits for the size observer's first report.
   */
  it('reads no box before the size observer first reports', () => {
    const rects = vi.spyOn(Element.prototype, 'getBoundingClientRect');
    const heights = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get');
    const offsets = vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get');
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    const root = document.createElement('header');
    const area = document.createElement('div');
    root.append(area);
    scroller.append(root);
    document.body.append(scroller);
    const state: StickyHeaderState = { expanded: true, pinned: false, collapse: 'scroll' };
    const handle = createStickyHeader({
      root,
      area: () => area,
      chrome: () => [],
      state: () => state,
      onScrolled: vi.fn(),
      onRevealed: vi.fn(),
      onScrollRequest: vi.fn(),
    });
    handle.refresh();
    handle.expandedChanged(true, 'programmatic');
    expect(rects).not.toHaveBeenCalled();
    expect(heights).not.toHaveBeenCalled();
    expect(offsets).not.toHaveBeenCalled();
    expect(FakeIntersectionObserver.instances).toHaveLength(0);

    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).fire();
    expect(FakeIntersectionObserver.instances).toHaveLength(1);
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('0px');
    handle.destroy();
    rects.mockRestore();
    heights.mockRestore();
    offsets.mockRestore();
  });

  it('attaches no intersection observer under manual collapse', () => {
    FakeIntersectionObserver.instances = [];
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    const root = document.createElement('header');
    const area = sized(document.createElement('div'), 80);
    root.append(area);
    scroller.append(root);
    document.body.append(scroller);
    const handle = createStickyHeader({
      root,
      area: () => area,
      chrome: () => [],
      state: () => ({ expanded: true, pinned: false, collapse: 'manual' }),
      onScrolled: vi.fn(),
      onRevealed: vi.fn(),
      onScrollRequest: vi.fn(),
    });
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).fire();
    expect(FakeIntersectionObserver.instances).toHaveLength(0);
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('80px');
    handle.destroy();
  });

  it('republishes when a chrome part changes height', () => {
    const { handle, scroller, title } = scene();
    sized(title, 90);
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).fire();
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('130px');
    handle.destroy();
  });
  it('holds the header from the compact size class up, and lets it go below it', () => {
    const onTall = vi.fn();
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'clientHeight', { configurable: true, value: 800 });
    const root = document.createElement('header');
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: COMPACT_BELOW });
    const area = sized(document.createElement('div'), 40);
    root.append(area);
    scroller.append(root);
    document.body.append(scroller);
    const handle = createStickyHeader({
      root,
      area: () => area,
      chrome: () => [],
      state: () => ({ expanded: true, pinned: false, collapse: 'scroll' }),
      onScrolled: vi.fn(),
      onRevealed: vi.fn(),
      onScrollRequest: vi.fn(),
      onTall,
    });
    expect(handle.tall()).toBe(false);

    Object.defineProperty(window, 'innerWidth', { configurable: true, value: COMPACT_BELOW - 1 });
    (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).fire();
    expect(onTall).toHaveBeenLastCalledWith(true);
    handle.destroy();
  });

  describe('stuck', () => {
    function at(element: HTMLElement, top: number) {
      vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => ({ top }) as DOMRect);
    }

    /**
     * Content passes under the chrome once the title area holds at its sticky
     * offset with the scroll past its rest position: what a variant with
     * no ground of its own reads to paint one.
     */
    it('reports the title area held at the top, and lets it go back at rest', () => {
      const { handle, onStuck, scroller, title } = scene();
      at(scroller, 0);
      at(title, 0);
      scroller.scrollTop = 50;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).toHaveBeenLastCalledWith(true);

      scroller.scrollTop = 0;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).toHaveBeenLastCalledWith(false);
      handle.destroy();
    });

    it('does not report a title area that has not reached its offset yet', () => {
      const { handle, onStuck, root, scroller, title } = scene();
      at(scroller, 0);
      at(root, 80);
      at(title, 80);
      scroller.scrollTop = 50;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).not.toHaveBeenCalledWith(true);
      handle.destroy();
    });

    /** A floating header holds its title area an inset below the scroller's edge. */
    it('measures the hold against the title area’s own offset, and counts it into the sticky top', () => {
      const { handle, onStuck, root, scroller, title } = scene();
      title.style.top = '12px';
      handle.refresh();
      /* The root is still travelling: only the title area can be held. */
      at(root, 30);
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('112px');

      at(scroller, 0);
      at(title, 0);
      scroller.scrollTop = 50;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).not.toHaveBeenCalledWith(true);

      at(title, 12);
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).toHaveBeenLastCalledWith(true);
      handle.destroy();
    });

    /**
     * A floating header takes its inset once stuck: flush with the edge at
     * rest, it would otherwise sit an inset over the content under it. The
     * offset moves with the fact, so the sticky top is published again.
     */
    it('publishes the sticky top again when the fact moves the title area’s offset', () => {
      const { handle, onStuck, scroller, title } = scene();
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('100px');
      at(scroller, 0);
      /* Held, the title area stands at whatever offset it is given. */
      vi.spyOn(title, 'getBoundingClientRect').mockImplementation(
        () => ({ top: Number.parseFloat(title.style.top) || 0 }) as DOMRect,
      );
      onStuck.mockImplementation((stuck: boolean) => {
        title.style.top = stuck ? '12px' : '0px';
      });
      scroller.scrollTop = 50;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).toHaveBeenLastCalledWith(true);
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('112px');
      handle.destroy();
    });

    /**
     * A floating root has a border all round: stuck at its offset, its title
     * area stands a border below it, short of its own offset by a pixel.
     */
    it('reports the root held at its offset when the title area stands a border below', () => {
      const { handle, onStuck, root, scroller, title } = scene();
      at(scroller, 0);
      at(root, 0);
      at(title, 1);
      scroller.scrollTop = 200;
      scroller.dispatchEvent(new Event('scroll'));
      expect(onStuck).toHaveBeenLastCalledWith(true);
      handle.destroy();
    });

    /** The inset is reached through a transition: its end publishes the sticky top again. */
    it('publishes the sticky top again when a transition in the root ends', () => {
      const { handle, scroller, title } = scene();
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('100px');
      title.style.top = '8px';
      title.dispatchEvent(new Event('transitionend', { bubbles: true }));
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('108px');
      handle.destroy();
    });

    it('reports the root stuck at its own offset, an inset below the edge', () => {
      const { handle, root, scroller } = scene();
      root.style.top = '12px';
      at(scroller, 0);
      at(root, 12);
      scroller.scrollTop = 50;
      expect(handle.stuck()).toBe(true);
      at(root, 0);
      expect(handle.stuck()).toBe(false);
      handle.destroy();
    });
  });

  describe('contained', () => {
    function scrollTo(element: HTMLElement, top: number) {
      element.scrollTop = top;
      element.dispatchEvent(new Event('scroll'));
    }

    /**
     * A filled page does not scroll: its list does. The header's own scroller
     * never moves, so the list moving down past a few pixels is what snaps the
     * area shut, and the list back at its top is what opens it.
     */
    it('collapses when a list inside scrolls down past the threshold, and re-opens at its top', () => {
      const { handle, list, onScrollRequest, state } = scene({ contained: (body) => body });

      scrollTo(list, CONTAINED_COLLAPSE_AT);
      expect(onScrollRequest).not.toHaveBeenCalled();

      scrollTo(list, 40);
      expect(onScrollRequest).toHaveBeenLastCalledWith(false);
      expect(state.expanded).toBe(false);

      /* Up, but not at the top yet: the area stays shut. */
      scrollTo(list, 20);
      expect(onScrollRequest).toHaveBeenCalledTimes(1);

      scrollTo(list, 0);
      expect(onScrollRequest).toHaveBeenLastCalledWith(true);
      expect(state.expanded).toBe(true);
      handle.destroy();
    });

    it('ignores a scroll outside the contained element, and the header’s own scroller', () => {
      const outside = document.createElement('div');
      document.body.append(outside);
      const { handle, onScrollRequest, scroller } = scene({ contained: () => document.body });

      scrollTo(scroller, 300);
      expect(onScrollRequest).not.toHaveBeenCalled();
      handle.destroy();

      const other = scene({ contained: (body) => body });
      scrollTo(outside, 300);
      expect(other.onScrollRequest).not.toHaveBeenCalled();
      other.handle.destroy();
    });

    /**
     * A grid scrolled sideways fires `scroll` with its `scrollTop` where it was,
     * often at 0. Read as a return to the top, that re-opened the area the
     * reader had just scrolled shut.
     */
    it('ignores a scroll that leaves the block position where it was', () => {
      const { handle, list, onScrollRequest } = scene({ contained: (body) => body });
      const grid = document.createElement('div');
      list.after(grid);

      scrollTo(list, 40);
      expect(onScrollRequest).toHaveBeenCalledTimes(1);

      list.dispatchEvent(new Event('scroll'));
      grid.scrollLeft = 120;
      grid.dispatchEvent(new Event('scroll'));
      expect(onScrollRequest).toHaveBeenCalledTimes(1);
      handle.destroy();
    });

    it('never re-opens an area the control collapsed, nor one it re-opened and collapsed again', () => {
      const { handle, list, onScrollRequest, state } = scene({ contained: (body) => body });
      state.expanded = false;
      handle.expandedChanged(false, 'control');
      scrollTo(list, 40);
      scrollTo(list, 0);
      expect(onScrollRequest).not.toHaveBeenCalled();

      state.expanded = true;
      handle.expandedChanged(true, 'control');
      scrollTo(list, 40);
      expect(onScrollRequest).toHaveBeenLastCalledWith(false);
      state.expanded = true;
      handle.expandedChanged(true, 'control');
      state.expanded = false;
      handle.expandedChanged(false, 'programmatic');
      onScrollRequest.mockClear();
      scrollTo(list, 0);
      expect(onScrollRequest).not.toHaveBeenCalled();
      handle.destroy();
    });

    it('leaves a pinned header, and one under manual collapse, alone', () => {
      const pinned = scene({ contained: (body) => body });
      pinned.state.pinned = true;
      scrollTo(pinned.list, 40);
      expect(pinned.onScrollRequest).not.toHaveBeenCalled();
      pinned.handle.destroy();
      document.body.innerHTML = '';

      const manual = scene({ contained: (body) => body });
      manual.state.collapse = 'manual';
      scrollTo(manual.list, 40);
      expect(manual.onScrollRequest).not.toHaveBeenCalled();
      manual.handle.destroy();
    });

    it('stops listening once destroyed', () => {
      const { handle, list, onScrollRequest } = scene({ contained: (body) => body });
      handle.destroy();
      scrollTo(list, 40);
      expect(onScrollRequest).not.toHaveBeenCalled();
    });

    function clientHeight(element: HTMLElement, value: number) {
      Object.defineProperty(element, 'clientHeight', { configurable: true, value });
    }

    /**
     * Only the body's principal scroller moves the header. A note typed into
     * a textarea, or a short scroll area beside the list, scrolling down past
     * sixteen pixels snapped the area shut while the list the reader was
     * reading had not moved.
     */
    it('ignores a form control scrolling, however tall it is', () => {
      const { handle, list, onScrollRequest } = scene({ contained: (body) => body });
      const body = list.parentElement as HTMLElement;
      clientHeight(body, 500);
      for (const tag of ['textarea', 'input', 'select'] as const) {
        const control = document.createElement(tag);
        clientHeight(control, 400);
        body.append(control);
        scrollTo(control, 40);
      }
      const editable = document.createElement('div');
      editable.setAttribute('contenteditable', '');
      clientHeight(editable, 400);
      body.append(editable);
      scrollTo(editable, 40);
      expect(onScrollRequest).not.toHaveBeenCalled();
      handle.destroy();
    });

    it('ignores a scroller shorter than half the contained element, and follows one that is not', () => {
      const { handle, list, onScrollRequest, state } = scene({ contained: (body) => body });
      const body = list.parentElement as HTMLElement;
      clientHeight(body, 500);
      const aside = document.createElement('div');
      clientHeight(aside, 500 * PRINCIPAL_SCROLL_FRACTION - 1);
      body.append(aside);
      scrollTo(aside, 40);
      expect(onScrollRequest).not.toHaveBeenCalled();

      /* The rows of a grid: half the body or more. */
      clientHeight(list, 500 * PRINCIPAL_SCROLL_FRACTION);
      scrollTo(list, 40);
      expect(onScrollRequest).toHaveBeenLastCalledWith(false);
      expect(state.expanded).toBe(false);

      /* The short one back at its top does not re-open what the list shut. */
      scrollTo(aside, 0);
      expect(onScrollRequest).toHaveBeenCalledTimes(1);
      scrollTo(list, 0);
      expect(onScrollRequest).toHaveBeenLastCalledWith(true);
      handle.destroy();
    });

    /**
     * Collapsed, a header of a title alone hides nothing: the title only steps
     * down a size and every pane under it moves. In a split inbox that was
     * each scroll of the queue, the thread or the context resizing the panes.
     */
    it('leaves a header with no header area expanded, whatever the list scrolls', () => {
      const { handle, list, onScrollRequest, state } = scene({
        contained: (body) => body,
        withArea: false,
      });
      scrollTo(list, 400);
      expect(onScrollRequest).not.toHaveBeenCalled();
      expect(state.expanded).toBe(true);
      handle.destroy();
    });
  });

  /**
   * A scroller with padding holds what sticks at its padding edge, so a
   * header at an offset of 0 stopped that far below the scroller's edge and
   * the content passed through the gap above it. The padding is published,
   * the stylesheet subtracts it, and the offset for what sticks under the
   * chrome is measured from the same padding edge.
   */
  /**
   * The area slides under the title area as the page scrolls. A title area
   * that painted a ground of its own to hide it doubled the root's ground
   * wherever both had alpha, and the title read a shade apart from the tabs.
   * The part the title covers is clipped instead, so one ground serves all.
   */
  it('clips the part of the area the title area covers, and nothing once it is clear', () => {
    const { area, handle, scroller, title } = scene();
    const tops = { title: 0, area: 60 };
    vi.spyOn(title, 'getBoundingClientRect').mockImplementation(
      () => ({ top: tops.title, bottom: tops.title + 60 }) as DOMRect,
    );
    vi.spyOn(area, 'getBoundingClientRect').mockImplementation(
      () => ({ top: tops.area, bottom: tops.area + 120 }) as DOMRect,
    );

    tops.area = 20;
    scroller.scrollTop = 40;
    scroller.dispatchEvent(new Event('scroll'));

    expect(area.style.getPropertyValue(AREA_CLIP_PROPERTY)).toBe('inset(40px -100vmax -100vmax)');

    tops.area = -100;
    scroller.scrollTop = 200;
    scroller.dispatchEvent(new Event('scroll'));

    expect(area.style.getPropertyValue(AREA_CLIP_PROPERTY)).toBe('inset(120px -100vmax -100vmax)');

    tops.area = 60;
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll'));

    expect(area.style.getPropertyValue(AREA_CLIP_PROPERTY)).toBe('');
    handle.destroy();
  });

  it('sticks flush with the edge of a scroller that has padding', () => {
    const { handle, root, scroller, title } = scene();
    scroller.style.paddingTop = '32px';
    /* What the stylesheet does with the published padding. */
    title.style.top = '-32px';

    handle.refresh();

    expect(root.style.getPropertyValue(SCROLL_PADDING_PROPERTY)).toBe('32px');
    expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('68px');
    handle.destroy();
  });

  /**
   * Below the compact size class nothing sticks: the root is in the flow and
   * scrolls away with the page, so there is nothing to collapse, reveal or
   * stop under. On a phone a record's header and tabs took 40 per cent of
   * the screen for the whole scroll with nothing to condense.
   */
  describe('compact', () => {
    function compactScene(width: number, contained = false, elastic?: boolean) {
      const built = scene(contained ? { contained: (body) => body } : {});
      const observersBefore = FakeIntersectionObserver.instances.length;
      const onCompact = vi.fn();
      built.handle.destroy();
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: width });
      const onScrollRequest = vi.fn((expanded: boolean) => {
        built.state.expanded = expanded;
        handle.expandedChanged(expanded, 'scroll');
      });
      const onRevealed = vi.fn();
      const handle = createStickyHeader({
        root: built.root,
        area: () => built.area,
        chrome: () => [built.title],
        state: () => built.state,
        onScrolled: vi.fn(),
        onRevealed,
        onScrollRequest,
        onCompact,
        ...(contained ? { contained: () => built.list.parentElement as HTMLElement } : {}),
        ...(elastic === undefined ? {} : { elastic: () => elastic }),
      });
      const resize = () => (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).fire();
      resize();
      const observers = () => FakeIntersectionObserver.instances.length - observersBefore;
      return { ...built, handle, observers, onCompact, onRevealed, onScrollRequest, resize };
    }

    it('says so below the width, observes no scroll and leaves no sticky offset', () => {
      const { handle, observers, onCompact, scroller } = compactScene(COMPACT_BELOW - 1);
      expect(handle.compact()).toBe(true);
      expect(onCompact).toHaveBeenLastCalledWith(true);
      expect(observers()).toBe(0);
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('0px');
      handle.destroy();
    });

    /**
     * The class is a phone's. A detail panel scrolling itself as a pane beside
     * a list is narrower than it in a frame of 1 440 pixels, and its header
     * went out of `sticky` and scrolled away with the record.
     */
    it('is not compact for a narrow header in a wide frame', () => {
      const { handle, onCompact, root } = compactScene(1440);
      Object.defineProperty(root, 'clientWidth', { configurable: true, value: 420 });
      (FakeResizeObserver.instances.at(-1) as FakeResizeObserver).fire();
      expect(handle.compact()).toBe(false);
      expect(onCompact).not.toHaveBeenCalledWith(true);
      handle.destroy();
    });

    it('is not compact from the width up', () => {
      const { handle, onCompact, scroller } = compactScene(COMPACT_BELOW);
      expect(handle.compact()).toBe(false);
      expect(onCompact).not.toHaveBeenCalled();
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('60px');
      handle.destroy();
    });

    it('ignores a contained scroll, and opens in the flow rather than revealing', () => {
      const { handle, list, onRevealed, onScrollRequest, scroller, state } = compactScene(
        390,
        true,
      );
      list.scrollTop = 40;
      list.dispatchEvent(new Event('scroll'));
      expect(onScrollRequest).not.toHaveBeenCalled();

      scroller.scrollTop = 300;
      state.expanded = false;
      handle.expandedChanged(false, 'control');
      state.expanded = true;
      handle.expandedChanged(true, 'control');
      expect(onRevealed).not.toHaveBeenCalled();
      expect(handle.revealed()).toBe(false);
      handle.destroy();
    });

    it('opens an area the scroll shut when the header turns compact, and observes again above it', () => {
      const width = { value: 1024 };
      const { handle, onCompact, onScrollRequest, resize, scroller, state } = compactScene(1024);
      Object.defineProperty(window, 'innerWidth', { configurable: true, get: () => width.value });

      scroller.scrollTop = 300;
      (FakeIntersectionObserver.instances.at(-1) as FakeIntersectionObserver).report(false);
      expect(state.expanded).toBe(false);

      width.value = 390;
      resize();
      expect(onCompact).toHaveBeenLastCalledWith(true);
      expect(onScrollRequest).toHaveBeenLastCalledWith(true);
      expect(state.expanded).toBe(true);
      expect(handle.scrolled()).toBe(false);

      const built = FakeIntersectionObserver.instances.length;
      width.value = 1024;
      resize();
      expect(onCompact).toHaveBeenLastCalledWith(false);
      expect(FakeIntersectionObserver.instances.length).toBe(built + 1);
      handle.destroy();
    });

    it('leaves an area the control shut as it is when the header turns compact', () => {
      const width = { value: 1024 };
      const { handle, onScrollRequest, resize, state } = compactScene(1024);
      Object.defineProperty(window, 'innerWidth', { configurable: true, get: () => width.value });
      state.expanded = false;
      handle.expandedChanged(false, 'control');
      width.value = 390;
      resize();
      expect(onScrollRequest).not.toHaveBeenCalled();
      expect(state.expanded).toBe(false);
      handle.destroy();
    });

    /**
     * Elastic, a phone holds the header: the area collapses by scroll as it
     * does wider, and the stuck header slides out while the reader scrolls
     * down, so the 40 per cent it took comes back to the content.
     */
    it('holds an elastic header below the width: observes the area and publishes the offset', () => {
      const { handle, observers, onCompact, scroller } = compactScene(390, false, true);

      expect(handle.compact()).toBe(true);
      expect(onCompact).toHaveBeenLastCalledWith(true);
      expect(observers()).toBe(1);
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('60px');
      handle.destroy();
    });

    it('slides an elastic header out on the way down, with what sticks under it at the edge', () => {
      const { handle, root, scroller } = compactScene(390, false, true);
      Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 5000 });
      drawSlide(root, scroller);
      const section = document.createElement('div');
      section.style.cssText = 'position: sticky; top: 60px';
      scroller.append(section);
      const published = vi.spyOn(scroller.style, 'setProperty');

      for (const top of [20, 40, 80]) {
        scroller.scrollTop = top;
        scroller.dispatchEvent(new Event('scroll'));

        expect(section.style.top).toBe('0px');
      }

      expect(root.style.getPropertyValue(SHIFT_PROPERTY)).toBe('60px');
      expect(handle.concealed()).toBe(true);
      expect(handle.stuck()).toBe(true);

      scroller.scrollTop = 20;
      scroller.dispatchEvent(new Event('scroll'));

      expect(root.style.getPropertyValue(SHIFT_PROPERTY)).toBe('');
      expect(section.style.top).toBe('60px');
      /* The inherited property is what recalculates the whole page: a slide never writes it. */
      expect(published).not.toHaveBeenCalled();
      expect(scroller.style.getPropertyValue(STICKY_TOP_PROPERTY)).toBe('60px');
      handle.destroy();
    });

    it('takes in a section that arrived while the header was away, once the scroll rests', () => {
      vi.useFakeTimers();
      const { handle, root, scroller } = compactScene(390, false, true);
      Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 5000 });
      drawSlide(root, scroller);
      scroller.scrollTop = 200;
      scroller.dispatchEvent(new Event('scroll'));
      const section = document.createElement('div');
      section.style.cssText = 'position: sticky; top: 60px';
      scroller.append(section);

      vi.advanceTimersByTime(SCROLL_IDLE);

      expect(section.style.top).toBe('0px');

      handle.destroy();

      expect(section.style.top).toBe('60px');
      vi.useRealTimers();
    });

    /**
     * The title follows the scroll down to its smaller size, and the header
     * keeps its height: shorter, scroll anchoring pulled the scroll back to 0
     * and a slow drag never left the top.
     */
    it('steps the title down with the scroll, at the height the title area has at rest', () => {
      const { handle, resize, root, scroller, title } = compactScene(1024, false, true);
      const step = () => root.style.getPropertyValue(TITLE_STEP_PROPERTY);
      const rest = () => root.style.getPropertyValue(REST_SIZE_PROPERTY);
      const scrollTo = (top: number) => {
        scroller.scrollTop = top;
        scroller.dispatchEvent(new Event('scroll'));
      };
      /* As laid out: a title that stepped down takes less, unless it is held. */
      let whole = 60.5;
      vi.spyOn(title, 'getBoundingClientRect').mockImplementation(
        () => ({ top: 0, bottom: 0, height: step() === '' ? whole : 40 }) as DOMRect,
      );
      resize();
      expect([step(), rest()]).toEqual(['', '']);

      scrollTo(TITLE_DISTANCE / 4);
      expect([step(), rest()]).toEqual(['0.250', '60.5px']);

      scrollTo(TITLE_DISTANCE * 3);
      expect([step(), rest()]).toEqual(['1.000', '60.5px']);

      /* Another width wraps the title anew. */
      whole = 84;
      Object.defineProperty(root, 'clientWidth', { configurable: true, value: 700 });
      resize();
      expect([step(), rest()]).toEqual(['1.000', '84px']);

      scrollTo(0);
      expect([step(), rest()]).toEqual(['', '']);

      scrollTo(TITLE_DISTANCE);
      handle.destroy();
      expect([step(), rest()]).toEqual(['', '']);
    });

    /** The scroll the engine makes for the area's room is not one the reader made. */
    it('stays whole while a folded area takes its room back', () => {
      const { area, handle, onRevealed, resize, root, scroller, state } = compactScene(
        390,
        false,
        true,
      );
      Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 5000 });
      drawSlide(root, scroller);
      state.expanded = false;
      sized(area, 0);
      resize();
      scroller.scrollTop = 300;
      scroller.dispatchEvent(new Event('scroll'));
      scroller.scrollTop = 200;
      scroller.dispatchEvent(new Event('scroll'));
      expect(root.style.getPropertyValue(SHIFT_PROPERTY)).toBe('');

      state.expanded = true;
      handle.expandedChanged(true, 'control');
      sized(area, 120);
      resize();
      scroller.dispatchEvent(new Event('scroll'));

      expect(scroller.scrollTop).toBe(320);
      expect(root.style.getPropertyValue(SHIFT_PROPERTY)).toBe('');
      expect(onRevealed).toHaveBeenLastCalledWith(true);
      handle.destroy();
    });

    it('leaves the title of a header that is not elastic alone', () => {
      const { handle, root, scroller } = compactScene(1024);

      scroller.scrollTop = TITLE_DISTANCE;
      scroller.dispatchEvent(new Event('scroll'));

      expect(root.style.getPropertyValue(TITLE_STEP_PROPERTY)).toBe('');
      handle.destroy();
    });

    it('brings a header pinned while it was out back whole', () => {
      const { handle, root, scroller, state } = compactScene(1024, false, true);
      Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 5000 });
      drawSlide(root, scroller);
      scroller.scrollTop = 200;
      scroller.dispatchEvent(new Event('scroll'));
      expect(handle.concealed()).toBe(true);

      state.pinned = true;
      handle.pinnedChanged(true);

      expect(root.style.getPropertyValue(SHIFT_PROPERTY)).toBe('');
      expect(handle.concealed()).toBe(false);
      handle.destroy();
    });

    it('does not slide a compact header that is not elastic', () => {
      const { handle, root, scroller } = compactScene(390, false, false);
      Object.defineProperty(scroller, 'scrollHeight', { configurable: true, value: 5000 });

      scroller.scrollTop = 80;
      scroller.dispatchEvent(new Event('scroll'));

      expect(root.style.getPropertyValue(SHIFT_PROPERTY)).toBe('');
      expect(handle.concealed()).toBe(false);
      handle.destroy();
    });
  });
});
