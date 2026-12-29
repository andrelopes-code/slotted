import { render } from '@testing-library/react';
import { createRef } from 'react';
import type { CSSProperties } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { cdp } from 'vitest/browser';

import { cropImage, ImageCropper, ImageCropperStage, ImageCropperStraighten } from './index';
import type { ImageCrop, ImageCropperHandle, ImageCropperProps } from './index';

const RED = [255, 0, 0];
const GREEN = [0, 255, 0];
const BLUE = [0, 0, 255];
const WHITE = [255, 255, 255];
/** The page of a test has no theme, and what has no duration does not move. */
const MOTION = { '--slotted-duration-long': '320ms' } as CSSProperties;
const PLAIN = { rotation: 0, flipX: false, flipY: false };

describe('the file', () => {
  it('holds the part of the picture that was cropped', async () => {
    const picture = await quarters(800, 600);
    const corner: ImageCrop = { ...PLAIN, x: 0, y: 0, width: 400, height: 300 };

    expect(await colorOf(await cropImage(picture, corner))).toEqual(RED);
    expect(await colorOf(await cropImage(picture, { ...corner, x: 400 }))).toEqual(GREEN);
    expect(await colorOf(await cropImage(picture, { ...corner, y: 300 }))).toEqual(BLUE);
  });

  it('mirrors first and turns after, as the value says', async () => {
    const picture = await quarters(800, 600);
    const corner: ImageCrop = { ...PLAIN, x: 0, y: 0, width: 300, height: 300 };

    expect(await colorOf(await cropImage(picture, { ...corner, flipX: true }))).toEqual(GREEN);
    expect(await colorOf(await cropImage(picture, { ...corner, flipY: true }))).toEqual(BLUE);
    /* A quarter clockwise brings the bottom left to the top left. */
    expect(await colorOf(await cropImage(picture, { ...corner, rotation: 90 }))).toEqual(BLUE);
    expect(
      await colorOf(await cropImage(picture, { ...corner, rotation: 90, flipX: true })),
    ).toEqual(WHITE);
  });

  it('is reduced to the size asked for and never enlarged', async () => {
    const picture = await quarters(800, 600);
    const crop: ImageCrop = { ...PLAIN, x: 0, y: 0, width: 400, height: 300 };

    expect(await sizeOf(await cropImage(picture, crop, { maxWidth: 200 }))).toEqual([200, 150]);
    expect(await sizeOf(await cropImage(picture, crop, { maxWidth: 4000 }))).toEqual([400, 300]);
  });

  it('puts white under the transparent parts of a JPEG', async () => {
    const canvas = Object.assign(document.createElement('canvas'), { width: 40, height: 40 });
    canvas.getContext('2d');
    const clear = await blobOf(canvas, 'image/png');
    const crop: ImageCrop = { ...PLAIN, x: 0, y: 0, width: 40, height: 40 };
    const written = await cropImage(clear, crop, { type: 'image/jpeg' });

    expect(written.type).toBe('image/jpeg');
    expect(await colorOf(written)).toEqual(WHITE);
  });
});

describe('a photograph', () => {
  it('opens the right way up when the camera wrote its orientation apart', async () => {
    const { crop, handle } = await opened({ src: await sideways(), aspectRatio: 1 });

    expect(crop()).toMatchObject({ x: 0, y: 100, width: 200, height: 200 });

    /* Kept as 400 × 200 with red on the left; shown as 200 × 400 with red on top. */
    const top = { ...PLAIN, x: 0, y: 0, width: 200, height: 100 };
    expect(near(await colorOf(await cropImage(await sideways(), top)), RED)).toBe(true);
    expect((await handle.toBlob()).type).toBe('image/jpeg');
  });

  it('of forty-eight million pixels is written under the largest canvas of a phone', async () => {
    const canvas = Object.assign(document.createElement('canvas'), { width: 8000, height: 6000 });
    const context = canvas.getContext('2d')!;
    context.fillStyle = 'rgb(255 0 0)';
    context.fillRect(0, 0, 8000, 6000);
    const { crop, handle } = await opened({ src: await blobOf(canvas, 'image/jpeg') });

    expect(crop()).toMatchObject({ width: 8000, height: 6000 });

    const [width = 0, height = 0] = await sizeOf(await handle.toBlob());
    expect(width * height).toBeLessThanOrEqual(4096 * 4096);
    expect(width / height).toBeCloseTo(4 / 3, 2);
    expect(await sizeOf(await handle.toBlob({ maxWidth: 512 }))).toEqual([512, 384]);
  }, 30_000);
});

