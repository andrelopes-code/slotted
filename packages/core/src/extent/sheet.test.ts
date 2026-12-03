import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { attachContentSheet, attachSheet } from './sheet';
import type { Sheet, SheetOptions } from './sheet';

/**
 * jsdom lays nothing out and scrolls nothing: the layer is given 800 pixels of
 * height and the panel's content its own, and a scroll that comes to rest is a
 * `scroll` followed by a `scrollend`.
 */
describe('attachSheet', () => {
  let layer: HTMLElement;
  let panel: HTMLElement;
  let scroll: Sheet | null = null;
  let panelHeight = 400;

  beforeEach(() => {
    layer = document.createElement('div');
    panel = document.createElement('div');
    /* The content's end is read off the panel's parts: one part, as tall as the content. */
    const part = document.createElement('div');
    panel.append(part);
    layer.append(panel);
    document.body.append(layer);
    Object.defineProperty(layer, 'clientHeight', { configurable: true, get: () => 800 });
    Object.defineProperty(part, 'offsetHeight', { configurable: true, get: () => panelHeight });
    panelHeight = 400;
  });

  afterEach(() => {
    scroll?.destroy();
    scroll = null;
    layer.remove();
  });

  const attach = (options: Partial<SheetOptions> = {}) => {
    const onSettle = vi.fn();
    scroll = attachSheet(layer, panel, {
      content: () => true,
      dismissible: () => true,
      onSettle,
      reserve: '0px',
      snapPoints: () => [],
      step: '0px',
      ...options,
    });
    return { onSettle, scroll };
  };

  const settleAt = (top: number) => {
    layer.scrollTop = top;
    layer.dispatchEvent(new Event('scroll'));
    layer.dispatchEvent(new Event('scrollend'));
  };

  const stops = () =>
    [...layer.querySelectorAll<HTMLElement>('[data-part="stop"]')].map(
      (stop) => stop.style.insetBlockStart,
    );

  it('lays out the close and each stop as a snap point, and the panel at the highest', () => {
    const { scroll } = attach({ content: () => false, snapPoints: () => [0.5, 0.9] });
    scroll.layout(0.5);
    expect(stops()).toEqual(['0px', '400px', '720px']);
    expect(panel.style.getPropertyValue('--slotted-sheet-height')).toBe('720px');
    expect(layer.scrollTop).toBe(400);
  });

  it('rests a content sheet at its content, and adds no close when it cannot be dismissed', () => {
    const { scroll } = attach({ dismissible: () => false });
    scroll.layout(0.5);
    /* The floor is folded into the spacer: the lowest stop is the scroll's own edge. */
    expect(layer.style.getPropertyValue('--slotted-sheet-base')).toBe('400px');
    expect(stops()).toEqual(['0px']);
    expect(layer.scrollTop).toBe(0);
    expect(scroll.rest()).toBe(0.5);
    expect(scroll.at()).toBe(0.5);
  });

  /* A binding that renders a part through a host element of its own draws that host as
     `display: contents`: its box is its children's, and its own height reads 0. */
  it('measures the parts a contents host holds by their own heights', () => {
    const host = document.createElement('div');
    host.style.display = 'contents';
    const crumbs = document.createElement('nav');
    const tree = document.createElement('div');
    host.append(crumbs, tree);
    panel.append(host);
    Object.defineProperty(crumbs, 'offsetHeight', { configurable: true, get: () => 20 });
    Object.defineProperty(tree, 'offsetHeight', { configurable: true, get: () => 80 });

    const { scroll } = attach();
    scroll.layout(0.5);

    expect(scroll.rest()).toBe(500 / 800);
  });

  it('writes the height of the header it sticks parts under, rounded down', () => {
    const header = document.createElement('div');
    header.setAttribute('data-part', 'header');
    panel.prepend(header);
    vi.spyOn(header, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 390, 98.9));

    const { scroll } = attach();
    scroll.layout(0.5);

    const head = Number.parseFloat(panel.style.getPropertyValue('--slotted-sheet-head'));

    expect(head).toBeLessThanOrEqual(98.9);
    expect(head).toBe(98);
  });

  it('takes the floor away for a close the family asks for, so the sheet can leave', () => {
    const { scroll } = attach({ dismissible: () => false });
    scroll.layout(0.5);

    scroll.scrollTo(0, false);

    expect(layer.style.getPropertyValue('--slotted-sheet-base')).toBe('');
    expect(layer.scrollTop).toBe(0);
    expect(scroll.at()).toBe(0);
  });

  it('makes the top of the screen a stop for content taller than the layer', () => {
    panelHeight = 2000;
    const { scroll } = attach();
    scroll.layout(1);
    expect(layer.hasAttribute('data-sheet-scrolls')).toBe(true);
    expect(stops().at(-1)).toBe('800px');
  });

  it.each([
    [true, ['0px', '700px', '800px']],
    [false, ['0px', '700px']],
  ])(
    'rests content taller than the layer a strip short of the top, expanding: %s',
    (expand, laid) => {
      panelHeight = 2000;
      /* The reserve's probe measures the length it is given. */
      const probe = vi
        .spyOn(HTMLElement.prototype, 'offsetHeight', 'get')
        .mockImplementation(function (this: HTMLElement) {
          return this.style.blockSize.endsWith('px') ? Number.parseFloat(this.style.blockSize) : 0;
        });
      const part = panel.firstElementChild as HTMLElement;
      part.style.blockSize = `${String(panelHeight)}px`;
      const { scroll } = attach({ expand: () => expand, reserve: '100px' });
      scroll.layout(0.875);

      expect(stops()).toEqual(laid);
      expect(scroll.rest()).toBe(0.875);

      probe.mockRestore();
    },
  );

  it('reads a scroll at rest out of sight as the close, and one on a stop as that stop', () => {
    const { onSettle, scroll } = attach({ content: () => false, snapPoints: () => [0.5, 0.9] });
    scroll.layout(0.5);
    settleAt(720);
    expect(onSettle).toHaveBeenLastCalledWith(0.9);
    settleAt(0);
    expect(onSettle).toHaveBeenLastCalledWith('close');
  });

  it('reads no close at the bottom an opening starts from', () => {
    const { onSettle, scroll } = attach();
    /* jsdom has no scrollTo: the opening arrives at once, and the start is behind it. */
    Object.defineProperty(layer, 'scrollTo', { configurable: true, value: () => undefined });
    scroll.enter(0.5);
    settleAt(0);
    expect(onSettle).not.toHaveBeenCalled();
    settleAt(400);
    expect(onSettle).toHaveBeenLastCalledWith(0.5);
  });

  it('reads content past the top with no snap, and folds the spacer once no finger is down', () => {
    panelHeight = 2000;
    const { scroll } = attach();
    scroll.layout(1);
    settleAt(1200);
    expect(layer.hasAttribute('data-sheet-content')).toBe(true);
    expect(layer.hasAttribute('data-sheet-anchored')).toBe(true);
    /* The fold moved what scrolls up by the layer's height, and nothing on screen. */
    expect(layer.scrollTop).toBe(400);
    expect(scroll.at()).toBe(1);
  });

  it('unfolds the spacer under a finger, so a pull from the top of the content moves the sheet', () => {
    panelHeight = 2000;
    const { scroll } = attach();
    scroll.layout(1);
    settleAt(1200);
    const touch = new Event('touchstart', { bubbles: true });
    Object.defineProperty(touch, 'touches', { value: [{}] });
    panel.dispatchEvent(touch);
    expect(layer.hasAttribute('data-sheet-anchored')).toBe(false);
    expect(layer.scrollTop).toBe(1200);
  });

  describe('a finger released on the sheet', () => {
    /** A touch event at `at` milliseconds, with `fingers` still down. */
    const touchAt = (type: string, fingers: number, at: number) => {
      /* From the panel: a press on the scrim takes no hold of the sheet. */
      const event = new Event(type, { bubbles: true });
      Object.defineProperty(event, 'touches', {
        value: Array.from({ length: fingers }, () => ({})),
      });
      Object.defineProperty(event, 'timeStamp', { value: at });
      panel.dispatchEvent(event);
    };
    const scrollAt = (top: number, at: number) => {
      layer.scrollTop = top;
      const event = new Event('scroll');
      Object.defineProperty(event, 'timeStamp', { value: at });
      layer.dispatchEvent(event);
    };
    /** A hand that pulls the sheet from 400 to `to` and holds still before lifting. */
    const pull = (to: number, every = 16) => {
      touchAt('touchstart', 1, 0);
      for (let step = 1; step <= 10; step += 1)
        scrollAt(400 + ((to - 400) * step) / 10, step * every);
      touchAt('touchend', 0, 10 * every + 240);
    };

    it('asks for the close at the release and travels in the exit tokens, marked moving until it arrives', () => {
      const travel = { cancel: vi.fn(), onfinish: null as (() => void) | null };
      const animate = vi.fn(() => travel);
      Object.defineProperty(panel, 'animate', { configurable: true, value: animate });
      layer.style.setProperty('--_sheet-exit-duration', '260ms');
      layer.style.setProperty('--_sheet-exit-easing', 'linear');
      const onHidden = vi.fn();
      const { onSettle, scroll } = attach({ onHidden });
      scroll.layout(0.5);

      pull(100);

      expect(onSettle).toHaveBeenCalledExactlyOnceWith('close');
      expect(onHidden).not.toHaveBeenCalled();
      /* From where the panel is drawn, on top of the scroll: nothing read from a lagging `scrollTop`. */
      expect(animate).toHaveBeenCalledWith(
        [{ transform: 'none' }, { transform: 'translateY(100px)' }],
        { duration: 260, easing: 'linear', fill: 'forwards' },
      );
      expect(layer.hasAttribute('data-sheet-moving')).toBe(true);

      travel.onfinish?.();

      expect(layer.hasAttribute('data-sheet-moving')).toBe(false);
      expect(onHidden).toHaveBeenCalledOnce();
      expect(onSettle).toHaveBeenCalledOnce();
    });

    it('tells the family of the close two frames on, once the travel is drawn', () => {
      /* A window with a layout engine: the sheet defers to its frames. */
      const frames: FrameRequestCallback[] = [];
      vi.stubGlobal(
        'ResizeObserver',
        class {
          observe() {}
          disconnect() {}
        },
      );
      vi.stubGlobal('requestAnimationFrame', (work: FrameRequestCallback) => frames.push(work));
      const frame = () => frames.splice(0).forEach((work) => work(0));
      try {
        const travel = { cancel: vi.fn(), onfinish: null as (() => void) | null };
        Object.defineProperty(panel, 'animate', { configurable: true, value: () => travel });
        layer.style.setProperty('--_sheet-exit-duration', '260ms');
        const { onSettle, scroll } = attach();
        scroll.layout(0.5);

        pull(100);

        expect(layer.hasAttribute('data-sheet-moving')).toBe(true);
        expect(onSettle).not.toHaveBeenCalled();

        frame();

        expect(onSettle).not.toHaveBeenCalled();

        frame();

        expect(onSettle).toHaveBeenCalledExactlyOnceWith('close');
      } finally {
        vi.unstubAllGlobals();
      }
    });

    it('closes at once with no travel to run', () => {
      const { onSettle, scroll } = attach();
      scroll.layout(0.5);

      pull(100);

      expect(layer.scrollTop).toBe(0);
      expect(layer.hasAttribute('data-sheet-moving')).toBe(false);
      expect(onSettle).toHaveBeenCalledExactlyOnceWith('close');
    });

    it('goes back to a stop when the sheet cannot be dismissed', () => {
      const { onSettle, scroll } = attach({ dismissible: () => false });
      scroll.layout(0.5);

      pull(100);

      expect(layer.scrollTop).toBe(100);
      expect(onSettle).not.toHaveBeenCalled();
    });

    it('leaves a slow release nearer to a stop to the snap', () => {
      const { onSettle, scroll } = attach();
      scroll.layout(0.5);

      pull(300, 100);

      expect(layer.scrollTop).toBe(300);
      expect(onSettle).not.toHaveBeenCalled();
    });

    it('decides nothing for a touch the browser cancelled', () => {
      const { onSettle, scroll } = attach();
      scroll.layout(0.5);

      touchAt('touchstart', 1, 0);
      scrollAt(100, 16);
      scrollAt(60, 32);
      touchAt('touchcancel', 0, 400);

      expect(layer.scrollTop).toBe(60);
      expect(onSettle).not.toHaveBeenCalled();
    });
  });

  describe('the open state a family tells it', () => {
    it('opens to the rest once, and closes from where it stands', () => {
      const { scroll } = attach();

      scroll.sync(true);
      const opened = layer.scrollTop;
      layer.scrollTop = 300;
      scroll.sync(true);

      expect(opened).toBe(400);
      expect(layer.scrollTop).toBe(300);

      scroll.sync(false);

      expect(layer.scrollTop).toBe(0);
    });

    it('writes the scroll of a travel it stops with the snap off, so a close leaves from where the opening was drawn', () => {
      /* The panel still 150 pixels short of where the opening takes it. */
      vi.stubGlobal(
        'DOMMatrixReadOnly',
        class {
          m42 = 150;
        },
      );
      try {
        const travel = { cancel: vi.fn(), onfinish: null as (() => void) | null };
        Object.defineProperty(panel, 'animate', { configurable: true, value: () => travel });
        layer.style.setProperty('--_sheet-slide-duration', '320ms');
        layer.style.setProperty('--_sheet-exit-duration', '200ms');
        const { scroll } = attach();
        scroll.sync(true);
        /* Each scroll written from here on, with the snap as it stood for that write. */
        const writes: string[] = [];
        let top = layer.scrollTop;
        Object.defineProperty(layer, 'scrollTop', {
          configurable: true,
          get: () => top,
          set: (value: number) => {
            top = value;
            writes.push(`${String(value)} ${layer.style.scrollSnapType}`);
          },
        });

        scroll.sync(false);

        expect(writes[0]).toBe('250 none');
      } finally {
        vi.unstubAllGlobals();
      }
    });

    it('goes back to the rest when the family refuses a close the hand asked for', () => {
      vi.useFakeTimers();
      try {
        const { onSettle, scroll } = attach();
        scroll.sync(true);

        settleAt(0);
        expect(onSettle).toHaveBeenLastCalledWith('close');
        vi.advanceTimersByTime(300);

        expect(layer.scrollTop).toBe(400);
      } finally {
        vi.useRealTimers();
      }
    });
  });

  describe('the sheet of a family whose phone presentation is one', () => {
    it('asks for the close while open, and reports the exit over while closed', () => {
      let open = true;
      const onClose = vi.fn();
      const onHidden = vi.fn();
      scroll = attachContentSheet(layer, panel, {
        isOpen: () => open,
        onClose,
        onHidden,
      });
      scroll.layout(0.5);

      settleAt(0);
      expect(onClose).toHaveBeenCalledOnce();
      expect(onHidden).not.toHaveBeenCalled();

      open = false;
      settleAt(400);
      settleAt(0);
      expect(onClose).toHaveBeenCalledOnce();
      expect(onHidden).toHaveBeenCalledOnce();
    });
  });

  it('measures a body that scrolls inside the panel by what it holds', () => {
    const body = document.createElement('div');
    panel.replaceChildren(body);
    Object.defineProperty(panel, 'offsetHeight', { configurable: true, get: () => 300 });
    Object.defineProperty(body, 'clientHeight', { configurable: true, get: () => 200 });
    Object.defineProperty(body, 'scrollHeight', { configurable: true, get: () => 500 });
    const { scroll } = attach({ body: () => body });
    scroll.layout(0.5);
    expect(scroll.rest()).toBe(0.75);
  });

  describe('a mouse pulling the grip', () => {
    const pointer = (type: string, target: EventTarget, y: number, at: number, kind = 'mouse') => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.assign(event, { button: 0, clientY: y, pointerId: 1, pointerType: kind });
      Object.defineProperty(event, 'timeStamp', { value: at });
      target.dispatchEvent(event);
      return event;
    };

    it('moves the sheet with the pointer and closes on a release nearer to closed', () => {
      const grip = document.createElement('span');
      panel.prepend(grip);
      const { onSettle, scroll } = attach({ grip: () => grip });
      scroll.layout(0.5);

      const down = pointer('pointerdown', grip, 100, 0);
      pointer('pointermove', grip, 250, 16);
      expect(layer.scrollTop).toBe(250);
      pointer('pointermove', grip, 400, 32);
      pointer('pointerup', grip, 400, 400);

      expect(down.defaultPrevented).toBe(true);
      expect(layer.scrollTop).toBe(0);
      expect(onSettle).toHaveBeenCalledExactlyOnceWith('close');
    });

    it('leaves a touch on the grip and a press outside it to the scroll', () => {
      const grip = document.createElement('span');
      panel.prepend(grip);
      const { scroll } = attach({ grip: () => grip });
      scroll.layout(0.5);

      pointer('pointerdown', grip, 100, 0, 'touch');
      pointer('pointermove', grip, 300, 16, 'touch');
      pointer('pointerdown', panel, 100, 32);
      pointer('pointermove', panel, 300, 48);

      expect(layer.scrollTop).toBe(400);
    });
  });

  it('gives the layer and the panel back as they were', () => {
    const { scroll } = attach();
    scroll.layout(0.5);
    scroll.destroy();
    expect(layer.querySelector('[data-part="stops"]')).toBeNull();
    expect(panel.style.getPropertyValue('--slotted-sheet-height')).toBe('');
    expect(layer.hasAttribute('data-top-stop')).toBe(false);
  });
});
