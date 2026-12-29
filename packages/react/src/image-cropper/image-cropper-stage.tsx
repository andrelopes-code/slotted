import { createCropStage, cropBounds, cropPlace } from '@slotted/core/image-cropper';
import type { CropHandle } from '@slotted/core/image-cropper';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { Glyph, Icon } from '../icon';
import { ProgressCircle } from '../progress-indicator';
import { useImageCropperParts } from './image-cropper-context';
import type { ImageCropperContextValue } from './image-cropper-context';
import type { ImageCropperStageProps } from './image-cropper.types';

/** The two that move from the keyboard come last, over the corners they meet. */
const POINTER_HANDLES: readonly CropHandle[] = ['n', 'w', 'nw', 'ne', 'sw', 'se'];

/**
 * Where the picture is worked on: the picture, the frame over it, and the
 * handles while the ratio is free. A drag, a pinch, the wheel and the keys are
 * answered here.
 */
export function ImageCropperStage(props: ImageCropperStageProps) {
  const cropper = useImageCropperParts();
  const stage = useRef<HTMLDivElement | null>(null);
  const attach = (element: HTMLDivElement | null) => {
    stage.current = element;
    if (typeof props.ref === 'function') props.ref(element);
    else if (props.ref) props.ref.current = element;
  };

  useStageController(cropper, stage);

  return (
    <div
      {...props}
      data-grid={cropper.grid}
      data-part="stage"
      data-part-stage=""
      data-resizable={cropper.resizable ? '' : undefined}
      ref={attach}
    >
      {cropper.status !== 'error' && (
        <>
          <CropPicture />

          <div data-part="viewport" data-part-viewport="">
            <CropFrame />
            {cropper.resizable && <CropHandles />}
          </div>
        </>
      )}

      {cropper.status !== 'ready' && <CropStatus />}
    </div>
  );
}

function CropPicture() {
  const { crossOrigin, fail, image, open, url } = useImageCropperParts();

  /* A picture read, or refused, before the page was hydrated fired its event with nobody listening. */
  useEffect(() => {
    const picture = image.current;
    if (url === undefined || picture === null || !picture.complete) return;

    if (picture.naturalWidth > 0) open(picture);
    else fail();
  }, [fail, image, open, url]);

  return (
    <img
      alt=""
      crossOrigin={crossOrigin}
      data-part="picture"
      data-part-picture=""
      draggable={false}
      onError={fail}
      onLoad={(event) => open(event.currentTarget)}
      ref={image}
      src={url}
    />
  );
}

/** The frame is one thumb over two axes, as the area of the color picker is. */
function CropFrame() {
  const { disabled, size, t, value } = useImageCropperParts();
  const { x, y } = size === null || value === null ? { x: 50, y: 50 } : cropPlace(value, size);

  return (
    <div
      aria-disabled={disabled || undefined}
      aria-label={t('position')}
      aria-roledescription={t('positionRole')}
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={x}
      aria-valuetext={t('positionValue', { x, y })}
      data-part="frame"
      data-part-frame=""
      role="slider"
      tabIndex={disabled ? -1 : 0}
    >
      <span aria-hidden="true" data-part="grid" data-part-grid="" />
    </div>
  );
}

function CropHandles() {
  const { size, t, value } = useImageCropperParts();
  const bounds = size === null || value === null ? null : cropBounds(size, value.rotation);
  const edges = [
    { handle: 'e', label: t('cropWidth'), length: value?.width ?? 0, most: bounds?.width ?? 0 },
    { handle: 's', label: t('cropHeight'), length: value?.height ?? 0, most: bounds?.height ?? 0 },
  ] as const;

  return (
    <>
      {POINTER_HANDLES.map((handle) => (
        <span
          aria-hidden="true"
          data-handle={handle}
          data-part="handle"
          data-part-handle=""
          key={handle}
        />
      ))}

      {edges.map(({ handle, label, length, most }) => (
        <div
          aria-label={label}
          aria-orientation={handle === 'e' ? 'horizontal' : 'vertical'}
          aria-valuemax={Math.round(most)}
          aria-valuemin={1}
          aria-valuenow={length}
          aria-valuetext={t('pixels', { count: length })}
          data-handle={handle}
          data-part="handle"
          data-part-handle=""
          key={handle}
          role="slider"
          tabIndex={0}
        />
      ))}

      {value !== null && (
        <span aria-hidden="true" data-part="size" data-part-size="">
          {t('dimensions', { width: value.width, height: value.height })}
        </span>
      )}
    </>
  );
}

function CropStatus() {
  const { status, t } = useImageCropperParts();

  return (
    <div data-part="status" data-part-status="">
      {status === 'loading' && <ProgressCircle aria-label={t('loading')} delay={200} size="sm" />}

      {status === 'error' && (
        <>
          <Icon size="lg">
            <Glyph name="image-off" />
          </Icon>
          <span role="alert">{t('error')}</span>
        </>
      )}
    </div>
  );
}

function useStageController(
  cropper: ImageCropperContextValue,
  stage: { readonly current: HTMLDivElement | null },
) {
  const { controller } = cropper;
  const latest = useRef(cropper);
  latest.current = cropper;

  useLayoutEffect(() => {
    const element = stage.current;
    const root = element?.closest<HTMLElement>('[data-ui="image-cropper"]');
    if (element === null || root === null || root === undefined) return;

    controller.current = createCropStage({
      root,
      stage: element,
      getState: () => {
        const { disabled, rules, size, value, zoomStep } = latest.current;

        return { crop: value, disabled, rules, size, zoomStep };
      },
      onRequest: (crop, reason, event) => latest.current.request(crop, reason, event),
      onCommit: (crop) => latest.current.commit(crop),
    });

    return () => {
      controller.current?.destroy();
      controller.current = null;
    };
  }, [controller, stage]);

  useLayoutEffect(() => {
    controller.current?.update();
  });
}
