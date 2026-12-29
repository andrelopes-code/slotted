import { createCropRuler, RULER_REACH, straightenAngle } from '@slotted/core/image-cropper';
import { useEffect, useRef } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';

import { useImageCropperParts } from './image-cropper-context';
import type { ImageCropperStraightenProps } from './image-cropper.types';

/**
 * Levels a picture that leans: a ruler of degrees dragged under a needle, up to
 * 45 each way. A native range holds the value and the keys.
 */
export function ImageCropperStraighten(props: ImageCropperStraightenProps) {
  const { controller, disabled, t, value } = useImageCropperParts();
  const ruler = useRef<HTMLDivElement | null>(null);
  const scale = useRef<HTMLDivElement | null>(null);
  const rotation = value?.rotation ?? 0;
  const before = useRef(0);
  const angle = straightenAngle(rotation, before.current);
  before.current = angle;

  const latest = useRef({ angle, disabled, rotation });
  latest.current = { angle, disabled, rotation };

  useEffect(() => {
    if (ruler.current === null || scale.current === null) return;

    return createCropRuler({
      ruler: ruler.current,
      scale: scale.current,
      getAngle: () => latest.current.angle,
      isDisabled: () => latest.current.disabled,
      onAngle: (next, event) => {
        const { angle: now, rotation: from } = latest.current;
        controller.current?.turnTo(from - now + next, { reason: 'pointer', event, follow: true });
      },
      onRelease: (event) => controller.current?.release({ reason: 'pointer', event }),
    });
  }, [controller]);

  const lean = (next: number, event: unknown) => {
    const held = Math.min(Math.max(next, -RULER_REACH), RULER_REACH);
    controller.current?.turnTo(rotation - angle + held, { reason: 'keyboard', event });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const by = STEPS[event.key];
    if (by === undefined) return;

    event.preventDefault();
    lean(angle + by * (event.shiftKey ? 5 : 1), event);
  };

  const text = t('angle', { degrees: Math.round(angle) });
  const style = { ...props.style, '--slotted-image-cropper-lean': angle } as CSSProperties;

  return (
    <div
      {...props}
      data-leaning={angle === 0 ? undefined : ''}
      data-part="straighten"
      data-part-straighten=""
      style={style}
    >
      <input
        aria-label={t('straighten')}
        aria-valuetext={text}
        disabled={disabled}
        max={RULER_REACH}
        min={-RULER_REACH}
        onChange={(event) => lean(event.currentTarget.valueAsNumber, event)}
        onKeyDown={handleKeyDown}
        step={0.1}
        type="range"
        value={angle}
      />
      <span aria-hidden="true" data-part="angle" data-part-angle="">
        {text}
      </span>
      <div
        aria-hidden="true"
        data-part="ruler"
        data-part-ruler=""
        onDoubleClick={(event) => lean(0, event)}
        ref={ruler}
      >
        <div data-part="track" data-part-track="">
          <div data-part="scale" data-part-scale="" ref={scale} />
        </div>
      </div>
    </div>
  );
}

const STEPS: Readonly<Record<string, number>> = {
  ArrowDown: -1,
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: 1,
};
