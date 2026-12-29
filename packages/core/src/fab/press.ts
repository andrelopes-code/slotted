/** Where a press landed on the button, in pixels from its corner. */
export const PRESS_X_PROPERTY = '--slotted-fab-press-x';
export const PRESS_Y_PROPERTY = '--slotted-fab-press-y';

/**
 * Says where each press lands, so the shade of the press starts under the
 * finger. `data-press` turns with every press: a second one before the first
 * has faded plays from its start.
 */
export function observeFabPress(button: HTMLElement): () => void {
  function press(event: PointerEvent) {
    const { left, top } = button.getBoundingClientRect();
    button.style.setProperty(PRESS_X_PROPERTY, `${Math.round(event.clientX - left)}px`);
    button.style.setProperty(PRESS_Y_PROPERTY, `${Math.round(event.clientY - top)}px`);
    button.setAttribute('data-press', button.getAttribute('data-press') === 'odd' ? 'even' : 'odd');
  }

  button.addEventListener('pointerdown', press);

  return () => button.removeEventListener('pointerdown', press);
}

/** A tick under the finger, where the platform gives one: not on iOS, and not before a press. */
export function tick(): void {
  if (typeof navigator !== 'undefined') navigator.vibrate?.(8);
}