describe('a page rendered on the server', () => {
  it('says that a picture did not open when it failed before the page was hydrated', async () => {
    const cropper = <ImageCropper src="data:image/png;base64,bm90IGEgcGljdHVyZQ==" />;
    const container = document.body.appendChild(document.createElement('div'));
    container.innerHTML = renderToString(cropper);
    await vi.waitFor(() => expect(container.querySelector('img')!.complete).toBe(true));

    render(cropper, { container, hydrate: true });

    await vi.waitFor(() => expect(container.querySelector('[role="alert"]')).not.toBeNull());
  });
});

describe('the wait', () => {
  it('draws nothing for the first 200 ms, so a fast picture never flashes a spinner', async () => {
    const { container } = render(<ImageCropper src="/never-answered.png" />);
    const painted = () =>
      container
        .querySelector('[data-part="status"] svg')
        ?.checkVisibility({ visibilityProperty: true }) ?? false;

    expect(painted()).toBe(false);

    await vi.waitFor(() => expect(painted()).toBe(true), { interval: 20 });
  });
});

describe('the stage', () => {
  it('is as wide as the column it is in, and no wider', async () => {
    const { frame, stage } = await opened({ aspectRatio: 1, src: await quarters(800, 600) });

    expect(stage().width).toBeCloseTo(400, 0);
    expect(frame().left).toBeGreaterThan(stage().left);
    expect(frame().right).toBeLessThan(stage().right);
  });

  it('shows in the frame what the file will hold', async () => {
    const { frame, picture } = await opened({
      aspectRatio: 1,
      defaultValue: { ...PLAIN, x: 400, y: 0, width: 300, height: 300 },
      src: await quarters(800, 600),
    });
    const [view, drawn] = [frame(), picture()];

    expect(drawn.width / view.width).toBeCloseTo(800 / 300, 1);
    expect((view.left - drawn.left) / drawn.width).toBeCloseTo(400 / 800, 2);
    expect((view.top - drawn.top) / drawn.height).toBeCloseTo(0, 2);
  });

  it('follows a drag, keeps the frame covered past the edge, and springs back', async () => {
    const onValueCommit = vi.fn();
    const { crop, frame, picture } = await opened({
      aspectRatio: 1,
      onValueCommit,
      src: await quarters(800, 600),
    });
    const { left, top, width } = frame();
    const middle = { x: left + width / 2, y: top + width / 2 };

    await mouse('mousePressed', middle.x, middle.y);
    await mouse('mouseMoved', middle.x + 20, middle.y);
    const followed = picture().left;
    await mouse('mouseMoved', middle.x + 40, middle.y);
    expect(picture().left - followed).toBeCloseTo(20, 0);

    await mouse('mouseMoved', middle.x + 400, middle.y);
    expect(picture().left).toBeGreaterThan(frame().left);
    expect(crop()).toMatchObject({ x: 0 });

    await pause(120);
    await mouse('mouseReleased', middle.x + 400, middle.y);
    await vi.waitFor(() => expect(picture().left).toBeCloseTo(frame().left, 0));
    expect(onValueCommit).toHaveBeenCalledOnce();
  });

  it('leaves the picture still while a handle moves, then grows the crop to the stage', async () => {
    const { crop, frame, handleOf, picture, stage } = await opened({
      src: await quarters(800, 600),
    });
    const before = picture();
    const full = frame();
    const corner = handleOf('se').getBoundingClientRect();
    const from = { x: corner.left + corner.width / 2, y: corner.top + corner.height / 2 };

    await mouse('mousePressed', from.x, from.y);
    await mouse('mouseMoved', from.x - 40, from.y - 30);
    await mouse('mouseMoved', from.x - full.width / 2, from.y - full.height / 4);

    expect(picture().left).toBeCloseTo(before.left, 0);
    expect(picture().width).toBeCloseTo(before.width, 0);
    expect(frame().width).toBeCloseTo(full.width / 2, 0);

    await mouse('mouseReleased', from.x - full.width / 2, from.y - full.height / 4);
    await vi.waitFor(() => {
      const [box, room] = [frame(), stage()];
      const gaps = [box.left - room.left, box.top - room.top];

      expect(Math.min(...gaps)).toBeCloseTo(full.left - room.left, 0);
      expect(room.right - box.right).toBeCloseTo(gaps[0]!, 0);
      expect(room.bottom - box.bottom).toBeCloseTo(gaps[1]!, 0);
    });
    expect(crop()!.width).toBeCloseTo(400, -1);
    expect(crop()!.height).toBeCloseTo(450, -1);
  });

  it('is right inside a dialog that is still growing', async () => {
    const { frame, partOf, picture, stage } = await opened({
      aspectRatio: 1,
      src: await quarters(800, 600),
    });
    const dialog = partOf('root').parentElement!;
    const full = frame();
    dialog.style.transform = 'scale(0.5)';
    const [small, room] = [frame(), stage()];

    expect(small.width).toBeCloseTo(full.width / 2, 0);
    expect(small.left + small.width / 2).toBeCloseTo(room.left + room.width / 2, 0);

    const before = picture().left;
    const middle = { x: small.left + small.width / 2, y: small.top + small.height / 2 };
    await mouse('mousePressed', middle.x, middle.y);
    await mouse('mouseMoved', middle.x + 12, middle.y);

    expect(picture().left - before).toBeCloseTo(12, 0);

    await mouse('mouseReleased', middle.x + 12, middle.y);
  });

  it('gives a wheel with nothing left to zoom back to the page', async () => {
    const { crop, frame } = await opened({ aspectRatio: 1, src: await quarters(800, 600) });
    const { left, top } = frame();
    const heard: boolean[] = [];
    const listen = (event: Event) => heard.push(event.defaultPrevented);
    document.addEventListener('wheel', listen);

    await mouse('mouseWheel', left + 20, top + 20, { deltaX: 0, deltaY: 100 });
    await mouse('mouseWheel', left + 20, top + 20, { deltaX: 0, deltaY: -100 });
    await vi.waitFor(() => expect(crop()!.width).toBe(480));
    document.removeEventListener('wheel', listen);

    expect(heard).toEqual([false, true]);
  });
});

