import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createCropPainter } from './painter';
import type { CropDrawing } from './painter';

const SIZE = { width: 1200, height: 800 };
const REST: CropDrawing = {
  frameX: 0,
  frameY: 0,
  frameWidth: 300,
  frameHeight: 300,
  x: 0,
  y: 0,
  span: 0.5,
  rotation: 0,
  flipX: 0,
  flipY: 0,
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
});

afterEach(() => {
  vi.useRealTimers();
  document.body.replaceChildren();
});

describe('a change of the crop', () => {
  it('goes one way from the old drawing to the new one, and ends on it', () => {
    const { frames, painter } = painted();
    painter.show({ ...REST, rotation: 20 }, SIZE, 'settle');
    const angles = frames(60, 'rotation');

    expect(angles[0]).toBeLessThan(5);
    expect(angles).toEqual([...angles].sort((a, b) => a - b));
    expect(angles.at(-1)).toBe(20);
  });

  it('shrinks the frame and the picture by the same share of their way', () => {
    const { frames, painter } = painted();
    painter.show({ ...REST, frameWidth: 200, span: 0.8 }, SIZE, 'settle');

    for (const { frameWidth, span } of frames(20)) {
      expect((300 - frameWidth) / 100).toBeCloseTo((span - 0.5) / 0.3, 6);
    }
  });

  it('goes on from what is drawn when another lands in the middle', () => {
    const { frames, painter } = painted();
    painter.show({ ...REST, rotation: 20 }, SIZE, 'settle');
    const before = frames(6, 'rotation');
    painter.show({ ...REST, rotation: 40 }, SIZE, 'settle');
    const [next] = frames(1, 'rotation');
    const step = before.at(-1)! - before.at(-2)!;

    expect(next! - before.at(-1)!).toBeGreaterThan(step * 0.5);
    expect(next! - before.at(-1)!).toBeLessThan(step * 2.5);
  });

  it.each(['0ms', '1ms', ''])('is drawn at once when the theme gives it %j', (duration) => {
    const { painter } = painted(duration);
    painter.show({ ...REST, rotation: 20 }, SIZE, 'settle');

    expect(painter.shown()?.rotation).toBe(20);
  });
});

describe('the hand', () => {
  it('is followed at once', () => {
    const { painter } = painted();
    painter.show({ ...REST, x: 0.1 }, SIZE, 'place');

    expect(painter.shown()?.x).toBe(0.1);
  });

  it('catches the picture where it is, and lets the frame arrive', () => {
    const { frames, painter } = painted();
    painter.show({ ...REST, frameWidth: 200, x: 0.2 }, SIZE, 'settle');
    const caught = frames(5).at(-1)!;
    painter.hold();
    const rest = frames(60);

    expect(caught.x).toBeGreaterThan(0);
    expect(caught.x).toBeLessThan(0.2);
    expect(rest.map(({ x }) => x)).toEqual(rest.map(() => caught.x));
    expect(rest[0]!.frameWidth).toBeGreaterThan(205);
    expect(rest.at(-1)!.frameWidth).toBe(200);
  });

  it('throws at its own speed, which only slows down', () => {
    const { frames, painter } = painted();
    painter.release({ ...REST, x: 0.2 }, SIZE, { x: 0.001, y: 0 });
    const places = [0, ...frames(200, 'x')];
    const steps = places.slice(1).map((place, index) => place - places[index]!);

    expect(steps[0]).toBeGreaterThan(0.012);
    expect(steps[0]).toBeLessThanOrEqual(0.016);
    expect(Math.max(...steps)).toBeCloseTo(steps[0]!, 6);
    expect(places.at(-1)).toBe(0.2);
  });
});

describe('what is written', () => {
  it('keeps one size for the picture, and moves it by a transform', () => {
    const { frames, painter, picture } = painted();
    const { height, width } = picture.style;
    const transforms = new Set<string>();
    painter.show({ ...REST, span: 0.25, rotation: 30 }, SIZE, 'settle');
    for (let count = 0; count < 10; count += 1) {
      frames(1);
      transforms.add(picture.style.transform);

      expect([picture.style.width, picture.style.height]).toEqual([width, height]);
    }

    expect([width, height]).toEqual(['1024px', '683px']);
    expect(transforms.size).toBe(10);
  });

  it('puts the edges of the frame on whole pixels of the screen', () => {
    const { painter, viewport } = painted();
    painter.show({ ...REST, frameWidth: 200.7, frameHeight: 99.2 }, SIZE, 'place');

    for (const side of ['left', 'top', 'width', 'height'] as const) {
      const length = /(-?[\d.]+)px/.exec(viewport.style[side])![1];

      expect(Number(length) % 1).toBe(0);
    }
  });

  it('tells the previews alone while it moves, and the root once it rests', () => {
    const { frames, painter, preview, root } = painted();
    const written = vi.spyOn(root.style, 'setProperty');
    painter.show({ ...REST, x: 0.2 }, SIZE, 'settle');
    const { x } = frames(5).at(-1)!;

    expect(preview.style.getPropertyValue('--slotted-image-cropper-x')).toBe(String(x));
    expect(written).not.toHaveBeenCalled();

    frames(60);

    expect(preview.style.getPropertyValue('--slotted-image-cropper-x')).toBe('0.2');
    expect(root.style.getPropertyValue('--slotted-image-cropper-x')).toBe('0.2');
  });

  it('leaves the root alone under a hand, however still it is', () => {
    const { painter, preview, root } = painted();
    root.setAttribute('data-interacting', '');
    painter.show({ ...REST, x: 0.1 }, SIZE, 'place');

    expect(preview.style.getPropertyValue('--slotted-image-cropper-x')).toBe('0.1');
    expect(root.style.getPropertyValue('--slotted-image-cropper-x')).toBe('0');

    root.removeAttribute('data-interacting');
    painter.show({ ...REST, x: 0.1 }, SIZE, 'settle');

    expect(root.style.getPropertyValue('--slotted-image-cropper-x')).toBe('0.1');
  });

  it('draws nothing once destroyed', () => {
    const { painter, picture } = painted();
    painter.show({ ...REST, rotation: 20 }, SIZE, 'settle');
    painter.destroy();
    const before = picture.style.transform;
    vi.advanceTimersByTime(500);

    expect(picture.style.transform).toBe(before);
  });
});

/** A stage at rest, and what it draws in a number of frames. */
function painted(duration = '320ms') {
  const root = document.createElement('div');
  root.style.setProperty('--slotted-duration-long', duration);
  root.innerHTML =
    '<div data-part="stage"><img data-part="picture" /><div data-part="viewport"></div></div>' +
    '<div data-part="preview"></div>';
  document.body.append(root);
  const stage = root.querySelector<HTMLElement>('[data-part="stage"]')!;
  const painter = createCropPainter(root, stage);
  painter.show(REST, SIZE, 'settle');

  function frames(count: number): CropDrawing[];
  function frames(count: number, channel: keyof CropDrawing): number[];
  function frames(count: number, channel?: keyof CropDrawing) {
    return Array.from({ length: count }, () => {
      vi.advanceTimersByTime(16);
      const drawing = painter.shown()!;

      return channel === undefined ? drawing : drawing[channel];
    });
  }

  return {
    frames,
    painter,
    picture: stage.querySelector<HTMLElement>('[data-part="picture"]')!,
    preview: root.querySelector<HTMLElement>('[data-part="preview"]')!,
    root,
    viewport: stage.querySelector<HTMLElement>('[data-part="viewport"]')!,
  };
}
