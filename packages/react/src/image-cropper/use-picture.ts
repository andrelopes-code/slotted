import { useCallback, useEffect, useRef, useState } from 'react';

import type { ImageCropperStatus } from './image-cropper.types';

interface Size {
  readonly width: number;
  readonly height: number;
}

interface Opened {
  readonly src: string | Blob;
  readonly size: Size | null;
}

export interface Picture {
  readonly url: string | undefined;
  readonly size: Size | null;
  readonly status: ImageCropperStatus;
  open(picture: HTMLImageElement): void;
  fail(): void;
}

/** The address a picture is read from, and its size once the browser opened it. */
export function usePicture(src: string | Blob, onOpenError: (() => void) | undefined): Picture {
  const [opened, setOpened] = useState<Opened | null>(null);
  const [blobUrl, setBlobUrl] = useState<{ src: Blob; url: string } | null>(null);
  const latest = useRef({ src, onOpenError });
  latest.current = { src, onOpenError };

  useEffect(() => {
    if (typeof src === 'string') return;

    const url = URL.createObjectURL(src);
    setBlobUrl({ src, url });

    return () => URL.revokeObjectURL(url);
  }, [src]);

  const fail = useCallback(() => {
    setOpened({ src: latest.current.src, size: null });
    latest.current.onOpenError?.();
  }, []);

  const open = useCallback(
    (picture: HTMLImageElement) => {
      const from = latest.current.src;
      const size = { width: picture.naturalWidth, height: picture.naturalHeight };
      if (size.width === 0 || size.height === 0) {
        fail();
        return;
      }

      const show = () => {
        if (latest.current.src === from) setOpened({ src: from, size });
      };
      /* Decoded before it is shown, so a large photograph never arrives in stripes. */
      if ('decode' in picture) picture.decode().then(show, show);
      else show();
    },
    [fail],
  );

  const current = opened?.src === src ? opened : null;
  const ownUrl = blobUrl?.src === src ? blobUrl.url : undefined;
  let status: ImageCropperStatus = 'loading';
  if (current !== null) status = current.size === null ? 'error' : 'ready';

  return {
    url: typeof src === 'string' ? src : ownUrl,
    size: current?.size ?? null,
    status,
    open,
    fail,
  };
}
