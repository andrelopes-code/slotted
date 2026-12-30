import { afterEach, describe, expect, it, vi } from 'vitest';

import { createDismissableLayer } from '../dismissable-layer/dismissable-layer';

import { actionsSide, createInlineEdit, focusEditor, isEmpty, runSave } from './inline-edit';

const handles: Array<{ destroy(): void }> = [];

describe('actionsSide', () => {
  afterEach(() => document.body.replaceChildren());

  it('opens the tray under the editor, over it only when a clipping edge is below and room is above', () => {
    const scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    scroller.innerHTML =
      '<div id="root"><div data-part="editor"></div><div data-part="actions"></div></div>';
    document.body.append(scroller);
    const root = scroller.querySelector<HTMLElement>('#root')!;
    place(scroller, 0, 300);
    place(root.querySelector('[data-part="actions"]')!, 0, 34);

    place(root.querySelector('[data-part="editor"]')!, 100, 134);
    expect(actionsSide(root)).toBe('bottom');

    place(root.querySelector('[data-part="editor"]')!, 260, 294);
    expect(actionsSide(root)).toBe('top');

    place(root.querySelector('[data-part="editor"]')!, 10, 294);
    expect(actionsSide(root)).toBe('bottom');
  });
});

function place(element: Element, top: number, bottom: number) {
  element.getBoundingClientRect = () =>
    ({ top, bottom, height: bottom - top, left: 0, right: 0, width: 0, x: 0, y: top }) as DOMRect;
}

describe('createInlineEdit', () => {
  afterEach(() => {
    for (const handle of handles.splice(0)) handle.destroy();
    document.body.replaceChildren();
  });

  it('saves on Enter in a field, and not in a textarea or on a button', () => {
    const { root, saves } = setup('<input /><textarea></textarea><button>Pick</button>');

    key(root.querySelector('textarea')!, 'Enter');
    key(root.querySelector('button')!, 'Enter');
    expect(saves).toEqual([]);

    key(root.querySelector('input')!, 'Enter');
    key(root.querySelector('textarea')!, 'Enter', { ctrlKey: true });

    expect(saves).toEqual(['keyboard', 'keyboard']);
  });

  it('leaves an Enter another handler took, or one typed while composing', () => {
    const { root, saves } = setup('<input />');
    const input = root.querySelector('input')!;
    input.addEventListener('keydown', (event) => event.preventDefault(), { once: true });

    key(input, 'Enter');
    key(input, 'Enter', { isComposing: true });

    expect(saves).toEqual([]);
  });

  it('drops the draft on Escape, and a popup open inside the editor takes Escape first', () => {
    const { root, drops } = setup('<input />');
    const popup = document.createElement('div');
    document.body.append(popup);
    const closed: string[] = [];
    const layer = createDismissableLayer(popup, {
      onDismiss: (request) => closed.push(request.reason),
    });

    key(root.querySelector('input')!, 'Escape');
    expect(closed).toEqual(['escape']);
    expect(drops).toEqual([]);

    layer.destroy();
    key(root.querySelector('input')!, 'Escape');

    expect(drops).toEqual(['escape']);
  });

  it('saves when focus or a press leaves, and not inside a popup opened from the editor', () => {
    const { root, saves } = setup('<input />');
    const popup = document.createElement('div');
    popup.innerHTML = '<button>Option</button>';
    const outside = document.createElement('button');
    document.body.append(popup, outside);
    const layer = createDismissableLayer(popup, { onDismiss: () => {} });

    root.querySelector('input')!.focus();
    popup.querySelector('button')!.focus();
    press(popup);
    expect(saves).toEqual([]);

    layer.destroy();
    outside.focus();

    expect(saves).toEqual(['blur']);
  });

  it('keeps editing on a press outside when commitOnBlur is off', () => {
    const { saves } = setup('<input />', { commitOnBlur: () => false });

    press(document.body);

    expect(saves).toEqual([]);
  });

  it('answers nothing while a save runs', () => {
    const { root, saves, drops } = setup('<input />', { busy: () => true });

    key(root.querySelector('input')!, 'Enter');
    key(root.querySelector('input')!, 'Escape');
    press(document.body);

    expect([saves, drops]).toEqual([[], []]);
  });
});

describe('focusEditor', () => {
  it('focuses the first field and selects its text', () => {
    const editor = document.createElement('div');
    editor.innerHTML = '<span>Name</span><input value="Northwind" />';
    document.body.append(editor);

    focusEditor(editor);

    const input = editor.querySelector('input')!;
    expect(document.activeElement).toBe(input);
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 9]);
    editor.remove();
  });
});

describe('runSave', () => {
  const failed = 'Could not save.';

  it('answers null when there is nothing to call, or the call settles with nothing', async () => {
    const context = { signal: new AbortController().signal, failed, onError: vi.fn() };

    expect(await runSave(undefined, 'a', context)).toBeNull();
    expect(await runSave(async () => {}, 'a', context)).toBeNull();
  });

  it('answers the refusal the call returns, and the failure message when it throws', async () => {
    const context = { signal: new AbortController().signal, failed, onError: vi.fn() };

    expect(await runSave(() => 'Name is taken.', 'a', context)).toBe('Name is taken.');
    expect(await runSave(() => Promise.reject(new Error('500')), 'a', context)).toBe(failed);
  });

  it('hands over what the save threw, unless the editor had already dropped it', async () => {
    const controller = new AbortController();
    const onError = vi.fn();
    const context = { signal: controller.signal, failed, onError };
    const error = new Error('offline');

    await runSave(() => Promise.reject(error), 'a', context);
    expect(onError.mock.calls).toEqual([[error]]);

    controller.abort();
    await runSave(() => Promise.reject(error), 'a', context);
    expect(onError).toHaveBeenCalledOnce();
  });

  it('hands the value and the signal to the call', async () => {
    const save = vi.fn();
    const controller = new AbortController();

    await runSave(save, 42, { signal: controller.signal, failed, onError: vi.fn() });

    expect(save).toHaveBeenCalledWith(42, { signal: controller.signal });
  });
});

function setup(
  html: string,
  overrides: Partial<{ busy: () => boolean; commitOnBlur: () => boolean }> = {},
) {
  const root = document.createElement('div');
  root.innerHTML = html;
  document.body.append(root);
  const saves: string[] = [];
  const drops: string[] = [];
  const handle = createInlineEdit(root, {
    busy: () => false,
    commitOnBlur: () => true,
    ...overrides,
    onSave: (reason) => saves.push(reason),
    onDrop: (reason) => drops.push(reason),
  });

  handles.push(handle);

  return { root, saves, drops };
}

function key(target: HTMLElement, name: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', {
    key: name,
    bubbles: true,
    cancelable: true,
    ...init,
  });
  target.dispatchEvent(event);

  return event;
}

function press(target: Element) {
  target.dispatchEvent(new Event('pointerdown', { bubbles: true }));
}

describe('isEmpty', () => {
  it('reads nothing, an empty text and an empty list as empty, and zero as a value', () => {
    expect([null, undefined, '', []].map(isEmpty)).toEqual([true, true, true, true]);
    expect([0, 'a', ['x'], false].map(isEmpty)).toEqual([false, false, false, false]);
  });
});
