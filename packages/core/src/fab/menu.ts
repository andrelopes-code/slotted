/**
 * The actions of a floating button while they are open: the menu button
 * pattern over the layer stack and the arrow keys every other menu uses. The
 * actions stand beside their button in the document, so nothing here places
 * them: they go wherever the button goes.
 */

import { createDismissableLayer } from '../dismissable-layer';
import { createArrowNavigation, focusTarget } from '../focus';
import { swallowNextClick } from '../swipe/gesture';

/** Why open actions closed without one of them running. */
export type FabCloseReason = 'escape' | 'outsidePress' | 'back' | 'blur';

/**
 * Where focus goes as the actions open: an end of the menu, the menu itself
 * under a finger, or nowhere, where a mouse that only passes opened them.
 */
export type FabMenuEntry = 'first' | 'last' | 'menu' | 'none';

export interface FabMenuOptions {
  /** The element with the role `menu`. */
  menu: HTMLElement;
  button: HTMLElement;
  entry: FabMenuEntry;
  onClose: (reason: FabCloseReason, source?: Event) => void;
}

export interface FabMenuHandle {
  destroy: () => void;
}

/** More than this, and the list is navigation: it belongs to a sheet. */
export const MOST_ACTIONS = 6;
const ITEM = '[role="menuitem"]';

/** Gives open actions their keys and their focus, and says when they should close. */
export function createFabMenu({ menu, button, entry, onClose }: FabMenuOptions): FabMenuHandle {
  const layer = createDismissableLayer(menu, {
    back: true,
    branches: [button],
    focusOutside: true,
    onDismiss: ({ reason, source }) => {
      if (reason === 'programmatic') return;

      /* What is dimmed is not pressed: over a pane the dimming takes no press of its own. */
      if (reason === 'outsidePress' && dimmed()) swallowNextClick(menu.ownerDocument);
      onClose(reason, source as Event | undefined);
    },
  });
  const arrows = createArrowNavigation(menu, {
    includeAriaDisabled: true,
    itemSelector: ITEM,
    orientation: () =>
      menu.getAttribute('aria-orientation') === 'horizontal' ? 'horizontal' : 'vertical',
    /* From the menu itself, the first key goes to an end and not past it. */
    origin: () => -1,
  });
  menu.addEventListener('keydown', leave);
  if (!menu.hasAttribute('aria-label')) menu.setAttribute('aria-labelledby', button.id);
  enter();

  function enter() {
    if (entry === 'none') return;

    if (entry === 'menu') {
      focusTarget(menu);

      return;
    }

    const items = arrows.items();
    items[entry === 'last' ? items.length - 1 : 0]?.focus({ preventScroll: true });
  }

  function dimmed() {
    return menu.closest('[data-ui="fab"]')?.querySelector('[data-part="scrim"]') != null;
  }

  /** Tab goes on from the button, so the browser has to start from there. */
  function leave(event: KeyboardEvent) {
    if (event.key !== 'Tab') return;

    if (!event.shiftKey) button.focus({ preventScroll: true });
    onClose('blur', event);
  }

  return {
    destroy: () => {
      menu.removeEventListener('keydown', leave);
      arrows.destroy();
      layer.destroy();
    },
  };
}

/**
 * Opens the actions under a mouse, and closes them once it has left the button
 * and them. A finger and a pen open them with a press.
 */
export function observeFabHover(
  stack: HTMLElement,
  onChange: (open: boolean, source: Event) => void,
  delay = 160,
): () => void {
  const view = stack.ownerDocument.defaultView ?? window;
  let timer: number | undefined;

  function enter(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;

    view.clearTimeout(timer);
    onChange(true, event);
  }

  function leave(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;

    view.clearTimeout(timer);
    timer = view.setTimeout(() => onChange(false, event), delay);
  }

  stack.addEventListener('pointerenter', enter);
  stack.addEventListener('pointerleave', leave);

  return () => {
    view.clearTimeout(timer);
    stack.removeEventListener('pointerenter', enter);
    stack.removeEventListener('pointerleave', leave);
  };
}
