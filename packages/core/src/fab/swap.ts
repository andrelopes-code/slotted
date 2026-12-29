/**
 * What is written in a floating button changes in motion: the icon and the word
 * that were there leave, and the new ones come in where they stood. The button is
 * one element all along, so an application that changes screens under it changes
 * only what it writes in it.
 *
 * A framework replaces the content before anybody can see it leave, so what
 * leaves is a copy, laid over the new content and taken away once it is out.
 */

export interface FabSwapHandle {
  destroy: () => void;
}

/** The measured width of a label, so its width is a length a transition can start from. */
export const LABEL_SIZE_PROPERTY = '--slotted-fab-label-size';
const GHOST = 'data-ghost';

/**
 * Watches `element`, an icon or a label, whose content stands in its first
 * child. A label is measured too: `inline-size: auto` does not transition.
 */
export function observeFabSwap(element: HTMLElement, measured = false): FabSwapHandle {
  const face = element.firstElementChild as HTMLElement | null;
  if (face === null) return { destroy: () => undefined };

  let before = face.cloneNode(true) as HTMLElement;
  const changes = new MutationObserver(() => {
    if (face.innerHTML === before.innerHTML) return;

    swap();
    before = face.cloneNode(true) as HTMLElement;
    if (measured) measure();
  });
  changes.observe(face, { attributes: true, characterData: true, childList: true, subtree: true });

  const sizes =
    measured && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : undefined;
  sizes?.observe(face);
  if (measured) measure();

  function measure() {
    const width = face!.getBoundingClientRect().width;
    if (width > 0) element.style.setProperty(LABEL_SIZE_PROPERTY, `${Math.ceil(width)}px`);
  }

  /** A copy that is still leaving is left to it: words that change twice in a moment never blink. */
  function swap() {
    /* What leaves starts from where it is, which may be half-way in, or folded away. */
    const { opacity, rotate, translate } = getComputedStyle(face!);
    Object.assign(before.style, { opacity, rotate, translate });
    before.setAttribute(GHOST, '');
    before.setAttribute('aria-hidden', 'true');
    before.removeAttribute('data-entering');
    before.removeAttribute('id');
    element.append(before);
    restart(face!);
    follow(before);
  }

  /** In the next frame, which knows the animations: asked now, the page is styled once more for it. */
  function follow(ghost: HTMLElement) {
    requestAnimationFrame(() => {
      const [leaving] = typeof ghost.getAnimations === 'function' ? ghost.getAnimations() : [];
      if (leaving === undefined) ghost.remove();
      else leaving.finished.then(remover(ghost), remover(ghost));
    });
  }

  function clear() {
    for (const ghost of element.querySelectorAll(`:scope > [${GHOST}]`)) ghost.remove();
    face!.removeAttribute('data-entering');
  }

  return {
    destroy: () => {
      changes.disconnect();
      sizes?.disconnect();
      clear();
    },
  };
}

/** Plays the way in, and again on an element that is half-way through it. */
function restart(face: HTMLElement) {
  if (face.hasAttribute('data-entering')) {
    face.removeAttribute('data-entering');
    face.getBoundingClientRect();
  }
  face.setAttribute('data-entering', '');
}

function remover(ghost: HTMLElement) {
  return () => ghost.remove();
}
