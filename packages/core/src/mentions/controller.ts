import { caretRect, copyTextBox, reserveScrollbar } from '../caret-rect';
import type { ChangeReason } from '../state';
import { applyTextChange, insertMention, mentionBefore, removeMention } from './edit';
import { filterMentions } from './filter';
import { parseMentionText, serializeMentions } from './model';
import type { MentionText } from './model';
import { findQuery } from './query';
import type { MentionQuery } from './query';
import { watchWrites } from './value-writes';

/** A row of the list: what is written in the text, and how the row reads. */
export interface MentionItem {
  readonly id: string;
  readonly label: string;
  readonly description?: string | undefined;
  readonly avatar?: string | undefined;
  readonly disabled?: boolean | undefined;
}

/** A pick on its way into the text. */
export interface MentionSelectRequest {
  readonly cancelled: boolean;
  /** Keeps the text as it is: no name is written, no `input` event fires, and the list closes. */
  cancel(): void;
}

/** Where one trigger's rows come from. */
export interface MentionSource<T extends MentionItem = MentionItem> {
  readonly trigger: string;
  /**
   * Where the trigger opens the list: `anywhere`, the default, after a space or
   * an opening bracket too; `start`, only as the first character of the text,
   * which is where a chat takes its commands.
   */
  readonly at?: 'anywhere' | 'start' | undefined;
  /** Rows filtered on the client by label, accents and case aside. */
  readonly items?: readonly T[] | undefined;
  /** Rows answered for a query; a newer query aborts `signal`. */
  readonly search?:
    | ((query: string, context: { signal: AbortSignal }) => readonly T[] | Promise<readonly T[]>)
    | undefined;
  /** The query runs past one space, to two in a row. */
  readonly allowSpaces?: boolean | undefined;
  /**
   * Runs when a row is picked, before the text changes. A source of commands
   * calls `request.cancel()` and runs the action instead of writing the name.
   */
  readonly onSelect?: ((item: T, request: MentionSelectRequest) => void) | undefined;
}

export type MentionsStatus = 'idle' | 'loading' | 'ready' | 'error';

/** What the list shows; the bindings draw it. */
export interface MentionsState<T extends MentionItem = MentionItem> {
  readonly open: boolean;
  readonly status: MentionsStatus;
  readonly trigger: string | undefined;
  readonly query: string;
  /** The trigger's index in the text; `caretRect(textarea, start)` measures it again. */
  readonly start: number;
  readonly items: readonly T[];
  readonly active: number;
  /** The trigger's place in the viewport; the list is anchored to it. */
  readonly anchor: DOMRect | null;
}

export interface MentionsOptions<T extends MentionItem = MentionItem> {
  readonly sources: readonly MentionSource<T>[];
  /** The value to start from; else the textarea's text, with no mentions. */
  readonly value?: string | undefined;
  /** The id of the list; each row is `<listId>-<index>`. */
  readonly listId: string;
  /** The layer the mentions are drawn on, over the textarea. */
  readonly highlight?: HTMLElement | null | undefined;
  readonly onValueChange?: ((value: string, reason: ChangeReason) => void) | undefined;
  readonly onStateChange?: ((state: MentionsState<T>) => void) | undefined;
  /** How long a search may answer before the wait is drawn, in ms. */
  readonly delay?: number | undefined;
  /** How long a drawn wait stays at least, in ms. */
  readonly minDuration?: number | undefined;
}

export interface MentionsHandle<T extends MentionItem = MentionItem> {
  /** Takes a value the consumer owns; no change event follows. */
  setValue(value: string): void;
  /** Takes new sources and reads the caret again: the list opens, closes or changes its rows. */
  setSources(sources: readonly MentionSource<T>[]): void;
  /** Accepts the row at `index`. */
  select(index: number): void;
  setActive(index: number): void;
  close(): void;
  /** Runs the last search again, after it failed. */
  retry(): void;
  getState(): MentionsState<T>;
  destroy(): void;
}

const HISTORY = 50;

const CLOSED: MentionsState<never> = {
  open: false,
  status: 'idle',
  trigger: undefined,
  query: '',
  start: -1,
  items: [],
  active: -1,
  anchor: null,
};

/**
 * Attaches mentions to a textarea. The textarea keeps its value, its undo
 * history and its form behavior: an insertion goes through `insertText`, so
 * the browser records it, and every write fires `input`, so a framework that
 * owns the textarea's value stays in step.
 */
