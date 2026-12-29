import { afterRenderEffect, computed, linkedSignal, signal } from '@angular/core';
import type { Signal } from '@angular/core';

import type { ImageCropperStatus } from './image-cropper.types';

interface Size {
  readonly width: number;
  readonly height: number;
}

export interface CropPicture {
  readonly url: Signal<string | null>;
  readonly size: Signal<Size | null>;
  readonly status: Signal<ImageCropperStatus>;
  open(picture: HTMLImageElement): void;
  fail(): void;
}

/** The address a picture is read from, and its size once the browser opened it. */
export function injectCropPicture(
  src: Signal<string | Blob>,
  onOpenError: () => void,
): CropPicture {
  const blobUrl = signal<string | null>(null);
  /* Another picture starts from nothing. */
  const opened = linkedSignal<string | Blob, { size: Size | null } | null>({
    source: src,
    computation: () => null,
  });
  const size = computed(() => opened()?.size ?? null, { equal: sameSize });

  afterRenderEffect((onCleanup) => {
    const picture = src();
    if (typeof picture === 'string') return;

    const url = URL.createObjectURL(picture);
    blobUrl.set(url);
    onCleanup(() => {
      URL.revokeObjectURL(url);
      blobUrl.set(null);
    });
  });

  const fail = () => {
    opened.set({ size: null });
    onOpenError();
  };

  return {
    url: computed(() => {
      const picture = src();

      return typeof picture === 'string' ? picture : blobUrl();
    }),
    size,
    status: computed(() => {
      if (opened() === null) return 'loading';

      return size() === null ? 'error' : 'ready';
    }),
    fail,
    open: (picture) => {
      const from = src();
      const { naturalHeight: height, naturalWidth: width } = picture;
      if (width === 0 || height === 0) {
        fail();
        return;
      }

      const show = () => {
        if (src() === from) opened.set({ size: { width, height } });
      };
      /* Decoded before it is shown, so a large photograph never arrives in stripes. */
      if ('decode' in picture) picture.decode().then(show, show);
      else show();
    },
  };
}

function sameSize(a: Size | null, b: Size | null): boolean {
  return a === b || (a?.width === b?.width && a?.height === b?.height);
}
