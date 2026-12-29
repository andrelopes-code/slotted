/**
 * Draws a crop, and carries the drawing from one crop to the next.
 *
 * The picture keeps one layout size and is placed by a transform alone, on a
 * layer of its own: a box whose size changes at every frame is rounded to the
 * pixel at every frame, and a picture inside it trembles. The frame is a box,
 * and its four edges are rounded to the pixels of the screen.
 *
 * Every number that moves is a target and what is left of the way to it, and
 * what is left dies out on a spring. A new target adds to what is left, so a
 * change that lands in the middle of another goes on from where the drawing
 * is, at the speed it has. A frame and a picture that leave together shrink
 * the same share of their way at every frame, so neither swells on the way.
 */

import { parseDuration } from '../dashboard-grid/flip';
import type { Point, Size } from '../media-viewer';

/** Lengths in pixels of the stage from its center, angles in degrees, and shares of the picture. */
export interface CropDrawing {
  readonly frameX: number;
  readonly frameY: number;
  readonly frameWidth: number;
  readonly frameHeight: number;
  readonly x: number;
  readonly y: number;
  readonly span: number;
  readonly rotation: number;
  readonly flipX: number;
  readonly flipY: number;
}

/**
 * `place` draws at once and leaves what still moves to its way; `follow` stays
 * a breath behind a control that is dragged; `settle` takes the theme's
 * duration.
 */
export type CropTravel = 'place' | 'follow' | 'settle';

export interface CropPainter {
  /** What is on the screen now, which is not the target while something moves. */
  shown(): CropDrawing | null;
  show(target: CropDrawing, size: Size, travel: CropTravel): void;
  /** Lets go of the picture at a speed, in shares of it a millisecond, on its way to a target. */
  release(target: CropDrawing, size: Size, speed: Point): void;
  /** Stops the picture where it is. What the frame has left to do, it does. */
  hold(): void;
  destroy(): void;
}

type Channel = keyof CropDrawing;

interface Spring {
  /** What is left of the way, the speed it goes at, and how fast it dies out. */
  left: number;
  speed: number;
  rate: number;
}

const PREFIX = '--slotted-image-cropper-';
/** The longest side of the picture's own box, in pixels. The transform does the rest. */
const BASE = 1024;
/** What is left of a way below this is not seen: pixels, shares of the picture, degrees. */
const STILL: Readonly<Record<Channel, number>> = {
  frameX: 0.02,
  frameY: 0.02,
  frameWidth: 0.02,
  frameHeight: 0.02,
  x: 0.00002,
  y: 0.00002,
  span: 0.00002,
  rotation: 0.005,
  flipX: 0.05,
  flipY: 0.05,
};
const CHANNELS = Object.keys(STILL) as Channel[];
const PICTURE: readonly Channel[] = ['x', 'y', 'span'];
/** How many times its rate a critical spring runs in a duration: three hundredths of the way are left. */
const SETTLED = 5.5;
/** Rates, a millisecond: behind a dragged control, and the slowest a throw dies out. */
const FOLLOW = 0.06;
const THROW = 1 / 140;
/** A tab that slept wakes up where it was, not at the end. */
const LONGEST_FRAME = 64;

