import { acceptedCrop, sameCrop } from '@slotted/core/image-cropper';
import type { CropRules, ImageCrop } from '@slotted/core/image-cropper';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason } from '@slotted/core/state';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';

import type { ImageCropperProps } from './image-cropper.types';

type Size = Readonly<Record<'width' | 'height', number>>;

export interface CropValue {
  readonly crop: ImageCrop | null;
  /** The crop the picture opened with. */
  readonly initial: ImageCrop | null;
  request(crop: ImageCrop, reason: ChangeReason, source?: unknown): void;
}

/**
 * The crop in the library's two modes (`docs/state-and-events.md`). A picture
 * that opens asks for its first crop, and a rule that changes asks for the
 * nearest crop it accepts, both with the reason `programmatic`.
 */
export function useCropValue(
  props: Pick<ImageCropperProps, 'src' | 'value' | 'defaultValue' | 'onValueChange'>,
  size: Size | null,
  rules: CropRules,
): CropValue {
  const { src, value: controlled } = props;
  const [own, setOwn] = useState<ImageCrop | null>(props.defaultValue ?? null);
  const [initial, setInitial] = useState<ImageCrop | null>(null);
  const value = controlled !== undefined ? controlled : own;
  const latest = useRef({ controlled, value, onValueChange: props.onValueChange });
  latest.current = { controlled, value, onValueChange: props.onValueChange };
  /* The picture the crop was made on: another picture does not take it over. */
  const made = useRef<{ src: string | Blob; crop: ImageCrop | null } | null>(null);

  const request = useCallback((next: ImageCrop, reason: ChangeReason, source?: unknown) => {
    const current = latest.current;
    const state = createControllable<ImageCrop | null>({
      controlled: current.controlled,
      initial: current.value,
      onRequest: (asked) => current.onValueChange?.(asked.value, asked),
    });
    if (state.request(next, reason, source)) setOwn(next);
  }, []);

  const opening = made.current?.src !== src;
  const stale = opening && made.current !== null && sameCrop(made.current.crop, value);
  const asked = size === null || value === null || stale ? null : value;
  const crop = size === null ? null : acceptedCrop(asked, size, rules);

  useLayoutEffect(() => {
    if (crop === null) return;

    if (made.current?.src !== src) setInitial(crop);
    made.current = { src, crop };
    if (!sameCrop(crop, value)) request(crop, 'programmatic');
  });

  return { crop, initial, request };
}
