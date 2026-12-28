import { typing } from './keyboard-inset';

/** The keys are taller than this in every orientation, and the browser's own bars are shorter. */
const KEYBOARD_MIN = 150;

/**
 * Whether the virtual keyboard is on screen, for what steps aside while it is.
 *
 * `observeKeyboardInset` answers a different question — how much of the layout
 * viewport the keys cover — and reads nought where the page asked for
 * `interactive-widget=resizes-content`, or inside an older web view: there the
 * layout itself shrank, and a bar at the bottom rides up on top of the keys.
 * This one compares what is visible with the tallest the layout has been at
 * this width, so both kinds of page give one answer. The visual height is
 * multiplied by the zoom, which shrinks it with no keyboard in sight.
 *
 * A fine pointer means a window being resized, not a keyboard.
 */
export function observeKeyboard(
  view: Window | null | undefined,
  onChange: (open: boolean) => void,
): () => void {
  const viewport = view?.visualViewport;
  if (view === null || view === undefined || viewport === null || viewport === undefined) {
    return () => undefined;
  }

  const doc = view.document;
  const touch = view.matchMedia?.('(pointer: coarse)');
  let open = false;
  let width = view.innerWidth;
  let tallest = view.innerHeight;

  const read = () => {
    const typed = typing(doc);
    const fresh = view.innerWidth !== width || (!open && !typed);
    width = view.innerWidth;
    tallest = fresh ? view.innerHeight : Math.max(tallest, view.innerHeight);

    /* Focus opens it and the keys leaving close it: focus leaves a field first. */
    const covered = tallest - viewport.height * viewport.scale > KEYBOARD_MIN;
    const next = covered && (open || typed) && (touch?.matches ?? false);
    if (next === open) return;

    open = next;
    onChange(open);
  };

  viewport.addEventListener('resize', read);
  viewport.addEventListener('scroll', read);
  doc.addEventListener('focusin', read, true);

  return () => {
    viewport.removeEventListener('resize', read);
    viewport.removeEventListener('scroll', read);
    doc.removeEventListener('focusin', read, true);
  };
}
