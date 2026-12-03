/**
 * Whether a press came from a finger or a pen rather than a mouse or a key.
 *
 * A list or a menu that opens on a press puts its highlight on an option, as
 * the patterns say for a key and a mouse. Under a finger that highlight stood
 * on a row the reader had not chosen, so a surface opened by a touch starts
 * with nothing highlighted.
 */
export function pressedByTouch(event: Event): boolean {
  return 'pointerType' in event && (event.pointerType === 'touch' || event.pointerType === 'pen');
}
