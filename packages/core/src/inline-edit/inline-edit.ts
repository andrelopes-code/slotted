import { createDismissableLayer } from '../dismissable-layer/dismissable-layer';
import { tabbables } from '../focus/focus-scope';

/** Why the draft is saved or dropped without a press on the editor's buttons. */
export type InlineEditSaveReason = 'keyboard' | 'blur';
export type InlineEditDropReason = 'escape';

/** Saves a value: nothing, a refusal message, or a promise of either. */
export type InlineEditCommit<T> = (
  value: T,
  context: { signal: AbortSignal },
) => void | string | Promise<void | string>;

export interface InlineEditOptions {
  /** Whether a save is running. Keys, presses and focus leaving wait for it. */
  busy(): boolean;
  /** Whether focus leaving the root, or a press outside it, saves. */
  commitOnBlur(): boolean;
  onSave(reason: InlineEditSaveReason): void;
  onDrop(reason: InlineEditDropReason): void;
}

export interface InlineEditHandle {
  destroy(): void;
}

/** Elements that act on Enter themselves: the editor's buttons, links and triggers. */
const OWN_ENTER = 'button, a[href], [role="button"], [role="link"]';

/** The space between the editor and its tray, in pixels: `--slotted-space-2`. */
const TRAY_GAP = 4;

/** Overflow values that clip what a box holds. */
const CLIPS = /auto|scroll|hidden|clip/;

/**
 * Wires an open editor inside `root`; the family creates it when the editor
 * opens and destroys it when it closes. The editor is a layer of the
 * dismissable stack, so `Escape` closes a popup open inside it first and never
 * reaches a dialog around it, and a press or focus inside such a popup is
 * inside the editor.
 */
export function createInlineEdit(root: HTMLElement, options: InlineEditOptions): InlineEditHandle {
  const layer = createDismissableLayer(root, {
    outsidePress: () => options.commitOnBlur(),
    get focusOutside() {
      return options.commitOnBlur();
    },
    onDismiss(request) {
      if (options.busy()) {
        request.cancel();

        return;
      }

      if (request.reason === 'escape') options.onDrop('escape');
      else options.onSave('blur');
    },
  });

  const handleKeyDown = (event: KeyboardEvent) => {
    if (options.busy() || event.defaultPrevented || event.isComposing) return;

    if (event.key === 'Enter' && savesOnEnter(event)) {
      event.preventDefault();
      options.onSave('keyboard');
    }
  };

  root.addEventListener('keydown', handleKeyDown);
  root.setAttribute('data-side', actionsSide(root));

  return {
    destroy() {
      root.removeEventListener('keydown', handleKeyDown);
      root.removeAttribute('data-side');
      layer.destroy();
    },
  };
}

/**
 * Where the save and cancel tray opens: under the editor, or over it when the
 * space below belongs to the edge of a scrolling or clipping box, or of the
 * viewport, and the space above does not.
 */
export function actionsSide(root: HTMLElement): 'bottom' | 'top' {
  const editor = root.querySelector<HTMLElement>('[data-part="editor"]');
  const actions = root.querySelector<HTMLElement>('[data-part="actions"]');
  if (editor === null || actions === null) return 'bottom';

  const box = editor.getBoundingClientRect();
  const needed = actions.getBoundingClientRect().height + TRAY_GAP;
  const edge = clipEdges(root);

  if (box.bottom + needed <= edge.bottom) return 'bottom';

  return box.top - needed >= edge.top ? 'top' : 'bottom';
}

/** The top and bottom of the nearest box that clips the root, and of the viewport. */
function clipEdges(root: HTMLElement): { top: number; bottom: number } {
  let top = 0;
  let bottom = root.ownerDocument.defaultView?.innerHeight ?? Infinity;

  for (let node = root.parentElement; node !== null; node = node.parentElement) {
    const style = getComputedStyle(node);

    if (CLIPS.test(style.overflowY) || CLIPS.test(style.overflowX)) {
      const rect = node.getBoundingClientRect();
      top = Math.max(top, rect.top);
      bottom = Math.min(bottom, rect.bottom);
    }
  }

  return { top, bottom };
}

/** Moves focus to the editor's first field and selects its text, so typing replaces it. */
export function focusEditor(editor: HTMLElement): void {
  const first = tabbables(editor)[0];
  if (!first) return;

  first.focus();

  if (first instanceof HTMLInputElement || first instanceof HTMLTextAreaElement) {
    try {
      first.select();
    } catch {
      /* An input type without a selection (date, number in some engines) keeps focus only. */
    }
  }
}

export interface InlineEditSaveContext {
  signal: AbortSignal;
  /** The message a save that throws or rejects leaves in the editor. */
  failed: string;
  /** Takes what the save threw: the editor shows a message and not the cause. */
  onError: (error: unknown) => void;
}

/**
 * Runs the consumer's save. Answers `null` when it settles with nothing, its
 * message when it refuses, and `failed` when it throws or rejects.
 */
export async function runSave<T>(
  commit: InlineEditCommit<T> | undefined,
  value: T,
  { signal, failed, onError }: InlineEditSaveContext,
): Promise<string | null> {
  if (!commit) return null;

  try {
    const answer = await commit(value, { signal });

    return typeof answer === 'string' && answer !== '' ? answer : null;
  } catch (error) {
    if (!signal.aborted) onError(error);

    return failed;
  }
}

/** Whether a value shows the placeholder: nothing, an empty text or an empty list. */
export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined || value === '') return true;

  return Array.isArray(value) && value.length === 0;
}

function savesOnEnter(event: KeyboardEvent): boolean {
  const target = event.target as Element;
  const modified = event.ctrlKey || event.metaKey;

  if (target instanceof HTMLTextAreaElement) return modified;

  return modified || !target.closest(OWN_ENTER);
}
