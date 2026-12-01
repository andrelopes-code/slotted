/**
 * The pull that dismisses a sheet with no stops. A pull down on the grip, or a
 * touch anywhere on the sheet, moves the sheet with the hand. A release past
 * half the sheet's height, or a flick down, dismisses it. Any other release
 * puts the sheet back where it rests.
 *
 * A touch on the sheet's body is the pull only while nothing under it takes
 * the move: its first move goes down, no part it starts on claims vertical
 * moves (`touch-action`), and no scroll between it and the sheet is below its
 * top. Otherwise the touch stays the scroll's, as on the drawer's sheet. A
 * mouse moves the sheet by its grip alone, since no mouse drag scrolls.
 *
 * The sheet moves by an inline `translate` with its transition off, so the
 * stylesheet's own rest and entrance stay in force once the hand lifts. A
 * dismissal keeps the offset: the sheet fades out from where the hand let go,
 * and the next attach takes the offset back. The scrim, when given, dims with
 * the travel: at half the sheet's height it is half as dark.
 */

import {
  addExtentSample,
  extentVelocity,
  SHEET_DRAG_SLOP_PX,
  SHEET_FLING_PX_PER_S,
  type ExtentSample,
} from './extent';

export interface GripDismissOptions {
  /** The handle the hand takes. */
  readonly grip: HTMLElement;
  /** What moves with the hand: the fixed box the sheet is drawn in. */
  readonly sheet: HTMLElement;
  /** The scrim under the sheet, whose opacity follows the pull. */
  readonly scrim?: HTMLElement | null | undefined;
  /** A release that dismisses, with the pointer or touch event that ended the pull. */
  readonly onDismiss: (event: PointerEvent | TouchEvent) => void;
}

/** A touch on the body, before its first move says whose it is, and after. */
interface BodyTouch {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  taken: boolean;
}

