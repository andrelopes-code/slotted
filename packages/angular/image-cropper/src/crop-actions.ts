import type { Signal } from '@angular/core';
import type { FamilyTranslator, ImageCropperMessages } from '@slotted/core/i18n';
import { cropImage, normalAngle, writtenType } from '@slotted/core/image-cropper';
import type { CropMove, CropStageHandle, ImageCrop } from '@slotted/core/image-cropper';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';

import type { ImageCropperHandle } from './image-cropper.types';

interface CropActionsOptions {
  readonly controller: Signal<CropStageHandle | null>;
  readonly crop: Signal<ImageCrop | null>;
  readonly image: Signal<HTMLImageElement | null>;
  readonly initial: Signal<ImageCrop | null>;
  readonly src: Signal<string | Blob>;
  readonly t: FamilyTranslator<ImageCropperMessages>;
}

const MOVE: CropMove = { reason: 'programmatic' };

/** What the controls, a template reference and a control of the application's own call. */
export function createCropActions(options: CropActionsOptions): ImageCropperHandle {
  const { controller, crop, image, initial, src, t } = options;

  return {
    toBlob: (written) => {
      const [picture, cut] = [image(), crop()];
      if (picture === null || cut === null) {
        return Promise.reject(new Error('There is no crop: the picture is not open.'));
      }

      return cropImage(picture, cut, { type: writtenType(src()), ...written });
    },
    zoomTo: (zoom) => controller()?.zoomTo(zoom, MOVE),
    rotate: (direction = 'clockwise') => {
      const from = crop();
      const by = direction === 'clockwise' ? 1 : -1;
      controller()?.quarterTurn(by, MOVE);
      if (from === null) return;

      const degrees = Math.round(normalAngle(from.rotation + 90 * by));
      getLiveAnnouncer().announce(t('turned', { degrees }), { politeness: 'polite' });
    },
    rotateTo: (degrees) => controller()?.turnTo(degrees, MOVE),
    flip: (axis) => controller()?.flip(axis, MOVE),
    reset: () => {
      const first = initial();
      if (first !== null) controller()?.set(first, MOVE);
    },
  };
}
