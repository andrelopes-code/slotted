import { afterEach, describe, expect, it, vi } from 'vitest';

import { createMentions } from './controller';
import type { MentionItem, MentionSource, MentionsState } from './controller';

const PEOPLE: MentionItem[] = [
  { id: 'u1', label: 'Ana Lima' },
  { id: 'u2', label: 'André Reis', disabled: true },
  { id: 'u3', label: 'Anita Duarte' },
];

describe('createMentions', () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it('opens on a trigger, moves past a disabled row, and inserts the active row', () => {
    const { textarea, states, changes } = setup();

    type(textarea, 'Ask @an');
    expect(last(states)).toMatchObject({ open: true, query: 'an', active: 0, status: 'ready' });
    expect(textarea.getAttribute('aria-activedescendant')).toBe('list-0');

    key(textarea, 'ArrowDown');
    expect(last(states).active).toBe(2);
    key(textarea, 'Enter');

    expect(textarea.value).toBe('Ask @Anita Duarte ');
    expect(changes.at(-1)).toEqual(['Ask @[Anita Duarte](u3) ', 'select']);
    expect(last(states).open).toBe(false);
    expect(textarea.hasAttribute('aria-controls')).toBe(false);
  });

  it('keeps the text on Escape and stays closed for the same query', () => {
    const { textarea, states } = setup();

    type(textarea, '@an');
    const escape = key(textarea, 'Escape');
    expect(escape.defaultPrevented).toBe(true);
    expect(last(states).open).toBe(false);

    document.dispatchEvent(new Event('selectionchange'));
    expect(last(states).open).toBe(false);
    type(textarea, '@ani');
    expect(last(states)).toMatchObject({ open: true, query: 'ani' });
  });

  it('removes a mention whole with Backspace right after it', () => {
    const { textarea, changes } = setup('Hi @[Ana Lima](u1)');
    textarea.setSelectionRange(12, 12);

    key(textarea, 'Backspace');

    expect(textarea.value).toBe('Hi ');
    expect(changes.at(-1)).toEqual(['Hi ', 'remove']);
  });

  it('brings a mention back with the text an undo restores', () => {
    const { textarea, changes } = setup('Hi @[Ana Lima](u1)');
    textarea.setSelectionRange(12, 12);
    key(textarea, 'Backspace');

    textarea.value = 'Hi @Ana Lima';
    textarea.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'historyUndo' }));

    expect(changes.at(-1)).toEqual(['Hi @[Ana Lima](u1)', 'keyboard']);
  });

  it('shows the starting value as text and hands back markup as the reader types', () => {
    const { textarea, changes, layer } = setup('Hi @[Ana Lima](u1)');
    expect(textarea.value).toBe('Hi @Ana Lima');
    expect(layer.querySelector('[data-part="mark"]')?.textContent).toBe('@Ana Lima');
    expect(layer.querySelector<HTMLElement>('[data-part="mark"]')?.dataset['id']).toBe('u1');

    type(textarea, 'Hi @Ana Lima!');

    expect(changes.at(-1)).toEqual(['Hi @[Ana Lima](u1)!', 'keyboard']);
  });

  it('aborts a stale search and shows only the newest answer', async () => {
    const resolvers: Array<(items: MentionItem[]) => void> = [];
    const signals: AbortSignal[] = [];
    const search = vi.fn((_query: string, { signal }: { signal: AbortSignal }) => {
      signals.push(signal);

      return new Promise<MentionItem[]>((resolve) => resolvers.push(resolve));
    });
    const { textarea, states } = setup(undefined, [{ trigger: '@', search }]);

    type(textarea, '@a');
    expect(last(states).status).toBe('loading');
    type(textarea, '@an');
    expect(signals[0]?.aborted).toBe(true);

    resolvers[0]?.([{ id: 'x', label: 'Stale' }]);
    resolvers[1]?.([{ id: 'u1', label: 'Ana Lima' }]);
    await Promise.resolve();
    await Promise.resolve();

    expect(last(states)).toMatchObject({ status: 'ready', query: 'an' });
    expect(last(states).items.map((item) => item.id)).toEqual(['u1']);
  });

  it('draws no wait for a fast answer, and keeps a drawn wait for 400 ms', async () => {
    vi.useFakeTimers();
    let answer: (items: MentionItem[]) => void = () => {};
    const search = () => new Promise<MentionItem[]>((resolve) => (answer = resolve));
    const { textarea, states } = setup(undefined, [{ trigger: '@', search }], {
      delay: 200,
      minDuration: 400,
    });

    type(textarea, '@an');
    vi.advanceTimersByTime(150);
    expect(states.some((state) => state.status === 'loading')).toBe(false);

    vi.advanceTimersByTime(60);
    expect(last(states).status).toBe('loading');
    answer([{ id: 'u1', label: 'Ana Lima' }]);
    await vi.advanceTimersByTimeAsync(100);
    expect(last(states).status).toBe('loading');

    await vi.advanceTimersByTimeAsync(300);
    expect(last(states).status).toBe('ready');
    vi.useRealTimers();
  });

  it('says a failed search failed, and retries on Enter', async () => {
    const search = vi
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce([{ id: 'u1', label: 'Ana Lima' }]);
    const { textarea, states } = setup(undefined, [{ trigger: '@', search }]);

    type(textarea, '@an');
    await vi.waitFor(() => expect(last(states).status).toBe('error'));
    expect(key(textarea, 'Enter').defaultPrevented).toBe(true);

    await vi.waitFor(() => expect(last(states).status).toBe('ready'));
  });

  it('follows a text the application writes: no tint and no id outlive the name', async () => {
    const { textarea, changes, layer } = setup('Hi @[Ana Lima](u1)');

    textarea.value = '';
    await Promise.resolve();

    expect(textarea.value).toBe('');
    expect(layer.querySelector('[data-part="mark"]')).toBeNull();
    expect(changes).toEqual([['', 'programmatic']]);
  });

  it('follows the reset of its form', async () => {
    const { textarea, changes, layer } = setup('Hi @[Ana Lima](u1)');
    const form = document.createElement('form');
    document.body.append(form);
    form.append(textarea);

    form.reset();

    await vi.waitFor(() => expect(layer.querySelector('[data-part="mark"]')).toBeNull());
    expect(changes).toEqual([['', 'programmatic']]);
  });

  it('gives the textarea its own value property back when it is destroyed', () => {
    const { textarea, handle } = setup();
    expect(Object.hasOwn(textarea, 'value')).toBe(true);

    handle.destroy();

    expect(Object.hasOwn(textarea, 'value')).toBe(false);
  });

  it('does not open in a read-only textarea, and takes a value without a change event', () => {
    const { textarea, states, changes, handle } = setup();
    textarea.readOnly = true;

    type(textarea, '@an');
    expect(states.some((state) => state.open)).toBe(false);

    const before = changes.length;
    handle.setValue('Re: @[Ana Lima](u1)');
    expect(textarea.value).toBe('Re: @Ana Lima');
    expect(changes).toHaveLength(before);
  });

  describe('a source of commands', () => {
    const COMMANDS: MentionItem[] = [
      { id: 'assign', label: 'assign' },
      { id: 'close', label: 'close' },
    ];

    it('runs the pick and writes nothing when the pick is refused', () => {
      const picked: string[] = [];
      const onSelect: MentionSource['onSelect'] = (item, request) => {
        picked.push(item.id);
        request.cancel();
      };
      const { textarea, states, changes } = setup(undefined, [
        { trigger: '/', at: 'start', items: COMMANDS, onSelect },
      ]);
      type(textarea, '/as');
      const inputs = vi.fn();
      textarea.addEventListener('input', inputs);
      const before = changes.length;

      expect(key(textarea, 'Enter').defaultPrevented).toBe(true);

      expect(picked).toEqual(['assign']);
      expect(textarea.value).toBe('/as');
      expect(inputs).not.toHaveBeenCalled();
      expect(changes).toHaveLength(before);
      expect(last(states).open).toBe(false);
      expect(document.activeElement).toBe(textarea);
    });

    it('stays closed over the text of a command that ran, and opens for the next one', () => {
      const onSelect: MentionSource['onSelect'] = (_item, request) => request.cancel();
      const { textarea, states } = setup(undefined, [
        { trigger: '/', at: 'start', items: COMMANDS, onSelect },
      ]);
      type(textarea, '/as');
      key(textarea, 'Enter');

      document.dispatchEvent(new Event('selectionchange'));
      expect(last(states).open).toBe(false);

      textarea.value = '';
      for (const text of ['/', '/a', '/as']) type(textarea, text);
      expect(last(states)).toMatchObject({ open: true, query: 'as' });
    });

    it('writes the label when the pick is not refused', () => {
      const onSelect = vi.fn();
      const { textarea } = setup(undefined, [{ trigger: '@', items: PEOPLE, onSelect }]);
      type(textarea, '@an');

      key(textarea, 'Enter');

      expect(onSelect).toHaveBeenCalledOnce();
      expect(textarea.value).toBe('@Ana Lima ');
    });
  });

  describe('sources that change', () => {
    it('open at the caret without another key, and close when they go', () => {
      const { textarea, states, handle } = setup(undefined, []);
      type(textarea, '/');
      expect(states.some((state) => state.open)).toBe(false);

      handle.setSources([{ trigger: '/', items: PEOPLE }]);
      expect(last(states)).toMatchObject({ open: true, trigger: '/', query: '' });

      handle.setSources([]);
      expect(last(states).open).toBe(false);
    });

    it('bring their new rows to a list that is open', () => {
      const { textarea, states, handle } = setup(undefined, [{ trigger: '@', items: [] }]);
      type(textarea, '@an');
      expect(last(states).items).toEqual([]);

      handle.setSources([{ trigger: '@', items: PEOPLE }]);

      expect(last(states).items.map((item) => item.id)).toEqual(['u1', 'u2', 'u3']);
    });

    it('leave a list closed by Escape or by the loss of focus closed', () => {
      const { textarea, states, handle } = setup();
      type(textarea, '@an');
      textarea.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
      handle.setSources([{ trigger: '@', items: [...PEOPLE] }]);
      expect(last(states).open).toBe(false);

      type(textarea, '@ana');
      expect(last(states).open).toBe(true);
      textarea.blur();
      handle.setSources([{ trigger: '@', items: [...PEOPLE] }]);
      expect(last(states).open).toBe(false);
    });

    it('do not search again, or draw again, when only their object is new', () => {
      const search = vi.fn(() => new Promise<MentionItem[]>(() => {}));
      const { textarea, states, handle } = setup(undefined, [{ trigger: '@', search }], {
        delay: 200,
        minDuration: 400,
      });
      type(textarea, '@an');

      handle.setSources([{ trigger: '@', search }]);
      expect(search).toHaveBeenCalledOnce();

      type(textarea, '');
      handle.setSources([{ trigger: '@', items: PEOPLE }]);
      type(textarea, '@an');
      const drawn = states.length;
      handle.setSources([{ trigger: '@', items: PEOPLE.map((item) => ({ ...item })) }]);
      expect(states).toHaveLength(drawn);
    });
  });
});

function setup(
  value?: string,
  sources: MentionSource[] = [{ trigger: '@', items: PEOPLE }],
  timing = { delay: 0, minDuration: 0 },
) {
  const textarea = document.createElement('textarea');
  const layer = document.createElement('div');
  document.body.append(textarea, layer);
  textarea.focus();
  const states: MentionsState[] = [];
  const changes: Array<[string, string]> = [];
  const handle = createMentions(textarea, {
    sources,
    value,
    listId: 'list',
    highlight: layer,
    ...timing,
    onStateChange: (state) => states.push(state),
    onValueChange: (next, reason) => changes.push([next, reason]),
  });

  return { textarea, layer, states, changes, handle };
}

function type(textarea: HTMLTextAreaElement, text: string) {
  textarea.value = text;
  textarea.setSelectionRange(text.length, text.length);
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
}

function key(textarea: HTMLTextAreaElement, name: string): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true });
  textarea.dispatchEvent(event);

  return event;
}

function last(states: MentionsState[]): MentionsState {
  return states.at(-1) ?? ({ open: false } as MentionsState);
}
