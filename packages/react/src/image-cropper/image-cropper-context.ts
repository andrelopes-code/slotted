import type { FamilyTranslator, ImageCropperMessages } from '@slotted/core/i18n';
import type { CropRules, CropStageHandle, ImageCrop } from '@slotted/core/image-cropper';
import type { ChangeReason } from '@slotted/core/state';
import { createContext, useContext } from 'react';
import type { RefObject } from 'react';

import type {
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperStatus,
} from './image-cropper.types';

/** What a control of your own reads and calls. */
export interface ImageCropperState extends ImageCropperHandle {
  readonly status: ImageCropperStatus;
  readonly value: ImageCrop | null;
  /** The size of the picture, once it is open. */
  readonly size: { readonly width: number; readonly height: number } | null;
  readonly zoom: number;
  /** The highest zoom the picture and the smallest crop leave. */
  readonly maxZoom: number;
  /** The picture is smaller than the smallest crop accepted. */
  readonly undersized: boolean;
  /** The crop is not the one the picture opened with. */
  readonly changed: boolean;
  readonly disabled: boolean;
}

export interface ImageCropperContextValue extends ImageCropperState {
  readonly url: string | undefined;
  readonly crossOrigin: 'anonymous' | 'use-credentials' | undefined;
  readonly grid: ImageCropperGrid;
  readonly resizable: boolean;
  readonly rules: CropRules;
  readonly zoomStep: number;
  readonly t: FamilyTranslator<ImageCropperMessages>;
  /** Written by the stage, which owns the gestures. */
  readonly controller: RefObject<CropStageHandle | null>;
  readonly image: RefObject<HTMLImageElement | null>;
  open(picture: HTMLImageElement): void;
  fail(): void;
  request(crop: ImageCrop, reason: ChangeReason, source?: unknown): void;
  commit(crop: ImageCrop): void;
}

export const ImageCropperContext = createContext<ImageCropperContextValue | null>(null);

/** The crop, the zoom and the actions of the cropper around this component, for a control of your own. */
export function useImageCropper(): ImageCropperState {
  return useImageCropperParts();
}

/** What the family's own parts read. */
export function useImageCropperParts(): ImageCropperContextValue {
  const context = useContext(ImageCropperContext);
  if (context === null)
    throw new Error('An image-cropper part is rendered outside <ImageCropper>.');

  return context;
}
