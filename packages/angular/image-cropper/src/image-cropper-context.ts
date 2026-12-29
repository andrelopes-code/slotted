import { inject, InjectionToken } from '@angular/core';
import type { Signal, WritableSignal } from '@angular/core';
import type { FamilyTranslator, ImageCropperMessages } from '@slotted/core/i18n';
import type { CropRules, CropStageHandle, ImageCrop } from '@slotted/core/image-cropper';
import type { ChangeReason } from '@slotted/core/state';

import type {
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperStatus,
} from './image-cropper.types';

/** What a control of your own reads and calls. */
export interface ImageCropperState extends ImageCropperHandle {
  readonly status: Signal<ImageCropperStatus>;
  readonly value: Signal<ImageCrop | null>;
  /** The size of the picture, once it is open. */
  readonly size: Signal<{ readonly width: number; readonly height: number } | null>;
  readonly zoom: Signal<number>;
  /** The highest zoom the picture and the smallest crop leave. */
  readonly maxZoom: Signal<number>;
  /** The picture is smaller than the smallest crop accepted. */
  readonly undersized: Signal<boolean>;
  /** The crop is not the one the picture opened with. */
  readonly changed: Signal<boolean>;
  readonly disabled: Signal<boolean>;
}

/** What the family's own parts read. */
export interface ImageCropperParts extends ImageCropperState {
  readonly url: Signal<string | null>;
  readonly crossOrigin: Signal<'anonymous' | 'use-credentials' | undefined>;
  readonly grid: Signal<ImageCropperGrid>;
  readonly resizable: Signal<boolean>;
  readonly rules: Signal<CropRules>;
  readonly zoomStep: Signal<number>;
  readonly t: FamilyTranslator<ImageCropperMessages>;
  /** Written by the stage, which owns the gestures and the picture they move. */
  readonly controller: WritableSignal<CropStageHandle | null>;
  readonly image: WritableSignal<HTMLImageElement | null>;
  open(picture: HTMLImageElement): void;
  fail(): void;
  request(crop: ImageCrop, reason: ChangeReason, source?: unknown): void;
  commit(crop: ImageCrop): void;
}

export const IMAGE_CROPPER_PARTS = new InjectionToken<ImageCropperParts>(
  'slotted image-cropper parts',
);

/** The crop, the zoom and the actions of the cropper around this component, for a control of your own. */
export function injectImageCropper(): ImageCropperState {
  return injectImageCropperParts();
}

/** What the family's own parts read. */
export function injectImageCropperParts(): ImageCropperParts {
  const parts = inject(IMAGE_CROPPER_PARTS, { optional: true });
  if (parts === null) throw new Error('An image-cropper part is rendered outside slImageCropper.');

  return parts;
}
