import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `image-cropper` writes on its own. */
export interface ImageCropperMessages {
  /** The cropper's own name, for a reader of the screen. */
  readonly label: Message;
  /** The frame, which the arrows move over the picture. */
  readonly position: Message;
  /** What kind of control the frame is. */
  readonly positionRole: Message;
  /** Where the crop stands; `{x}` and `{y}` are whole percentages of the way across and down. */
  readonly positionValue: Message<{ x: number; y: number }>;
  /** The end edge of a crop in a free ratio. */
  readonly cropWidth: Message;
  /** The bottom edge of a crop in a free ratio. */
  readonly cropHeight: Message;
  /** A length of the picture. */
  readonly pixels: Message<{ count: number }>;
  /** The size of a free crop, drawn over it while it changes. */
  readonly dimensions: Message<{ width: number; height: number }>;
  readonly zoom: Message;
  readonly zoomIn: Message;
  readonly zoomOut: Message;
  /** The ruler that levels the picture. */
  readonly straighten: Message;
  /** An angle in degrees. */
  readonly angle: Message<{ degrees: number }>;
  readonly rotateClockwise: Message;
  readonly rotateCounterclockwise: Message;
  readonly flipHorizontal: Message;
  readonly flipVertical: Message;
  /** Back to the crop the picture opened with. */
  readonly reset: Message;
  /** Announced after a turn. */
  readonly turned: Message<{ degrees: number }>;
  readonly loading: Message;
  /** In place of a picture the browser could not open. */
  readonly error: Message;
}

export const en: ImageCropperMessages = {
  label: 'Crop picture',
  position: 'Crop position',
  positionRole: '2D slider',
  positionValue: '{x}% across, {y}% down',
  cropWidth: 'Crop width',
  cropHeight: 'Crop height',
  pixels: '{count, plural, one {# pixel} other {# pixels}}',
  dimensions: '{width} × {height}',
  zoom: 'Zoom',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  straighten: 'Straighten',
  angle: '{degrees}°',
  rotateClockwise: 'Rotate right',
  rotateCounterclockwise: 'Rotate left',
  flipHorizontal: 'Flip horizontally',
  flipVertical: 'Flip vertically',
  reset: 'Reset',
  turned: 'Picture turned to {degrees}°',
  loading: 'Opening the picture',
  error: 'This picture didn’t open',
};

/**
 * The words `image-cropper` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const imageCropperMessages: MessageFamily<'imageCropper', ImageCropperMessages> = {
  name: 'imageCropper',
  base: en,
};