export function createMentions<T extends MentionItem = MentionItem>(
  textarea: HTMLTextAreaElement,
  options: MentionsOptions<T>,
): MentionsHandle<T> {
  const document = textarea.ownerDocument;
  let sources = options.sources;
  let triggers = sources.map((source) => source.trigger);
  let model: MentionText = { text: textarea.value, mentions: [] };
  let state: MentionsState<T> = CLOSED;
  let query: MentionQuery | null = null;
  let dismissed: string | null = null;
  let pending: { text: MentionText; reason: ChangeReason } | null = null;
  let silent = false;
  let composing = false;
  let search: AbortController | null = null;
  /* Recent texts that held mentions, newest last, so an undo finds them again. */
  const history = new Map<string, MentionText>();
  const delay = options.delay ?? 200;
  const minDuration = options.minDuration ?? 400;

  if (options.value !== undefined) {
    model = parseMentionText(options.value, triggers);
    if (textarea.value !== model.text) writeSilently(model.text);
  }

  textarea.setAttribute('aria-autocomplete', 'list');
  textarea.addEventListener('input', onInput);
  textarea.addEventListener('keydown', onKeyDown, true);
  textarea.addEventListener('compositionstart', onCompositionStart);
  textarea.addEventListener('compositionend', onCompositionEnd);
  textarea.addEventListener('blur', onBlur);
  textarea.addEventListener('focus', evaluate);
  textarea.addEventListener('pointerup', evaluate);
  textarea.addEventListener('scroll', onScroll);
  document.addEventListener('selectionchange', onSelectionChange);
  const resize =
    typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => drawHighlight());
  resize?.observe(textarea);
  /* After the write, so a framework finishes the update the write is part of. */
  const unwatch = watchWrites(textarea, () => queueMicrotask(follow));
  drawHighlight();

  function onInput(event: Event) {
    if (silent) return;

    const expected = pending !== null && textarea.value === pending.text.text ? pending : null;
    pending = null;
    commit(expected?.text ?? carried(event), expected?.reason ?? 'keyboard');
    if (!composing) evaluate();
  }

  /**
   * The mentions after an edit the reader made. An undo or a redo returns a
   * text the textarea held before, and the mentions it held come back with
   * it; any other edit carries the mentions across the change.
   */
  function carried(event: Event): MentionText {
    const inputType = 'inputType' in event ? String(event.inputType) : '';
    const earlier = history.get(textarea.value);
    if (inputType.startsWith('history') && earlier !== undefined) return earlier;

    return applyTextChange(model, textarea.value);
  }

  function commit(next: MentionText, reason: ChangeReason) {
    const before = serializeMentions(model, triggers);
    remember(model);
    model = next;
    drawHighlight();
    const after = serializeMentions(model, triggers);
    if (after !== before) options.onValueChange?.(after, reason);
  }

  function remember(held: MentionText) {
    if (held.mentions.length === 0) return;
    history.delete(held.text);
    history.set(held.text, held);
    if (history.size > HISTORY) history.delete(history.keys().next().value ?? '');
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.isComposing || composing) return;

    if (!state.open) {
      if (event.key === 'Backspace') removeBeforeCaret(event);

      return;
    }

    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        if (state.items.length === 0) return;
        consume(event);
        setActive(step(state.active, event.key === 'ArrowDown' ? 1 : -1));

        return;
      case 'Enter':
      case 'Tab':
        if (event.key === 'Enter' && state.status === 'error') {
          consume(event);
          if (query !== null) run(query);

          return;
        }

        if (state.active < 0) {
          close();

          return;
        }
        consume(event);
        select(state.active);

        return;
      case 'Escape':
        consume(event);
        dismissed = query === null ? null : keyOf(query);
        close();

        return;
      default:
    }
  }

  function removeBeforeCaret(event: KeyboardEvent) {
    if (textarea.selectionStart !== textarea.selectionEnd || textarea.readOnly) return;

    const mention = mentionBefore(model, textarea.selectionStart);
    if (mention === undefined) return;

    event.preventDefault();
    replace(mention.start, mention.end, '', {
      text: removeMention(model, mention),
      reason: 'remove',
    });
  }

  function onCompositionStart() {
    composing = true;
  }

  function onCompositionEnd() {
    composing = false;
    evaluate();
  }

  function onBlur() {
    close();
  }

  function onScroll() {
    if (options.highlight) options.highlight.scrollTop = textarea.scrollTop;
    if (state.open && query !== null) update({ anchor: caretRect(textarea, query.start) });
  }

  function onSelectionChange() {
    if (document.activeElement === textarea && !composing) evaluate();
  }

  /**
   * Takes a text the application wrote: a composer that empties itself after a
   * send, a form that resets. A mention left in the model would keep its tint
   * over the field and its id in the value.
   */
  function follow() {
    if (composing || pending !== null || textarea.value === model.text) return;
    commit(applyTextChange(model, textarea.value), 'programmatic');
  }

  /** Reads the query the caret is in and opens, moves or closes the list. */
  function evaluate() {
    if (textarea.readOnly || textarea.disabled || document.activeElement !== textarea) {
      close();

      return;
    }

    const caret = textarea.selectionStart === textarea.selectionEnd ? textarea.selectionEnd : -1;
    const found = caret < 0 ? null : findQuery(model, caret, sources);
    if (found === null || keyOf(found) === dismissed) {
      if (found === null) dismissed = null;
      close();

      return;
    }

    const waiting = state.open || search !== null;
    if (query !== null && keyOf(query) === keyOf(found) && waiting) return;

    dismissed = null;
    query = found;
    run(found);
  }

  /** The rows of an open list after its source changed; the active row stays when it is still there. */
  function refresh() {
    const source = sourceOf(query);
    if (!state.open || query === null || source === undefined || source.search !== undefined)
      return;

    const items = filterMentions(source.items ?? [], query.query);
    if (sameRows(items, state.items)) return;

    const held = items.findIndex((item) => item.id === state.items[state.active]?.id);
    update({ items, active: held >= 0 ? held : firstEnabled(items) });
  }

  function sourceOf(found: MentionQuery | null): MentionSource<T> | undefined {
    return sources.find((item) => item.trigger === found?.trigger);
  }

  function run(found: MentionQuery) {
    const source = sourceOf(found);
    if (source === undefined) return;

    search?.abort();
    search = null;
    const anchor = caretRect(textarea, found.start);
    const base = {
      open: true,
      trigger: found.trigger,
      query: found.query,
      start: found.start,
      anchor,
    };

    if (source.search === undefined) {
      show({ ...base, status: 'ready', items: filterMentions(source.items ?? [], found.query) });

      return;
    }

    const controller = new AbortController();
    let answer: readonly T[] | Promise<readonly T[]>;
    try {
      answer = source.search(found.query, { signal: controller.signal });
    } catch {
      show({ ...base, status: 'error', items: [] });

      return;
    }

    if (!(answer instanceof Promise)) {
      show({ ...base, status: 'ready', items: answer });

      return;
    }

    search = controller;
    const keep = state.open && state.trigger === found.trigger ? state.items : [];
    let drawnAt: number | null = null;
    const wait = later(controller.signal, delay, () => {
      drawnAt = performance.now();
      show({ ...base, status: 'loading', items: keep });
    });

    const settle = (next: Pick<MentionsState<T>, 'status' | 'items'>) => {
      if (controller.signal.aborted) return;
      clearTimeout(wait);
      const rest = drawnAt === null ? 0 : minDuration - (performance.now() - drawnAt);
      later(controller.signal, rest, () => {
        search = null;
        show({ ...base, ...next });
      });
    };

    answer.then(
      (items) => settle({ status: 'ready', items }),
      () => settle({ status: 'error', items: [] }),
    );
  }

  function show(next: Omit<MentionsState<T>, 'active'>) {
    const active =
      next.status === 'loading' && state.active >= 0 && state.active < next.items.length
        ? state.active
        : firstEnabled(next.items);
    update({ ...next, active });
  }

  function update(patch: Partial<MentionsState<T>>) {
    state = { ...state, ...patch };
    if (state.open) textarea.setAttribute('aria-controls', options.listId);
    else textarea.removeAttribute('aria-controls');
    if (state.open && state.active >= 0) {
      textarea.setAttribute('aria-activedescendant', `${options.listId}-${state.active}`);
    } else {
      textarea.removeAttribute('aria-activedescendant');
    }
    options.onStateChange?.(state);
  }

  function step(from: number, by: 1 | -1): number {
    const count = state.items.length;
    for (let offset = 1; offset <= count; offset += 1) {
      const index = (((from + by * offset) % count) + count) % count;
      if (state.items[index]?.disabled !== true) return index;
    }

    return from;
  }

  function setActive(index: number) {
    if (index === state.active || state.items[index]?.disabled === true) return;
    update({ active: index });
  }

  function select(index: number) {
    const item = state.items[index];
    const range = query;
    if (range === null || item === undefined || item.disabled === true) return;

    if (refused(item, sourceOf(range))) {
      dismissed = keyOf(range);
      close();

      return;
    }

    const inserted = insertMention(model, range, {
      trigger: range.trigger,
      label: item.label,
      id: item.id,
    });
    const written = inserted.text.text.slice(range.start, inserted.caret);
    close();
    replace(range.start, range.end, written, { text: inserted.text, reason: 'select' });
  }

  /**
   * Replaces a range of the textarea's text through the browser's own editing
   * command, so undo restores it; where the command is missing, through the
   * value setter and an `input` event.
   */
  function replace(
    start: number,
    end: number,
    text: string,
    next: { text: MentionText; reason: ChangeReason },
  ) {
    pending = next;
    textarea.focus();
    textarea.setSelectionRange(start, end);
    const done =
      typeof document.execCommand === 'function' &&
      document.execCommand(text === '' ? 'delete' : 'insertText', false, text);

    if (!done || pending !== null) {
      setNativeValue(next.text.text);
      const caret = start + text.length;
      textarea.setSelectionRange(caret, caret);
      if (pending !== null) textarea.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

  function setNativeValue(text: string) {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set;
    if (setter) setter.call(textarea, text);
    else textarea.value = text;
  }

  function writeSilently(text: string) {
    setNativeValue(text);
    silent = true;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    silent = false;
  }

  function close() {
    search?.abort();
    search = null;
    query = null;
    if (state.open) update(CLOSED);
  }

  function drawHighlight() {
    const layer = options.highlight;
    if (!layer) return;

    copyTextBox(textarea, layer);
    reserveScrollbar(textarea, layer);
    const fragment = document.createDocumentFragment();
    let cursor = 0;

    for (const mention of model.mentions) {
      fragment.append(model.text.slice(cursor, mention.start));
      const mark = document.createElement('span');
      mark.dataset['part'] = 'mark';
      mark.setAttribute('data-part-mark', '');
      mark.dataset['trigger'] = mention.trigger;
      mark.dataset['id'] = mention.id;
      mark.textContent = model.text.slice(mention.start, mention.end);
      fragment.append(mark);
      cursor = mention.end;
    }

    /* A last empty line has height in the textarea; a space gives it height here. */
    fragment.append(model.text.slice(cursor) + (model.text.endsWith('\n') ? ' ' : ''));
    layer.replaceChildren(fragment);
    layer.scrollTop = textarea.scrollTop;
  }

  return {
    setValue(value) {
      if (value === serializeMentions(model, triggers)) return;
      model = parseMentionText(value, triggers);
      if (textarea.value !== model.text) writeSilently(model.text);
      drawHighlight();
      close();
    },
    setSources(next) {
      sources = next;
      triggers = next.map((source) => source.trigger);
      if (composing) return;
      evaluate();
      refresh();
    },
    select,
    setActive,
    close,
    retry() {
      if (query !== null) run(query);
    },
    getState: () => state,
    destroy() {
      close();
      search?.abort();
      resize?.disconnect();
      unwatch();
      textarea.removeEventListener('input', onInput);
      textarea.removeEventListener('keydown', onKeyDown, true);
      textarea.removeEventListener('compositionstart', onCompositionStart);
      textarea.removeEventListener('compositionend', onCompositionEnd);
      textarea.removeEventListener('blur', onBlur);
      textarea.removeEventListener('focus', evaluate);
      textarea.removeEventListener('pointerup', evaluate);
      textarea.removeEventListener('scroll', onScroll);
      document.removeEventListener('selectionchange', onSelectionChange);
      textarea.removeAttribute('aria-autocomplete');
      textarea.removeAttribute('aria-controls');
      textarea.removeAttribute('aria-activedescendant');
    },
  };
}

/** Offers the pick to its source, which may keep it out of the text. */
function refused<T extends MentionItem>(item: T, source: MentionSource<T> | undefined): boolean {
  let cancelled = false;
  source?.onSelect?.(item, {
    get cancelled() {
      return cancelled;
    },
    cancel() {
      cancelled = true;
    },
  });

  return cancelled;
}

function firstEnabled(items: readonly MentionItem[]): number {
  return items.findIndex((item) => item.disabled !== true);
}

/** Whether two lists draw the same rows. A list written inline is a new array on every render. */
function sameRows(next: readonly MentionItem[], held: readonly MentionItem[]): boolean {
  return (
    next.length === held.length &&
    next.every((item, index) => {
      const other = held[index];

      return (
        item === other ||
        (item.id === other?.id &&
          item.label === other.label &&
          item.description === other.description &&
          item.avatar === other.avatar &&
          item.disabled === other.disabled)
      );
    })
  );
}

function consume(event: KeyboardEvent) {
  event.preventDefault();
  event.stopImmediatePropagation();
}

/** Runs `action` after `ms`, unless `signal` aborts first; at once when `ms` is not positive. */
function later(
  signal: AbortSignal,
  ms: number,
  action: () => void,
): ReturnType<typeof setTimeout> | undefined {
  if (ms <= 0) {
    action();

    return undefined;
  }

  const timer = setTimeout(() => {
    if (!signal.aborted) action();
  }, ms);
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });

  return timer;
}

function keyOf(query: MentionQuery): string {
  return `${query.trigger}:${query.start}:${query.query}`;
}