/** Draws the crops of a stage: its picture, its frame, and the properties of every preview. */
export function createCropPainter(root: HTMLElement, stage: HTMLElement): CropPainter {
  const springs = new Map<Channel, Spring>();
  let target: CropDrawing | null = null;
  let size: Size = { width: 1, height: 1 };
  let last = 0;
  let frame = 0;

  const shown = (): CropDrawing | null => {
    if (target === null) return null;

    const drawing: Record<Channel, number> = { ...target };
    for (const [channel, spring] of springs) drawing[channel] += spring.left;

    return drawing;
  };

  const draw = () => {
    const drawing = shown();
    if (drawing === null) return;

    drawPicture(stage, drawing, size);
    drawFrame(stage, drawing);
    writePreviews(root, drawing, springs.size === 0);
  };

  const run = () => {
    draw();
    if (frame !== 0 || springs.size === 0) return;

    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const tick = (now: number) => {
    const elapsed = Math.min(Math.max(now - last, 0), LONGEST_FRAME);
    last = now;
    for (const [channel, spring] of springs) {
      advance(spring, elapsed);
      if (isStill(spring, STILL[channel])) springs.delete(channel);
    }

    draw();
    frame = springs.size === 0 ? 0 : requestAnimationFrame(tick);
  };

  const show = (next: CropDrawing, of: Size, travel: CropTravel) => {
    const before = target;
    target = next;
    size = of;
    const settle = SETTLED / parseDuration(durationOf(root));
    if (!Number.isFinite(settle) || settle > 1) springs.clear();
    else if (before !== null && travel !== 'place') {
      const rate = travel === 'follow' ? Math.max(FOLLOW, settle) : settle;
      for (const channel of CHANNELS)
        depart(springs, channel, before[channel] - next[channel], rate);
    }

    run();
  };

  return {
    shown,
    show,
    release: (next, of, speed) => {
      show(next, of, 'settle');
      for (const channel of ['x', 'y'] as const) {
        const spring = springs.get(channel);
        if (spring !== undefined) thrown(spring, speed[channel]);
      }
    },
    hold: () => {
      const drawing = shown();
      if (target === null || drawing === null) return;

      target = { ...target, x: drawing.x, y: drawing.y, span: drawing.span };
      for (const channel of PICTURE) springs.delete(channel);
    },
    destroy: () => {
      cancelAnimationFrame(frame);
      springs.clear();
    },
  };
}

/** Adds a distance to what a channel has left, and keeps the speed it has. */
function depart(springs: Map<Channel, Spring>, channel: Channel, by: number, rate: number) {
  if (by === 0) return;

  const spring = springs.get(channel) ?? { left: 0, speed: 0, rate };
  springs.set(channel, { left: spring.left + by, speed: spring.speed, rate });
}

/**
 * The rate that starts at the speed of the hand and only slows down. A picture
 * near its edge has less way than its speed asks for: the rate stops at the
 * one of a settle, and the edge is passed a little before it holds.
 */
function thrown(spring: Spring, speed: number) {
  if (speed === 0 || Math.sign(speed) === Math.sign(spring.left)) return;

  spring.speed = speed;
  spring.rate = Math.min(Math.max(Math.abs(speed / spring.left), THROW), spring.rate);
}

/** A critically damped spring, moved by an exact step: the frame rate does not change the way. */
function advance(spring: Spring, elapsed: number) {
  const pull = spring.speed + spring.rate * spring.left;
  const decay = Math.exp(-spring.rate * elapsed);
  spring.left = (spring.left + pull * elapsed) * decay;
  spring.speed = (spring.speed - spring.rate * pull * elapsed) * decay;
}

function isStill(spring: Spring, still: number): boolean {
  return Math.abs(spring.left) < still && Math.abs(spring.speed / spring.rate) < still;
}

function drawPicture(stage: HTMLElement, drawing: CropDrawing, size: Size) {
  const picture = stage.querySelector<HTMLElement>(':scope > [data-part="picture"]');
  if (picture === null) return;

  const base = Math.min(1, BASE / Math.max(size.width, size.height));
  const width = Math.max(1, Math.round(size.width * base));
  const height = Math.max(1, Math.round(size.height * base));
  const scale = drawing.frameWidth / drawing.span / size.width;

  picture.style.width = `${String(width)}px`;
  picture.style.height = `${String(height)}px`;
  picture.style.transform = [
    'translate(-50%, -50%)',
    `translate(${String(drawing.frameX)}px, ${String(drawing.frameY)}px)`,
    mirror(drawing),
    `rotate(${String(drawing.rotation)}deg)`,
    `scale(${String((scale * size.width) / width)}, ${String((scale * size.height) / height)})`,
    `translate(${String(drawing.x * -100)}%, ${String(drawing.y * -100)}%)`,
  ].join(' ');
}

/** The mirror turns over in depth, and lies flat again at both ends. */
function mirror({ flipX, flipY }: CropDrawing): string {
  if (flipX % 180 === 0 && flipY % 180 === 0) {
    return `scale(${flipX === 0 ? '1' : '-1'}, ${flipY === 0 ? '1' : '-1'})`;
  }

  return `perspective(250rem) rotateY(${String(flipX)}deg) rotateX(${String(flipY)}deg)`;
}

function drawFrame(stage: HTMLElement, drawing: CropDrawing) {
  const viewport = stage.querySelector<HTMLElement>(':scope > [data-part="viewport"]');
  if (viewport === null) return;

  const density = stage.ownerDocument.defaultView?.devicePixelRatio ?? 1;
  const edge = (at: number) => Math.round(at * density) / density;
  const left = edge(drawing.frameX - drawing.frameWidth / 2);
  const top = edge(drawing.frameY - drawing.frameHeight / 2);

  viewport.style.left = `calc(50% + ${String(left)}px)`;
  viewport.style.top = `calc(50% + ${String(top)}px)`;
  viewport.style.width = `${String(edge(drawing.frameX + drawing.frameWidth / 2) - left)}px`;
  viewport.style.height = `${String(edge(drawing.frameY + drawing.frameHeight / 2) - top)}px`;
}

/**
 * A property written on the root restyles everything under it, so while the
 * drawing moves only the previews are told. At rest the root is told too, for
 * a preview that comes later.
 */
function writePreviews(root: HTMLElement, drawing: CropDrawing, rests: boolean) {
  const previews = root.querySelectorAll<HTMLElement>('[data-part="preview"]');
  const told = rests && !root.hasAttribute('data-interacting') ? [root, ...previews] : previews;
  const values = {
    x: String(drawing.x),
    y: String(drawing.y),
    span: String(drawing.span),
    ratio: String(drawing.frameWidth / drawing.frameHeight || 1),
    rotation: `${String(drawing.rotation)}deg`,
    'flip-x': `${String(drawing.flipX)}deg`,
    'flip-y': `${String(drawing.flipY)}deg`,
  };

  for (const { style } of told) {
    for (const [name, value] of Object.entries(values)) style.setProperty(PREFIX + name, value);
  }
}

function durationOf(root: HTMLElement): string {
  const view = root.ownerDocument.defaultView;

  return view?.getComputedStyle(root).getPropertyValue('--slotted-duration-long') ?? '';
}
