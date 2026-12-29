import type { ImageCropperMessages, PartialMessages } from '@slotted/core/i18n';
import type {
  CropAxis,
  CropFit,
  CropImageOptions,
  CropShape,
  ImageCrop,
} from '@slotted/core/image-cropper';
import type { ChangeRequest } from '@slotted/core/state';
import type { ComponentPropsWithRef, ReactNode, Ref } from 'react';

import type { ButtonProps, IconButtonProps } from '../button';

export type { CropAxis, CropFit, CropImageOptions, CropShape, ImageCrop };

/** When the thirds are drawn over the crop: while it moves, always or never. */
export type ImageCropperGrid = 'auto' | 'always' | 'none';
export type ImageCropperStatus = 'loading' | 'ready' | 'error';
export type ImageCropperValueRequest = ChangeRequest<ImageCrop | null>;

/** What an application sets once for every cropper under it. */
export interface ImageCropperDefaults {
  grid?: ImageCropperGrid | undefined;
  maxZoom?: number | undefined;
  messages?: PartialMessages<ImageCropperMessages> | undefined;
  zoomStep?: number | undefined;
}

export interface ImageCropperDefaultsProviderProps extends ImageCropperDefaults {
  children?: ReactNode | undefined;
}

/** What `handle` reaches, and what a control of your own calls. */
export interface ImageCropperHandle {
  /** Cuts the picture and gives the file. Rejects when the picture is not open, or cannot be read back. */
  toBlob: (options?: CropImageOptions) => Promise<Blob>;
  /** 1 is the largest crop. */
  zoomTo: (zoom: number) => void;
  /** Turns the picture a quarter, clockwise unless told otherwise. */
  rotate: (direction?: 'clockwise' | 'counterclockwise') => void;
  /** Turns the picture to an angle, in clockwise degrees. */
  rotateTo: (degrees: number) => void;
  flip: (axis: CropAxis) => void;
  /** Back to the crop the picture opened with. */
  reset: () => void;
}

export interface ImageCropperProps
  extends Omit<ComponentPropsWithRef<'div'>, 'defaultValue' | 'onError'>, ImageCropperDefaults {
  /** The address of the picture, or the `File` the person chose. */
  src: string | Blob;
  /** Width over height. Absent, the person decides, and the crop has handles. */
  aspectRatio?: number | undefined;
  /** `circle` shows the crop as an avatar will be drawn, and is square unless `aspectRatio` says otherwise. */
  shape?: CropShape | undefined;
  /** `contain` lets the whole picture stand inside the crop, with ground around it. */
  fit?: CropFit | undefined;

  /** The crop, in pixels of the picture. Present means controlled; `null` is no crop yet. */
  value?: ImageCrop | null | undefined;
  /** The crop the first picture opens with: one saved before. */
  defaultValue?: ImageCrop | null | undefined;
  /** Runs on every move, and once with the reason `programmatic` when the picture opens. */
  onValueChange?:
    ((value: ImageCrop | null, request: ImageCropperValueRequest) => void) | undefined;
  /** Runs once when a gesture ends or a control did its work. */
  onValueCommit?: ((value: ImageCrop) => void) | undefined;

  /** The smallest crop accepted, in pixels of the picture. The zoom stops there. */
  minWidth?: number | undefined;
  minHeight?: number | undefined;
  disabled?: boolean | undefined;
  /** Needed to export a picture of another origin, whose server must allow it. */
  crossOrigin?: 'anonymous' | 'use-credentials' | undefined;
  /** The browser could not open the picture. */
  onOpenError?: (() => void) | undefined;
  handle?: Ref<ImageCropperHandle> | undefined;
  /** The parts, arranged by the consumer. Absent, the stage and one row of controls. */
  children?: ReactNode | undefined;
}

export type ImageCropperStageProps = Omit<ComponentPropsWithRef<'div'>, 'children'>;
export type ImageCropperControlsProps = ComponentPropsWithRef<'div'>;
export type ImageCropperZoomProps = Omit<ComponentPropsWithRef<'div'>, 'children'>;
export type ImageCropperStraightenProps = Omit<ComponentPropsWithRef<'div'>, 'children'>;
export type ImageCropperPreviewProps = Omit<ComponentPropsWithRef<'div'>, 'children'>;

type ActionProps = Omit<IconButtonProps, 'aria-label' | 'aria-labelledby' | 'children'> & {
  'aria-label'?: string | undefined;
  children?: ReactNode | undefined;
};

export interface ImageCropperRotateProps extends ActionProps {
  /** Clockwise by default. */
  direction?: 'clockwise' | 'counterclockwise' | undefined;
}

export interface ImageCropperFlipProps extends ActionProps {
  /** Horizontal by default. */
  axis?: CropAxis | undefined;
}

export type ImageCropperResetProps = Omit<ButtonProps, 'children'> & {
  children?: ReactNode | undefined;
};