describe('what is saved is what the frame shows', () => {
  /** Pixels of the page: the edges of the frame stand on whole ones, half a pixel away on each axis. */
  const APART = 0.71;
  const MOVES: Readonly<Record<string, (cropper: ImageCropperHandle) => void>> = {
    'as it opens': () => {},
    zoomed: (cropper) => cropper.zoomTo(2.3),
    'a quarter turned': (cropper) => cropper.rotate(),
    leaning: (cropper) => cropper.rotateTo(12),
    'leaning the other way, zoomed': (cropper) => {
      cropper.rotateTo(-31);
      cropper.zoomTo(1.7);
    },
    mirrored: (cropper) => cropper.flip('horizontal'),
    'leaning and mirrored': (cropper) => {
      cropper.rotateTo(17);
      cropper.flip('horizontal');
    },
    'turned, leaning and mirrored upside down': (cropper) => {
      cropper.rotate('counterclockwise');
      cropper.rotateTo(-73);
      cropper.flip('vertical');
      cropper.zoomTo(1.5);
    },
  };
  const FORMS: readonly Partial<ImageCropperProps>[] = [
    { shape: 'circle' },
    { aspectRatio: 16 / 9 },
    { aspectRatio: 9 / 16 },
    {},
    { aspectRatio: 1, fit: 'contain' },
  ];

  it.each(Object.keys(MOVES))(
    '%s',
    async (name) => {
      const src = await charted(1020, 680);

      for (const form of FORMS) {
        const cropper = await opened({ ...form, src });
        const { left, top, width, height } = cropper.frame();
        MOVES[name]!(cropper.handle);
        await cropper.settled();
        await mouse('mousePressed', left + width / 2, top + height / 2);
        await mouse('mouseMoved', left + width / 2 - 37, top + height / 2 + 23);
        await pause(120);
        await mouse('mouseReleased', left + width / 2 - 37, top + height / 2 + 23);
        await cropper.settled();

        const file = await cropper.handle.toBlob({ type: 'image/png' });

        expect(await apart(cropper.frame(), file), JSON.stringify(form)).toBeLessThan(APART);
        cropper.unmount();
      }
    },
    60_000,
  );

  it('after a handle, a throw, a pinch of the wheel and a turn of the ruler', async () => {
    const cropper = await opened({
      children: [<ImageCropperStage key="stage" />, <ImageCropperStraighten key="straighten" />],
      src: await charted(1020, 680),
    });
    const corner = cropper.handleOf('se').getBoundingClientRect();
    const from = { x: corner.left + corner.width / 2, y: corner.top + corner.height / 2 };
    const check = async (after: string) => {
      await cropper.settled();
      const file = await cropper.handle.toBlob({ type: 'image/png' });
      expect(await apart(cropper.frame(), file), after).toBeLessThan(APART);
    };

    await mouse('mousePressed', from.x, from.y);
    await mouse('mouseMoved', from.x - 110, from.y - 40);
    await mouse('mouseReleased', from.x - 110, from.y - 40);
    await check('a handle');

    const { left, top, width, height } = cropper.frame();
    const middle = { x: left + width / 2, y: top + height / 2 };
    await mouse('mousePressed', middle.x, middle.y);
    for (let step = 1; step <= 4; step += 1) {
      await mouse('mouseMoved', middle.x - step * 12, middle.y - step * 6);
      await pause(16);
    }
    await mouse('mouseReleased', middle.x - 48, middle.y - 24);
    await check('a throw');

    await mouse('mouseWheel', left + 40, top + 30, { deltaX: 0, deltaY: -180 });
    await pause(250);
    await check('the wheel');

    const ruler = cropper.partOf('ruler').getBoundingClientRect();
    const needle = { x: ruler.left + ruler.width / 2, y: ruler.top + ruler.height / 2 };
    await mouse('mousePressed', needle.x, needle.y);
    await mouse('mouseMoved', needle.x - 63, needle.y);
    await mouse('mouseReleased', needle.x - 63, needle.y);
    await check('the ruler');
  }, 60_000);
});