export function attachGripDismiss({
  grip,
  sheet,
  scrim,
  onDismiss,
}: GripDismissOptions): () => void {
  sheet.style.removeProperty('translate');
  sheet.style.removeProperty('transition');
  rest(scrim);

  let pointer: number | null = null;
  let touch: BodyTouch | null = null;
  let start = 0;
  let pulled = 0;
  let samples: ExtentSample[] = [];

  const begin = (y: number, at: number) => {
    start = y;
    pulled = 0;
    samples = [{ fraction: 0, at }];
  };

  const follow = (y: number, at: number) => {
    pulled = Math.max(0, y - start);
    samples = addExtentSample(samples, { fraction: pulled, at });
    sheet.style.transition = 'none';
    sheet.style.translate = `0 ${String(pulled)}px`;
    if (scrim == null) return;

    const height = sheet.offsetHeight;
    scrim.style.transition = 'none';
    scrim.style.opacity = String(height > 0 ? Math.max(0, 1 - pulled / height) : 1);
  };

  const release = (event: PointerEvent | TouchEvent) => {
    sheet.style.removeProperty('transition');
    const flung =
      pulled > SHEET_DRAG_SLOP_PX &&
      extentVelocity(samples, event.timeStamp) > SHEET_FLING_PX_PER_S;
    if (pulled > sheet.offsetHeight / 2 || flung) {
      onDismiss(event);
      /* Taken back in the task that closes the layer, so the scrim fades out
         from where the hand let it, as the sheet goes on from where it is. */
      rest(scrim);
      return;
    }

    putBack();
  };

  const putBack = () => {
    sheet.style.removeProperty('transition');
    sheet.style.removeProperty('translate');
    rest(scrim);
  };

  const down = (event: PointerEvent) => {
    if (pointer !== null || touch?.taken === true || event.button !== 0) return;

    pointer = event.pointerId;
    begin(event.clientY, event.timeStamp);
    grip.setPointerCapture?.(event.pointerId);
  };

  const move = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;

    follow(event.clientY, event.timeStamp);
  };

  const up = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;

    pointer = null;
    release(event);
  };

  const cancel = (event: PointerEvent) => {
    if (event.pointerId !== pointer) return;

    pointer = null;
    putBack();
  };

  const touchStart = (event: TouchEvent) => {
    /* A second finger leaves the pull to the first. */
    if (touch?.taken === true) return;

    touch = null;
    const point = event.touches[0];
    if (pointer !== null || event.touches.length !== 1 || point === undefined) return;
    if (yields(event.target, sheet)) return;

    touch = { id: point.identifier, taken: false, x: point.clientX, y: point.clientY };
  };

  const touchMove = (event: TouchEvent) => {
    const point = touch === null ? undefined : find(event.changedTouches, touch.id);
    if (touch === null || point === undefined) return;

    if (!touch.taken) {
      const dx = point.clientX - touch.x;
      const dy = point.clientY - touch.y;
      /* Up, sideways, or a move the browser already scrolls by: the scroll's. */
      if (dy <= Math.abs(dx) || !event.cancelable) {
        if (dy !== 0 || dx !== 0) touch = null;
        return;
      }

      touch.taken = true;
      begin(touch.y, event.timeStamp);
    }

    event.preventDefault();
    follow(point.clientY, event.timeStamp);
  };

  const touchEnd = (event: TouchEvent) => {
    if (touch === null || find(event.changedTouches, touch.id) === undefined) return;

    const taken = touch.taken;
    touch = null;
    if (!taken) return;

    if (event.type === 'touchcancel') putBack();
    else release(event);
  };

  grip.addEventListener('pointerdown', down);
  grip.addEventListener('pointermove', move);
  grip.addEventListener('pointerup', up);
  grip.addEventListener('pointercancel', cancel);
  sheet.addEventListener('touchstart', touchStart, { passive: true });
  sheet.addEventListener('touchmove', touchMove, { passive: false });
  sheet.addEventListener('touchend', touchEnd);
  sheet.addEventListener('touchcancel', touchEnd);

  return () => {
    grip.removeEventListener('pointerdown', down);
    grip.removeEventListener('pointermove', move);
    grip.removeEventListener('pointerup', up);
    grip.removeEventListener('pointercancel', cancel);
    sheet.removeEventListener('touchstart', touchStart);
    sheet.removeEventListener('touchmove', touchMove);
    sheet.removeEventListener('touchend', touchEnd);
    sheet.removeEventListener('touchcancel', touchEnd);
  };
}

/**
 * Whether a touch that starts on `target` belongs to something inside the
 * sheet: a part that claims vertical moves for itself (the grip, a slider), or
 * a scroll that a move down would scroll first.
 */
function yields(target: EventTarget | null, sheet: HTMLElement): boolean {
  const view = sheet.ownerDocument.defaultView;
  if (view === null || !(target instanceof view.Element)) return true;

  for (let node: Element | null = target; node !== null; node = node.parentElement) {
    const style = view.getComputedStyle(node);
    if (!pansVertically(style.getPropertyValue('touch-action'))) return true;

    const overflow = style.getPropertyValue('overflow-y');
    if (node.scrollTop > 0 && /auto|scroll|overlay/.test(overflow)) return true;
    if (node === sheet) return false;
  }

  return false;
}

/** Whether a `touch-action` leaves a vertical pan to the browser, and so to this pull. */
function pansVertically(touchAction: string): boolean {
  return (
    touchAction === '' ||
    touchAction === 'auto' ||
    touchAction === 'manipulation' ||
    /pan-y|pan-down/.test(touchAction)
  );
}

function find(touches: TouchList, id: number): Touch | undefined {
  return Array.from(touches).find((touch) => touch.identifier === id);
}

/** The scrim back on the stylesheet's own opacity and fade. */
function rest(scrim: HTMLElement | null | undefined) {
  scrim?.style.removeProperty('opacity');
  scrim?.style.removeProperty('transition');
}
