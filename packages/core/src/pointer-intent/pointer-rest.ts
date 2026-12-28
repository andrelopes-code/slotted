/** Where the mouse last moved to, and whether that move left it where it was. */
const mouse = { x: NaN, y: NaN, still: false };

/* As the module loads: a mouse that rests sends nothing to learn its place from. */
if (typeof document !== 'undefined') {
  document.addEventListener('pointermove', followMouse, { capture: true, passive: true });
}

/**
 * Whether the browser made the event for a mouse that did not move: the page
 * scrolled or changed under it. A list the arrows scroll under a resting mouse
 * gets one per step, and a row that lit on it took the highlight from the keys.
 *
 * Such an event is at the place of the last move. A real one is not: it comes
 * before the `pointermove` of its own movement. `movementX` tells nothing, zero
 * in every event of a change of element, and in every event of WebKit, which
 * sends a `pointermove` for the scroll too.
 */
export function isPointerAtRest(event: unknown): boolean {
  if (!isFromMouse(event)) return false;
  if (event.type === 'pointermove') return mouse.still;

  return event.clientX === mouse.x && event.clientY === mouse.y;
}

function followMouse(event: PointerEvent) {
  if (!isFromMouse(event)) return;

  mouse.still = event.clientX === mouse.x && event.clientY === mouse.y;
  mouse.x = event.clientX;
  mouse.y = event.clientY;
}

/** A script's event is a movement: a test dispatches one with no place. */
function isFromMouse(event: unknown): event is PointerEvent {
  const { isTrusted, pointerType, type } = (event ?? {}) as Partial<PointerEvent>;

  return (
    isTrusted === true && pointerType === 'mouse' && /^pointer(?!down|up|cancel)/.test(type ?? '')
  );
}
