import { inject, InjectionToken } from '@angular/core';
import { inheritDefaults } from '@slotted/core';

import type { ImageCropperDefaults } from './image-cropper.types';

/** The contract's defaults. */
export const IMAGE_CROPPER_FALLBACK: ImageCropperDefaults = {
  grid: 'auto',
  maxZoom: 4,
  messages: undefined,
  zoomStep: 0.25,
};

/**
 * The injection token that holds the defaults of every cropper; set them with
 * `provideImageCropperDefaults`.
 */
export const IMAGE_CROPPER_DEFAULTS = new InjectionToken<ImageCropperDefaults>(
  'slotted image-cropper defaults',
  { providedIn: 'root', factory: () => IMAGE_CROPPER_FALLBACK },
);

/** Sets the zoom, the grid and the words once, for every cropper under it. A cropper that states an input itself still wins. */
export function provideImageCropperDefaults(defaults: Partial<ImageCropperDefaults>) {
  return {
    provide: IMAGE_CROPPER_DEFAULTS,
    useFactory: (): ImageCropperDefaults =>
      inheritDefaults(
        inject(IMAGE_CROPPER_DEFAULTS, { skipSelf: true, optional: true }),
        IMAGE_CROPPER_FALLBACK,
        defaults,
      ),
  };
}

/** What a cropper renders as here, before it states anything of its own. */
export function injectImageCropperDefaults(): ImageCropperDefaults {
  return inject(IMAGE_CROPPER_DEFAULTS);
}
