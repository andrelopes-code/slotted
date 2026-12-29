import { describe, expect, it } from 'vitest';

import {
  acceptedCrop,
  cropAt,
  cropBounds,
  cropPlace,
  cropView,
  cropZoom,
  drawnCrop,
  fitCrop,
  flipCrop,
  highestZoom,
  isUndersized,
  largestCrop,
  moveCrop,
  normalAngle,
  quarterTurnCrop,
  resizeCrop,
  straightenAngle,
  turnCrop,
  wholeCrop,
  zoomCrop,
} from './geometry';
import type { CropRules, ImageCrop } from './geometry';

const LANDSCAPE = { width: 1200, height: 800 };
const square = rules({ aspectRatio: 1 });
const free = rules({});

describe('the largest crop', () => {
  it('takes the whole short side of the picture for a square', () => {
    expect(largestCrop(LANDSCAPE, square)).toMatchObject({ x: 200, y: 0, width: 800, height: 800 });
  });

  it('is the whole picture in a free ratio', () => {
    expect(largestCrop(LANDSCAPE, free)).toMatchObject({ x: 0, y: 0, width: 1200, height: 800 });
  });

  it('holds the whole picture and the ground around it with contain', () => {
    const crop = largestCrop(LANDSCAPE, rules({ aspectRatio: 1, fit: 'contain' }));

    expect(crop).toMatchObject({ x: 0, y: -200, width: 1200, height: 1200 });
  });
});

describe('moving and zooming', () => {
  it('stops at the edge of the picture', () => {
    const crop = moveCrop(largestCrop(LANDSCAPE, square), { x: 900, y: 50 }, LANDSCAPE, square);

    expect(crop).toMatchObject({ x: 400, y: 0 });
  });

  it('keeps the spot under the pointer', () => {
    const start = largestCrop(LANDSCAPE, square);
    const spot = { x: 0.25, y: 0.75 };
    const crop = zoomCrop(start, 2, LANDSCAPE, square, spot);

    expect(cropZoom(crop, LANDSCAPE, 'cover')).toBeCloseTo(2);
    expect(crop.x + spot.x * crop.width).toBeCloseTo(start.x + spot.x * start.width);
    expect(crop.y + spot.y * crop.height).toBeCloseTo(start.y + spot.y * start.height);
  });

  it('stops where the smallest crop is reached, before the highest zoom', () => {
    const limited = rules({ aspectRatio: 1, minWidth: 400, minHeight: 400 });
    const start = largestCrop(LANDSCAPE, limited);

    expect(highestZoom(start, LANDSCAPE, limited)).toBe(2);
    expect(zoomCrop(start, 4, LANDSCAPE, limited).width).toBe(400);
  });

  it('leaves a picture smaller than the smallest crop whole, and says so', () => {
    const large = rules({ aspectRatio: 1, minWidth: 1000 });
    const start = largestCrop(LANDSCAPE, large);

    expect(isUndersized(start, LANDSCAPE, large)).toBe(true);
    expect(zoomCrop(start, 3, LANDSCAPE, large).width).toBe(800);
  });
});

describe('turning', () => {
  it('leaves no corner of the frame outside the picture, at any angle', () => {
    for (let angle = -180; angle <= 180; angle += 7) {
      const moved = moveCrop(
        zoomCrop(largestCrop(LANDSCAPE, square), 1.4, LANDSCAPE, square),
        { x: 400, y: 400 },
        LANDSCAPE,
        square,
      );

      expect(outside(turnCrop(moved, angle, LANDSCAPE, square))).toBeLessThan(0.01);
    }
  });

  it('gives the crop back when the angle comes back', () => {
    const start = largestCrop(LANDSCAPE, square);
    const there = turnCrop(start, 20, LANDSCAPE, square);
    const back = turnCrop(there, 0, LANDSCAPE, square);

    expect(there.width).toBeLessThan(start.width);
    close(back, start);
  });

  it('turns a free crop with the picture, over the same pixels', () => {
    const start: ImageCrop = {
      ...largestCrop(LANDSCAPE, free),
      x: 100,
      y: 50,
      width: 600,
      height: 300,
    };
    const turned = quarterTurnCrop(start, 1, LANDSCAPE, free);

    expect(turned).toMatchObject({ width: 300, height: 600, rotation: 90 });
    expect(turned.x).toBeCloseTo(800 - 50 - 300);
    expect(turned.y).toBeCloseTo(100);
  });

  it('comes back to the start after four quarters', () => {
    let crop = zoomCrop(largestCrop(LANDSCAPE, square), 2, LANDSCAPE, square);
    const start = crop;
    for (let quarter = 0; quarter < 4; quarter += 1) {
      crop = quarterTurnCrop(crop, 1, LANDSCAPE, square);
    }

    close(crop, start);
  });
});