describe('the picture never trembles', () => {
  it('goes straight from one format to the other', async () => {
    const src = await quarters(1800, 1200);
    const { frame, picture, rerender } = await opened({ aspectRatio: 16 / 9, src });

    rerender({ aspectRatio: 9 / 16, src });
    const frames = await recorded(600, () => [
      frame().width,
      frame().height,
      picture().width,
      picture().height,
    ]);

    expect(frames.length).toBeGreaterThan(10);
    expect(frames.at(-1)![0]).toBeLessThan(frames[0]![0]!);
    for (const channel of [0, 1, 2, 3]) {
      expect(reversals(frames.map((values) => values[channel]!))).toBe(0);
    }
  });

  it('turns around its center, however few pixels it has', async () => {
    const { frame, partOf, picture } = await opened({
      aspectRatio: 1,
      children: [<ImageCropperStage key="stage" />, <ImageCropperStraighten key="straighten" />],
      src: await quarters(90, 60),
    });
    const ruler = partOf('ruler').getBoundingClientRect();
    const from = { x: ruler.left + ruler.width / 2, y: ruler.top + ruler.height / 2 };
    const away: number[] = [];

    await mouse('mousePressed', from.x, from.y);
    for (let step = 1; step <= 24; step += 1) {
      await mouse('mouseMoved', from.x - step * 3, from.y);
      const [view, drawn] = [frame(), picture()];
      away.push(
        Math.abs(drawn.left + drawn.width / 2 - view.left - view.width / 2),
        Math.abs(drawn.top + drawn.height / 2 - view.top - view.height / 2),
      );
    }
    await mouse('mouseReleased', from.x - 72, from.y);

    expect(Math.max(...away)).toBeLessThan(0.6);
  });

  it('is caught where it is by a finger that lands while it still moves', async () => {
    const { frame, picture } = await opened({
      aspectRatio: 1,
      defaultValue: { ...PLAIN, x: 600, y: 500, width: 200, height: 200 },
      src: await quarters(1600, 1200),
    });
    const { left, top, width } = frame();
    const middle = { x: left + width / 2, y: top + width / 2 };

    await mouse('mousePressed', middle.x, middle.y);
    for (let step = 1; step <= 5; step += 1) {
      await mouse('mouseMoved', middle.x + step * 24, middle.y);
      await pause(16);
    }
    await mouse('mouseReleased', middle.x + 120, middle.y);
    await pause(60);
    const flying = picture().left;
    await mouse('mousePressed', middle.x, middle.y);
    await mouse('mouseMoved', middle.x + 1, middle.y);
    const caught = picture().left;
    await pause(300);

    expect(Math.abs(caught - flying)).toBeLessThan(30);
    expect(picture().left).toBeCloseTo(caught, 0);
    await mouse('mouseReleased', middle.x + 1, middle.y);
  });
});

