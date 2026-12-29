import type { ImageCropperMessages, PartialMessages } from '@slotted/core/i18n';
import type {
  CropAxis,
  CropFit,
  CropImageOptions,
  CropShape,
  ImageCrop,
} from '@slotted/core/image-cropper';
import type { ChangeRequest } from '@slotted/core/state';

export type { CropAxis, CropFit, CropImageOptions, CropShape, ImageCrop };

/** When the thirds are drawn over the crop: while it moves, always or never. */
export type ImageCropperGrid = 'auto' | 'always' | 'none';
export type ImageCropperStatus = 'loading' | 'ready' | 'error';
export type ImageCropperValueRequest = ChangeRequest<ImageCrop | null>;

/** What an application sets once for every cropper under it. */
export interface ImageCropperDefaults {
  grid: ImageCropperGrid;
  maxZoom: number;
  messages: PartialMessages<ImageCropperMessages> | undefined;
  zoomStep: number;
}

/** What a template reference reaches, and what a control of your own calls. */
export interface ImageCropperHandle {
  /** Cuts the picture and gives the file. Rejects when the picture is not open, or cannot be read back. */
  toBlob(options?: CropImageOptions): Promise<Blob>;
  /** 1 is the largest crop. */
  zoomTo(zoom: number): void;
  /** Turns the picture a quarter, clockwise unless told otherwise. */
  rotate(direction?: 'clockwise' | 'counterclockwise'): void;
  /** Turns the picture to an angle, in clockwise degrees. */
  rotateTo(degrees: number): void;
  flip(axis: CropAxis): void;
  /** Back to the crop the picture opened with. */
  reset(): void;
}
