import { afterRenderEffect, computed, signal, untracked } from '@angular/core';
import type { ModelSignal, Signal } from '@angular/core';
import { acceptedCrop, sameCrop } from '@slotted/core/image-cropper';
import type { CropRules, ImageCrop } from '@slotted/core/image-cropper';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason } from '@slotted/core/state';

import type { ImageCropperValueRequest } from './image-cropper.types';

interface CropValueOptions {
  readonly src: Signal<string | Blob>;
  readonly value: ModelSignal<ImageCrop | null>;
  readonly size: Signal<Readonly<Record<'width' | 'height', number>> | null>;
  readonly rules: Signal<CropRules>;
  onRequest(request: ImageCropperValueRequest): void;
}

/** The picture a crop was made on: another picture does not take it over. */
interface Made {
  readonly src: string | Blob;
  readonly crop: ImageCrop;
}

export interface CropValue {
  readonly crop: Signal<ImageCrop | null>;
  /** The crop the picture opened with. */
  readonly initial: Signal<ImageCrop | null>;
  request(crop: ImageCrop, reason: ChangeReason, source?: unknown): void;
}

/**
 * A picture that opens asks for its first crop, and a rule that changes asks
 * for the nearest crop it accepts, both with the reason `programmatic`.
 */
export function injectCropValue(options: CropValueOptions): CropValue {
  const { rules, size, src, value } = options;
  const initial = signal<ImageCrop | null>(null);
  const made = signal<Made | null>(null);

  const crop = computed(
    () => {
      const open = size();
      if (open === null) return null;

      const [last, held] = [made(), value()];
      const isStale = last !== null && last.src !== src() && sameCrop(last.crop, held);

      return acceptedCrop(isStale ? null : held, open, rules());
    },
    { equal: sameCrop },
  );

  const request = (next: ImageCrop, reason: ChangeReason, source?: unknown) => {
    const state = createControllable<ImageCrop | null>({
      initial: untracked(value),
      onRequest: (asked) => options.onRequest(asked),
    });
    if (state.request(next, reason, source)) value.set(next);
  };

  afterRenderEffect(() => {
    const next = crop();
    const held = value();
    if (next === null) return;

    untracked(() => {
      const from = src();
      if (made()?.src !== from) initial.set(next);
      made.set({ src: from, crop: next });
      if (!sameCrop(next, held)) request(next, 'programmatic');
    });
  });

  return { crop, initial, request };
}