/** A cropper with its picture open, and what a test reads of it. */
async function opened(props: ImageCropperProps) {
  const handle = createRef<ImageCropperHandle>();
  let value: ImageCrop | null = null;
  const cropper = (given: ImageCropperProps) => (
    <div style={{ ...MOTION, inlineSize: 400 }}>
      <ImageCropper
        {...given}
        handle={handle}
        onValueChange={(next) => {
          value = next;
        }}
      />
    </div>
  );
  const { container, rerender, unmount } = render(cropper(props));
  const part = (name: string) => container.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
  await vi.waitFor(
    () => expect(container.querySelector('[data-ui="image-cropper"][data-ready]')).not.toBeNull(),
    { timeout: 20_000 },
  );

  return {
    crop: () => value ?? props.defaultValue ?? null,
    frame: () => part('frame').getBoundingClientRect(),
    handle: handle.current!,
    handleOf: (at: string) => container.querySelector<HTMLElement>(`[data-handle="${at}"]`)!,
    partOf: part,
    picture: () => part('picture').getBoundingClientRect(),
    rerender: (given: ImageCropperProps) => rerender(cropper(given)),
    settled: async () => {
      let before = '';
      for (let still = 0; still < 4;) {
        await pause(30);
        const now = part('picture').style.transform + part('viewport').style.cssText;
        still = now === before ? still + 1 : 0;
        before = now;
      }
    },
    stage: () => part('stage').getBoundingClientRect(),
    unmount,
  };
}

/** What is read at every frame drawn in a stretch of time. */
async function recorded(milliseconds: number, read: () => number[]): Promise<number[][]> {
  const frames: number[][] = [];
  const start = performance.now();
  while (performance.now() - start < milliseconds) {
    frames.push(read());
    await new Promise(requestAnimationFrame);
  }

  return frames;
}

