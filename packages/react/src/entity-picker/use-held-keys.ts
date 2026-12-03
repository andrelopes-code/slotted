import { replayEntityPickerKeys } from '@slotted/core/entity-picker';
import type { EntityOption, EntityPickerHeldKey } from '@slotted/core/entity-picker';
import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

import type { EntityPickerHighlightReason, EntityPickerValueReason } from './entity-picker.types';

export interface HeldKeysInput {
  /** The rows on screen answer an earlier query (`entityPickerHoldsKeys`). */
  holds: boolean;
  open: boolean;
  options: readonly EntityOption[];
  highlighted: string | null;
  loop: boolean;
  multiple: boolean;
  setHighlighted: (key: string | null, reason: EntityPickerHighlightReason) => void;
  activate: (key: string, reason: EntityPickerValueReason) => void;
}

/**
 * The arrows and Enter pressed while a query waits, played on its answer once
 * it is on screen. The field and the sheet push onto the returned list; a
 * close drops it.
 */
export function useHeldKeys(input: HeldKeysInput): RefObject<EntityPickerHeldKey[]> {
  const held = useRef<EntityPickerHeldKey[]>([]);
  const latest = useRef(input);
  latest.current = input;

  useEffect(() => {
    if (input.holds) return;

    const keys = held.current.splice(0);
    const state = latest.current;
    if (keys.length === 0 || !state.open) return;

    const steps = replayEntityPickerKeys({
      keys,
      options: state.options,
      highlighted: state.highlighted,
      loop: state.loop,
      selectionMode: state.multiple ? 'multiple' : 'single',
    });
    for (const step of steps) {
      if (step.type === 'highlight') state.setHighlighted(step.key, 'keyboard');
      else state.activate(step.key, 'keyboard');
    }
  }, [input.holds, input.open]);

  return held;
}