describe('mirroring', () => {
  it('mirrors what the frame shows, and gives it back the second time', () => {
    const start = { ...turnCrop(largestCrop(LANDSCAPE, square), 10, LANDSCAPE, square) };
    const once = flipCrop(start, 'horizontal', LANDSCAPE);

    expect(once).toMatchObject({ flipX: true, rotation: -10 });
    close(flipCrop(once, 'horizontal', LANDSCAPE), start);
  });

  it('moves nothing of the view but the mirror itself', () => {
    const start = moveCrop(
      zoomCrop(
        turnCrop(largestCrop(LANDSCAPE, square), 90, LANDSCAPE, square),
        2,
        LANDSCAPE,
        square,
      ),
      { x: 60, y: 90 },
      LANDSCAPE,
      square,
    );
    const before = cropView(start, LANDSCAPE);
    const after = cropView(flipCrop(start, 'horizontal', LANDSCAPE), LANDSCAPE, before.rotation);

    expect(after.flipX).toBe(true);
    for (const key of ['x', 'y', 'span', 'rotation'] as const) {
      expect(after[key]).toBeCloseTo(before[key]);
    }
  });
});

describe('resizing', () => {
  const start: ImageCrop = {
    ...largestCrop(LANDSCAPE, free),
    x: 300,
    y: 200,
    width: 400,
    height: 300,
  };

  it('moves the edges of the handle and leaves the others', () => {
    const crop = resizeCrop(start, 'nw', { x: -100, y: 50 }, LANDSCAPE, free);

    expect(crop).toMatchObject({ x: 200, y: 250, width: 500, height: 250 });
  });

  it('stops each axis at its own edge of the picture', () => {
    const crop = resizeCrop(start, 'se', { x: 5000, y: 20 }, LANDSCAPE, free);

    expect(crop.x + crop.width).toBeCloseTo(1200, 2);
    expect(crop.height).toBeCloseTo(320);
  });

  it('stops at the smallest crop and never turns inside out', () => {
    const limited = rules({ minWidth: 320, minHeight: 200 });
    const crop = resizeCrop(start, 'se', { x: -5000, y: -5000 }, LANDSCAPE, limited);

    expect(crop.width).toBeCloseTo(320, 1);
    expect(crop.height).toBeCloseTo(200, 1);
  });

  it('stays over a picture that leans', () => {
    const leaning = turnCrop(start, 15, LANDSCAPE, free);
    const crop = resizeCrop(leaning, 'ne', { x: 5000, y: -5000 }, LANDSCAPE, free);

    expect(crop.width).toBeGreaterThan(leaning.width);
    expect(outside(crop)).toBeLessThan(0.01);
  });
});

describe('fitting a value', () => {
  it('keeps the center and the zoom when the ratio changes', () => {
    const start = zoomCrop(largestCrop(LANDSCAPE, square), 2, LANDSCAPE, square);
    const wide = fitCrop(start, LANDSCAPE, rules({ aspectRatio: 16 / 9 }));

    expect(wide.width / wide.height).toBeCloseTo(16 / 9);
    expect(cropZoom(wide, LANDSCAPE, 'cover')).toBeCloseTo(2);
    expect(wide.x + wide.width / 2).toBeCloseTo(600);
  });

  it('leaves its own whole pixels alone', () => {
    const wide = rules({ aspectRatio: 16 / 9 });
    for (const zoom of [1, 1.37, 2.9]) {
      const crop = wholeCrop(
        zoomCrop(largestCrop(LANDSCAPE, wide), zoom, LANDSCAPE, wide),
        LANDSCAPE,
      );

      for (const key of ['x', 'y', 'width', 'height'] as const) {
        expect(Number.isInteger(crop[key])).toBe(true);
      }
      expect(wholeCrop(fitCrop(crop, LANDSCAPE, wide), LANDSCAPE)).toEqual(crop);
    }
  });

  it('answers a value from another picture with a crop of this one', () => {
    const crop = fitCrop(
      { x: 9000, y: 9000, width: 4000, height: 4000, rotation: 0, flipX: false, flipY: false },
      LANDSCAPE,
      square,
    );

    expect(crop).toMatchObject({ x: 400, y: 0, width: 800, height: 800 });
  });
});

