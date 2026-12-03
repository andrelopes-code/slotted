import { moveIndex } from '@slotted/core/collection';
import type { KeyboardEvent } from 'react';

import type { EntityPickerContextValue } from './entity-picker';

const INTENTS: Partial<Record<string, Parameters<typeof moveIndex>[0]['intent']>> = {
  ArrowDown: 'next',
  ArrowUp: 'previous',
};

/**
 * The keys a sheet's list and its search field share: the arrows move the
 * highlight and Enter takes it, as in the control's field. Returns whether the
 * key was one of them.
 */
export function handleSheetKey(
  picker: EntityPickerContextValue,
  event: KeyboardEvent<HTMLElement>,
): boolean {
  if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return false;

  const source = event.nativeEvent;
  const intent = INTENTS[event.key];

  const held = picker.holdsKeys ? picker.heldKeys.current : null;

  if (intent !== undefined) {
    event.preventDefault();
    if (held !== null) {
      held.push({ type: 'move', intent });
      return true;
    }

    const options = picker.options;
    const next = moveIndex({
      enabled: options.map((option) => !option.disabled),
      from: options.findIndex((option) => option.key === picker.highlighted),
      intent,
      loop: picker.loop,
    });
    if (next >= 0) picker.setHighlighted(options[next]!.key, 'keyboard', source);
    return true;
  }

  if (event.key !== 'Enter') return false;

  if (held !== null && (picker.highlighted !== null || held.length > 0)) {
    event.preventDefault();
    held.push({ type: 'activate' });
    return true;
  }

  if (picker.highlighted === null) return false;

  event.preventDefault();
  picker.activate(picker.highlighted, 'keyboard', source);
  return true;
}
