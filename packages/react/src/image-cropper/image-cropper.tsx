import '@slotted/styles/image-cropper/image-cropper.css';

import { imageCropperMessages } from '@slotted/core/i18n';
import { cropZoom, highestZoom, isUndersized, sameCrop } from '@slotted/core/image-cropper';
import type { CropRules, CropStageHandle } from '@slotted/core/image-cropper';
import { useImperativeHandle, useMemo, useRef } from 'react';

import { useMessages } from '../i18n';
import { ImageCropperContext } from './image-cropper-context';
import type { ImageCropperContextValue } from './image-cropper-context';
import { ImageCropperControls } from './image-cropper-controls';
import { useImageCropperDefaults } from './image-cropper-defaults';
import { ImageCropperStage } from './image-cropper-stage';
import type { ImageCropperProps } from './image-cropper.types';
import { useCropActions } from './use-crop-actions';
import { useCropValue } from './use-crop-value';
import { usePicture } from './use-picture';

/**
 * Cuts a picture: the picture moves, zooms and turns under a frame that stands
 * still, and `toBlob` gives the file. Without children the cropper draws the
 * stage and one row of controls; with them, the consumer arranges the parts.
 */
export function ImageCropper({
  aspectRatio,
  children,
  crossOrigin,
  defaultValue,
  disabled = false,
  fit = 'cover',
  grid,
  handle,
  maxZoom,
  messages,
  minHeight = 1,
  minWidth = 1,
  onOpenError,
  onValueChange,
  onValueCommit,
  shape = 'rect',
  src,
  value,
  zoomStep,
  ...props
}: ImageCropperProps) {
  const defaults = useImageCropperDefaults();
  const t = useMessages(imageCropperMessages, messages ?? defaults.messages);
  const picture = usePicture(src, onOpenError);
  const image = useRef<HTMLImageElement | null>(null);
  const controller = useRef<CropStageHandle | null>(null);

  const ratio = aspectRatio ?? (shape === 'circle' ? 1 : null);
  const highest = maxZoom ?? defaults.maxZoom;
  const rules = useMemo<CropRules>(
    () => ({ aspectRatio: ratio, fit, maxZoom: highest, minWidth, minHeight }),
    [ratio, fit, highest, minWidth, minHeight],
  );
  const { size, status } = picture;
  const cropValue = { src, value, defaultValue, onValueChange };
  const { crop, initial, request } = useCropValue(cropValue, size, rules);
  const actions = useCropActions({ controller, crop, image, initial, src, t });
  useImperativeHandle(handle, () => actions, [actions]);

  const open = size !== null && crop !== null;
  const context: ImageCropperContextValue = {
    ...actions,
    ...picture,
    value: crop,
    zoom: open ? cropZoom(crop, size, fit) : 1,
    maxZoom: open ? highestZoom(crop, size, rules) : highest,
    undersized: open && isUndersized(crop, size, rules),
    changed: !sameCrop(crop, initial),
    disabled: disabled || !open,
    zoomStep: zoomStep ?? defaults.zoomStep,
    grid: grid ?? defaults.grid,
    resizable: ratio === null && !disabled,
    crossOrigin,
    rules,
    t,
    controller,
    image,
    request,
    commit: (next) => onValueCommit?.(next),
  };

  return (
    <div
      aria-label={t('label')}
      role="group"
      {...props}
      aria-busy={status === 'loading' || undefined}
      data-disabled={disabled ? '' : undefined}
      data-error={status === 'error' ? '' : undefined}
      data-fit={fit}
      data-loading={status === 'loading' ? '' : undefined}
      data-part="root"
      data-part-root=""
      data-shape={shape}
      data-ui="image-cropper"
      data-ui-image-cropper=""
      data-undersized={context.undersized ? '' : undefined}
    >
      <ImageCropperContext.Provider value={context}>
        {children ?? (
          <>
            <ImageCropperStage />
            <ImageCropperControls />
          </>
        )}
      </ImageCropperContext.Provider>
    </div>
  );
}