/** How many times a run of numbers turns back by more than a tenth of a pixel. */
function reversals(values: number[]): number {
  const steps = values.slice(1).map((value, index) => value - values[index]!);
  const signs = steps.filter((step) => Math.abs(step) > 0.1).map(Math.sign);

  return signs.slice(1).filter((sign, index) => sign !== signs[index]).length;
}

/**
 * A picture that says its own places: red goes from left to right, green from
 * top to bottom, and blue is a dot at every 50 pixels.
 */
async function charted(width: number, height: number): Promise<Blob> {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const context = canvas.getContext('2d')!;
  const image = context.createImageData(width, height);
  for (let index = 0; index < width * height; index += 1) {
    const [x, y] = [index % width, Math.floor(index / width)];
    const dot = Math.hypot((x % 50) - 25, (y % 50) - 25) < 7 ? 255 : 0;
    image.data.set([(x / width) * 255, (y / height) * 255, dot, 255], index * 4);
  }
  context.putImageData(image, 0, 0);

  return blobOf(canvas, 'image/png');
}

/** What the screen shows in a box of the page. */
async function captured(box: DOMRect): Promise<Blob> {
  const offset = window.frameElement?.getBoundingClientRect();
  const scale = offset === undefined ? 1 : offset.width / window.innerWidth;
  const { data } = (await cdp().send('Page.captureScreenshot', {
    format: 'png',
    clip: {
      x: (offset?.left ?? 0) + box.left * scale,
      y: (offset?.top ?? 0) + box.top * scale,
      width: box.width * scale,
      height: box.height * scale,
      scale: 2,
    },
  })) as { data: string };

  return new Blob([Uint8Array.from(atob(data), (char) => char.charCodeAt(0))], {
    type: 'image/png',
  });
}

/**
 * How far apart, in pixels of the page, the frame and the file show the same
 * dots. The colors around them say first that they are the same dots.
 */
async function apart(box: DOMRect, file: Blob): Promise<number> {
  const [seen, saved] = [await pixelsOf(await captured(box)), await pixelsOf(file)];
  const dots = dotsOf(saved, box, 0.36);
  const others = dotsOf(seen, box, 0.42);
  const gaps = dots.map((dot) => {
    const near = others.reduce((best, other) =>
      Math.hypot(other.x - dot.x, other.y - dot.y) < Math.hypot(best.x - dot.x, best.y - dot.y)
        ? other
        : best,
    );
    expect(Math.hypot(near.red - dot.red, near.green - dot.green)).toBeLessThan(8);

    return Math.hypot(near.x - dot.x, near.y - dot.y);
  });
  expect(gaps.length).toBeGreaterThan(3);

  return Math.max(...gaps);
}

async function pixelsOf(file: Blob): Promise<ImageData> {
  const bitmap = await createImageBitmap(file);
  const { width, height } = bitmap;
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const context = canvas.getContext('2d')!;
  context.drawImage(bitmap, 0, 0);

  return context.getImageData(0, 0, width, height);
}

/** The middle and the color of every dot this near to the center, in pixels of a box. */
function dotsOf({ data, height, width }: ImageData, box: DOMRect, reach: number) {
  const met = new Uint8Array(width * height);
  const dots: { x: number; y: number; red: number; green: number }[] = [];

  for (let start = 0; start < width * height; start += 1) {
    if (met[start] === 1 || data[start * 4 + 2]! < 128) continue;

    const sum = { x: 0, y: 0, red: 0, green: 0, count: 0 };
    const waiting = [start];
    met[start] = 1;
    while (waiting.length > 0) {
      const at = waiting.pop()!;
      sum.x += (at % width) + 0.5;
      sum.y += Math.floor(at / width) + 0.5;
      sum.red += data[at * 4]!;
      sum.green += data[at * 4 + 1]!;
      sum.count += 1;
      /* A row ends at its edge: the next pixel in memory is on the other side of the picture. */
      const beside = [at - 1, at + 1].filter(
        (next) => Math.floor(next / width) === Math.floor(at / width),
      );
      for (const next of [...beside, at - width, at + width]) {
        if (met[next] !== 0 || data[next * 4 + 2]! < 128) continue;

        met[next] = 1;
        waiting.push(next);
      }
    }

    const [x, y] = [sum.x / sum.count / width, sum.y / sum.count / height];
    if (Math.hypot(x - 0.5, y - 0.5) > reach) continue;

    dots.push({
      x: x * box.width,
      y: y * box.height,
      red: sum.red / sum.count,
      green: sum.green / sum.count,
    });
  }

  return dots;
}

