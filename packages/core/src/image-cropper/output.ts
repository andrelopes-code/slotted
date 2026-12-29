/** The crop as a file. */

import { cropBounds, drawnCrop } from './geometry';
import type { ImageCrop } from './geometry';

export interface CropImageOptions {
  /**
   * The type written: `image/jpeg`, `image/png` or `image/webp`. The type of
   * the source by default, when a canvas writes it. A browser that does not
   * write the type asked for writes PNG: read `type` on the result.
   */
  readonly type?: string | undefined;
  /** From 0 to 1, for a type that loses detail. 0.92 by default. */
  readonly quality?: number | undefined;
  /** The crop is reduced to fit these, and never enlarged. */
  readonly maxWidth?: number | undefined;
  readonly maxHeight?: number | undefined;
  /** The color under a transparent picture. White by default under JPEG, none otherwise. */
  readonly background?: string | undefined;
}

/** The largest canvas every engine draws: Safari on a phone leaves a larger one blank. */
export const MAX_CANVAS_AREA = 4096 * 4096;

const LOSSLESS = /^image\/(png|gif|svg\+xml|avif)$/;

/**
 * Cuts a picture and returns the file. `source` is the address, the `File` or
 * the `<img>` the crop was made on. The orientation a camera wrote is applied,
 * and none of the metadata — the place, the device — is kept.
 */
export async function cropImage(
  source: string | Blob | HTMLImageElement,
  crop: ImageCrop,
  options: CropImageOptions = {},
): Promise<Blob> {
  const opened = await open(source);

  try {
    const type = options.type ?? writtenType(source);
    const canvas = draw(opened.image, crop, type, options);

    return await write(canvas, type, options.quality ?? 0.92);
  } finally {
    opened.close();
  }
}

/** The size the file is written at. */
export function croppedSize(
  crop: Pick<ImageCrop, 'width' | 'height'>,
  { maxWidth = Infinity, maxHeight = Infinity }: CropImageOptions = {},
): { width: number; height: number } {
  const scale = Math.min(
    1,
    maxWidth / crop.width,
    maxHeight / crop.height,
    Math.sqrt(MAX_CANVAS_AREA / (crop.width * crop.height)),
  );

  return {
    width: Math.max(1, Math.floor(crop.width * scale + 0.001)),
    height: Math.max(1, Math.floor(crop.height * scale + 0.001)),
  };
}

/** The type written for a source that names none: the one that loses nothing it holds. */
export function writtenType(source: string | Blob | HTMLImageElement): string {
  const type = typeOf(source);
  if (type === 'image/webp' || type === 'image/jpeg') return type;

  return LOSSLESS.test(type) ? 'image/png' : 'image/jpeg';
}

function typeOf(source: string | Blob | HTMLImageElement): string {
  if (source instanceof Blob) return source.type;

  const url = typeof source === 'string' ? source : source.src;
  const inline = /^data:([^;,]+)/.exec(url)?.[1];
  if (inline !== undefined) return inline;

  const extension = /\.(\w+)(?:[?#].*)?$/.exec(url)?.[1]?.toLowerCase();

  return extension === 'svg' ? 'image/svg+xml' : `image/${extension ?? 'jpeg'}`;
}

async function open(
  source: string | Blob | HTMLImageElement,
): Promise<{ image: HTMLImageElement; close: () => void }> {
  const given = typeof source !== 'string' && !(source instanceof Blob);
  const url = source instanceof Blob ? URL.createObjectURL(source) : null;
  const image = given ? source : new Image();
  const close = () => {
    if (url !== null) URL.revokeObjectURL(url);
  };

  try {
    if (!given) {
      image.crossOrigin = 'anonymous';
      image.src = url ?? (source as string);
    }
    await image.decode();
  } catch (cause) {
    close();
    throw new Error('The picture did not open: the browser cannot read it.', { cause });
  }

  return { image, close };
}

function draw(
  image: HTMLImageElement,
  asked: ImageCrop,
  type: string,
  options: CropImageOptions,
): HTMLCanvasElement {
  const size = { width: image.naturalWidth, height: image.naturalHeight };
  const crop = drawnCrop(asked, size);
  const bounds = cropBounds(size, crop.rotation);
  const canvas = document.createElement('canvas');
  Object.assign(canvas, croppedSize(asked, options));

  const context = canvas.getContext('2d');
  if (context === null) throw new Error('The browser gave no canvas to draw the crop on.');

  const background = options.background ?? (type === 'image/jpeg' ? '#fff' : undefined);
  if (background !== undefined) {
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

  context.imageSmoothingQuality = 'high';
  context.scale(canvas.width / crop.width, canvas.height / crop.height);
  context.translate(bounds.width / 2 - crop.x, bounds.height / 2 - crop.y);
  context.rotate((crop.rotation * Math.PI) / 180);
  context.scale(crop.flipX ? -1 : 1, crop.flipY ? -1 : 1);
  context.drawImage(image, -size.width / 2, -size.height / 2, size.width, size.height);

  return canvas;
}

function write(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const refuse = (cause?: unknown) =>
      reject(
        new Error(
          'The crop could not be written. A picture of another origin needs crossOrigin="anonymous" and a server that sends Access-Control-Allow-Origin.',
          { cause },
        ),
      );

    try {
      canvas.toBlob((blob) => (blob === null ? refuse() : resolve(blob)), type, quality);
    } catch (cause) {
      refuse(cause);
    }
  });
}