describe('angles', () => {
  it('reads any angle inside one turn', () => {
    expect([190, -190, 360, -180, 540].map(normalAngle)).toEqual([-170, 170, 0, 180, 180]);
  });

  it('reads the lean apart from the quarter turns', () => {
    expect(straightenAngle(100)).toBe(10);
    expect(straightenAngle(-95)).toBe(-5);
    expect(straightenAngle(45, 44)).toBe(45);
    expect(straightenAngle(45, -44)).toBe(-45);
  });

  it('paints a turn on the shortest way from the angle before', () => {
    const crop = { ...largestCrop(LANDSCAPE, square), rotation: -90 };

    expect(cropView(crop, LANDSCAPE, 180).rotation).toBe(270);
  });
});

describe('a value', () => {
  const value = { ...largestCrop(LANDSCAPE, square), x: 40 };

  it('is the largest crop when there is none', () => {
    expect(acceptedCrop(null, LANDSCAPE, square)).toMatchObject({ x: 200, width: 800 });
  });

  it('stays as it was written while it is a pixel off the rules, and no more', () => {
    const near = { ...value, height: 799 };

    expect(acceptedCrop(near, LANDSCAPE, square)).toBe(near);
    expect(acceptedCrop({ ...value, height: 700 }, LANDSCAPE, square)).toMatchObject({
      width: expect.closeTo(700, 0),
      height: expect.closeTo(700, 0),
    });
  });

  it('says how far along its room it stands, and the middle where it has none', () => {
    expect(cropPlace(value, LANDSCAPE)).toEqual({ x: 10, y: 50 });
  });
});

describe('what is drawn', () => {
  it.each([
    [0, false, false],
    [90, true, false],
    [-17, true, false],
    [-163, false, true],
  ])('goes to a view and back, at %d degrees', (rotation, flipX, flipY) => {
    const crop = { x: 310.4, y: 220.7, width: 402.3, height: 301.9, rotation, flipX, flipY };
    const back = cropAt(crop, cropView(crop, LANDSCAPE), LANDSCAPE);

    for (const key of ['x', 'y', 'width', 'height'] as const) {
      expect(back[key]).toBeCloseTo(crop[key], 6);
    }
  });

  it('brings a corner that whole pixels put outside back in, and keeps the rest', () => {
    const leaning = turnCrop(largestCrop(LANDSCAPE, square), 12, LANDSCAPE, square);
    const drawn = drawnCrop(leaning, LANDSCAPE);
    const far = { ...leaning, x: leaning.x - 300 };

    expect(Math.abs(drawn.width - leaning.width)).toBeLessThan(1.5);
    expect(drawnCrop(drawn, LANDSCAPE).width).toBeCloseTo(drawn.width, 6);
    expect(drawnCrop(far, LANDSCAPE)).toBe(far);
  });
});

function rules(own: Partial<CropRules>): CropRules {
  return { aspectRatio: null, fit: 'cover', maxZoom: 4, minWidth: 1, minHeight: 1, ...own };
}

function close(a: ImageCrop, b: ImageCrop) {
  for (const key of ['x', 'y', 'width', 'height', 'rotation'] as const) {
    expect(a[key]).toBeCloseTo(b[key], 5);
  }
}

/** How far the furthest corner of the frame is from the picture, in pixels. */
function outside(crop: ImageCrop): number {
  const bounds = cropBounds(LANDSCAPE, crop.rotation);
  const angle = (-crop.rotation * Math.PI) / 180;
  const corners = [
    [crop.x, crop.y],
    [crop.x + crop.width, crop.y],
    [crop.x, crop.y + crop.height],
    [crop.x + crop.width, crop.y + crop.height],
  ];

  return Math.max(
    ...corners.map(([left = 0, top = 0]) => {
      const x = left - bounds.width / 2;
      const y = top - bounds.height / 2;
      const own = {
        x: x * Math.cos(angle) - y * Math.sin(angle),
        y: x * Math.sin(angle) + y * Math.cos(angle),
      };

      return Math.max(
        Math.abs(own.x) - LANDSCAPE.width / 2,
        Math.abs(own.y) - LANDSCAPE.height / 2,
      );
    }),
  );
}