/** Red and green over blue and white. */
async function quarters(width: number, height: number): Promise<Blob> {
  const canvas = Object.assign(document.createElement('canvas'), { width, height });
  const context = canvas.getContext('2d')!;
  [RED, GREEN, BLUE, WHITE].forEach((color, index) => {
    context.fillStyle = `rgb(${color.join(' ')})`;
    context.fillRect(
      ((index % 2) * width) / 2,
      (Math.floor(index / 2) * height) / 2,
      width / 2,
      height / 2,
    );
  });

  return blobOf(canvas, 'image/png');
}

/** A JPEG kept 400 × 200, red then blue, whose EXIF asks for a quarter turn clockwise. */
async function sideways(): Promise<Blob> {
  const canvas = Object.assign(document.createElement('canvas'), { width: 400, height: 200 });
  const context = canvas.getContext('2d')!;
  context.fillStyle = 'rgb(255 0 0)';
  context.fillRect(0, 0, 200, 200);
  context.fillStyle = 'rgb(0 0 255)';
  context.fillRect(200, 0, 200, 200);
  const jpeg = new Uint8Array(await (await blobOf(canvas, 'image/jpeg')).arrayBuffer());
  const tiff = [0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 1, 0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, 6, 0, 0];
  const exif = [0x45, 0x78, 0x69, 0x66, 0, 0, ...tiff, 0, 0, 0, 0];
  const segment = new Uint8Array([0xff, 0xe1, 0, exif.length + 2, ...exif]);

  return new Blob([jpeg.slice(0, 2), segment, jpeg.slice(2)], { type: 'image/jpeg' });
}

function blobOf(canvas: HTMLCanvasElement, type: string): Promise<Blob> {
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob!), type, 0.95));
}

/** The color at the middle of a file. */
async function colorOf(file: Blob): Promise<number[]> {
  const bitmap = await createImageBitmap(file);
  const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 });
  const context = canvas.getContext('2d')!;
  context.drawImage(bitmap, -Math.floor(bitmap.width / 2), -Math.floor(bitmap.height / 2));

  return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
}

async function sizeOf(file: Blob): Promise<number[]> {
  const bitmap = await createImageBitmap(file);

  return [bitmap.width, bitmap.height];
}

function near(color: number[], expected: number[]): boolean {
  return color.every((channel, index) => Math.abs(channel - (expected[index] ?? 0)) < 12);
}

async function mouse(
  type: 'mousePressed' | 'mouseMoved' | 'mouseReleased' | 'mouseWheel',
  x: number,
  y: number,
  extra: Record<string, unknown> = {},
) {
  const offset = window.frameElement?.getBoundingClientRect();
  const scale = offset === undefined ? 1 : offset.width / window.innerWidth;
  await cdp().send('Input.dispatchMouseEvent', {
    type,
    x: (offset?.left ?? 0) + x * scale,
    y: (offset?.top ?? 0) + y * scale,
    button: type === 'mouseWheel' ? 'none' : 'left',
    buttons: type === 'mousePressed' || type === 'mouseMoved' ? 1 : 0,
    clickCount: 1,
    ...extra,
  });
}

function pause(milliseconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, milliseconds);
  });
}
