import { withSelectorKey } from '@slotted/core/selector-key';
import type { KeyboardEvent } from 'react';

import { Button, IconButton } from '../button';
import { Glyph, Icon } from '../icon';
import { Slider } from '../slider';
import { useImageCropperParts } from './image-cropper-context';
import type {
  ImageCropperControlsProps,
  ImageCropperFlipProps,
  ImageCropperResetProps,
  ImageCropperRotateProps,
  ImageCropperZoomProps,
} from './image-cropper.types';

/** The row under the stage. Without children: a turn, a mirror, and the zoom. */
export function ImageCropperControls({ children, ...props }: ImageCropperControlsProps) {
  return (
    <div {...props} data-part="controls" data-part-controls="">
      {children ?? (
        <>
          <ImageCropperRotate direction="counterclockwise" />
          <ImageCropperFlip />
          <ImageCropperZoom />
        </>
      )}
    </div>
  );
}

/** The zoom: a slider between its two buttons. */
export function ImageCropperZoom(props: ImageCropperZoomProps) {
  const { controller, disabled, maxZoom, t, zoom, zoomStep, zoomTo } = useImageCropperParts();
  const fixed = maxZoom < 1.005;
  const off = disabled || fixed;

  /* The rail follows a finger by hundredths; a key moves a whole step. */
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const by = keyDirection(event);
    if (by === 0) return;

    event.preventDefault();
    controller.current?.zoomTo(zoom + by * zoomStep, { reason: 'keyboard', event });
  };

  return (
    <div {...props} data-part="zoom" data-part-zoom="">
      <IconButton
        aria-label={t('zoomOut')}
        disabled={off || zoom < 1.005}
        focusableWhenDisabled={!disabled}
        onClick={() => zoomTo(zoom - zoomStep)}
        size="sm"
        variant="ghost"
      >
        <Icon>
          <Glyph name="minus" />
        </Icon>
      </IconButton>

      <Slider
        aria-label={t('zoom')}
        disabled={off}
        format={{ style: 'percent', maximumFractionDigits: 0 }}
        max={fixed ? 2 : maxZoom}
        min={1}
        onKeyDown={handleKeyDown}
        onValueChange={(next, request) => {
          const follow = request.reason === 'pointer';
          controller.current?.zoomTo(Number(next), {
            reason: 'pointer',
            event: request.source,
            follow,
          });
        }}
        onValueCommit={() => controller.current?.release({ reason: 'pointer' })}
        size="sm"
        step={0.01}
        value={Math.min(Math.max(zoom, 1), maxZoom)}
        valueLabel="none"
      />

      <IconButton
        aria-label={t('zoomIn')}
        disabled={off || zoom > maxZoom - 0.005}
        focusableWhenDisabled={!disabled}
        onClick={() => zoomTo(zoom + zoomStep)}
        size="sm"
        variant="ghost"
      >
        <Icon>
          <Glyph name="plus" />
        </Icon>
      </IconButton>
    </div>
  );
}

/** Turns the picture a quarter. */
export function ImageCropperRotate({
  children,
  direction = 'clockwise',
  disabled = false,
  onClick,
  ...props
}: ImageCropperRotateProps) {
  const cropper = useImageCropperParts();
  const { rotate, t } = cropper;
  const clockwise = direction === 'clockwise';

  return (
    <IconButton
      size="sm"
      variant="ghost"
      {...props}
      aria-label={
        props['aria-label'] ?? t(clockwise ? 'rotateClockwise' : 'rotateCounterclockwise')
      }
      disabled={disabled || cropper.disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) rotate(direction);
      }}
      render={(root) => <button {...withSelectorKey(root, 'part', 'rotate')} />}
    >
      {children ?? (
        <Icon>
          <Glyph name={clockwise ? 'rotate-cw' : 'rotate-ccw'} />
        </Icon>
      )}
    </IconButton>
  );
}

/** Mirrors the picture. */
export function ImageCropperFlip({
  axis = 'horizontal',
  children,
  disabled = false,
  onClick,
  ...props
}: ImageCropperFlipProps) {
  const cropper = useImageCropperParts();
  const { flip, t, value } = cropper;
  const horizontal = axis === 'horizontal';

  return (
    <IconButton
      pressed={(horizontal ? value?.flipX : value?.flipY) ?? false}
      size="sm"
      variant="ghost"
      {...props}
      aria-label={props['aria-label'] ?? t(horizontal ? 'flipHorizontal' : 'flipVertical')}
      data-axis={axis}
      disabled={disabled || cropper.disabled}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) flip(axis);
      }}
      render={(root) => <button {...withSelectorKey(root, 'part', 'flip')} />}
    >
      {children ?? (
        <Icon>
          <Glyph name="flip-horizontal" />
        </Icon>
      )}
    </IconButton>
  );
}

/** Back to the crop the picture opened with. */
export function ImageCropperReset({
  children,
  disabled = false,
  onClick,
  ...props
}: ImageCropperResetProps) {
  const cropper = useImageCropperParts();
  const { changed, reset, t } = cropper;

  return (
    <Button
      focusableWhenDisabled={!cropper.disabled}
      size="sm"
      variant="ghost"
      {...props}
      disabled={disabled || cropper.disabled || !changed}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) reset();
      }}
      render={(root) => <button {...withSelectorKey(root, 'part', 'reset')} />}
    >
      {children ?? t('reset')}
    </Button>
  );
}

function keyDirection(event: KeyboardEvent<HTMLInputElement>): number {
  const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';

  switch (event.key) {
    case 'ArrowUp':
      return 1;
    case 'ArrowDown':
      return -1;
    case 'ArrowRight':
      return rtl ? -1 : 1;
    case 'ArrowLeft':
      return rtl ? 1 : -1;
    default:
      return 0;
  }
}
