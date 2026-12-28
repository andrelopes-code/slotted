import { afterLayout } from './after-layout';

/**
 * How much of the layout viewport the virtual keyboard covers, in pixels.
 *
 * On a phone the keyboard shrinks the *visual* viewport and leaves the layout
 * viewport alone — `interactive-widget=resizes-visual` is the default in
 * Chrome and Safari — so anything fixed to the bottom of the layout viewport
 * ends up under the keys. The covered band is what the layout viewport has
 * below the visual one: `innerHeight − (height + offsetTop)`.
 *
 * `navigator.virtualKeyboard.overlaysContent` is never set here: it is a
 * page-wide switch, and the API is not Baseline. An application that opted
 * into `interactive-widget=resizes-content` sees the two viewports agree and
 * reads nought, which is right, because its layout already shrank.
 *
 * The band is read as a keyboard only while focus is in a field that types.
 * The browser's own bars move the visual viewport too: as the address bar
 * slid away under a scrolled page, the two heights changed in different
 * events, the difference read as a keyboard, and a bottom sheet lifted off
 * the bottom of the screen by the bar's height.
 */
export function observeKeyboardInset(
  view: Window | null | undefined,
  onInset: (pixels: number) => void,
): () => void {
  const viewport = view?.visualViewport;
  if (view === null || view === undefined || viewport === null || viewport === undefined) {
    return () => undefined;
  }

  let last = -1;
  const doc = view.document as Document | undefined;
  const measure = () =>
    typing(doc)
      ? Math.max(0, Math.round(view.innerHeight - (viewport.height + viewport.offsetTop)))
      : 0;
  const report = (inset: number) => {
    if (inset === last) return;
    last = inset;
    onInset(inset);
  };
  const read = () => report(measure());

  /* The first reading waits for the layout the opening layer causes: read in
     the commit that mounted it, it forced that layout early. */
  let first = 0;
  let cancel = () => {};
  if (doc === undefined) read();
  else {
    cancel = afterLayout(
      doc,
      () => {
        first = measure();
      },
      () => report(first),
    );
  }
  /* Focus leaving one field lands on the next one only after it has left:
     read a frame later, or moving between fields dropped the keyboard for one. */
  let frame = 0;
  const left = () => {
    view.cancelAnimationFrame(frame);
    frame = view.requestAnimationFrame(read);
  };
  viewport.addEventListener('resize', read);
  viewport.addEventListener('scroll', read);
  doc?.addEventListener('focusin', read, true);
  doc?.addEventListener('focusout', left, true);
  return () => {
    cancel();
    view.cancelAnimationFrame?.(frame);
    viewport.removeEventListener('resize', read);
    viewport.removeEventListener('scroll', read);
    doc?.removeEventListener('focusin', read, true);
    doc?.removeEventListener('focusout', left, true);
  };
}

/** Input types that open no keyboard: a press, a choice, a file, a range. */
const KEYLESS = new Set([
  'button',
  'checkbox',
  'color',
  'file',
  'hidden',
  'image',
  'radio',
  'range',
  'reset',
  'submit',
]);

/** Whether focus is where the virtual keyboard comes up; with no document to ask, it may be. */
export function typing(doc: Document | undefined): boolean {
  if (doc === undefined) return true;

  const active = doc.activeElement as HTMLElement | null;
  if (active === null) return false;
  if (active.isContentEditable || active.tagName === 'TEXTAREA') return true;

  return active.tagName === 'INPUT' && !KEYLESS.has((active as HTMLInputElement).type);
}
