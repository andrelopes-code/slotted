import type { FamilyTranslator, ImageCropperMessages } from '@slotted/core/i18n';
import { cropImage, normalAngle, writtenType } from '@slotted/core/image-cropper';
import type { CropMove, CropStageHandle, ImageCrop } from '@slotted/core/image-cropper';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { useMemo, useRef } from 'react';
import type { RefObject } from 'react';

import type { ImageCropperHandle } from './image-cropper.types';

interface CropActionsOptions {
  readonly controller: RefObject<CropStageHandle | null>;
  readonly crop: ImageCrop | null;
  readonly image: RefObject<HTMLImageElement | null>;
  readonly initial: ImageCrop | null;
  readonly src: string | Blob;
  readonly t: FamilyTranslator<ImageCropperMessages>;
}

const MOVE: CropMove = { reason: 'programmatic' };

/** What the controls, the `handle` and a control of the consumer's own call. */
export function useCropActions(options: CropActionsOptions): ImageCropperHandle {
  const latest = useRef(options);
  latest.current = options;

  return useMemo<ImageCropperHandle>(() => {
    const controller = () => latest.current.controller.current;

    return {
      toBlob: (written) => {
        const { crop, image, src } = latest.current;
        if (crop === null || image.current === null) {
          return Promise.reject(new Error('There is no crop: the picture is not open.'));
        }

        return cropImage(image.current, crop, { type: writtenType(src), ...written });
      },
      zoomTo: (zoom) => controller()?.zoomTo(zoom, MOVE),
      rotate: (direction = 'clockwise') => {
        const { crop, t } = latest.current;
        const by = direction === 'clockwise' ? 1 : -1;
        controller()?.quarterTurn(by, MOVE);
        if (crop === null) return;

        const degrees = Math.round(normalAngle(crop.rotation + 90 * by));
        getLiveAnnouncer().announce(t('turned', { degrees }), { politeness: 'polite' });
      },
      rotateTo: (degrees) => controller()?.turnTo(degrees, MOVE),
      flip: (axis) => controller()?.flip(axis, MOVE),
      reset: () => {
        const { initial } = latest.current;
        if (initial !== null) controller()?.set(initial, MOVE);
      },
    };
  }, []);
}
