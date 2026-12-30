import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { formChanges } from './form-changes';
import { checkpointForm, isDirty, trackForm } from './form-tracker';

const stops: (() => void)[] = [];

beforeEach(() => vi.useFakeTimers());

afterEach(() => {
  for (const stop of stops.splice(0)) stop();
  vi.useRealTimers();
});

describe('isDirty of a form nothing tracks', () => {
  it('compares each control with its default', () => {
    const form = formOf('<input name="a" value="x"><input name="b" type="checkbox">');
    expect(isDirty(form)).toBe(false);

    control(form, 'a').value = 'z';
    expect(isDirty(form)).toBe(true);

    control(form, 'a').value = 'x';
    control(form, 'b').checked = true;
    expect(isDirty(form)).toBe(true);
  });

  it('does not take the option a select shows on its own for an edit', () => {
    const form = formOf('<select name="a"><option>one</option><option>two</option></select>');
    expect(isDirty(form)).toBe(false);

    form.querySelector('select')!.value = 'two';
    expect(isDirty(form)).toBe(true);
  });
});

describe('trackForm', () => {
  it('sees an edit of a field whose default follows its value', () => {
    const form = tracked('<label>Name <input name="name" value="Northwind"></label>');

    editControlled(control(form, 'name'), 'Contoso');

    expect(isDirty(form)).toBe(true);
    expect(formChanges(form)).toEqual([
      { key: 'name', label: 'Name', kind: 'text', before: 'Northwind', after: 'Contoso' },
    ]);

    editControlled(control(form, 'name'), 'Northwind');
    expect(isDirty(form)).toBe(false);
  });

  it('does not take values the application wrote for an edit, and compares with them after', () => {
    const form = tracked('<input name="name"><input name="city">');
    write(control(form, 'name'), 'Northwind');
    write(control(form, 'city'), 'Porto');
    expect(isDirty(form)).toBe(false);

    press(control(form, 'city'));
    vi.runAllTimers();
    expect(isDirty(form)).toBe(false);

    editControlled(control(form, 'city'), 'Lisbon');
    expect(formChanges(form).map((change) => [change.key, change.before])).toEqual([
      ['city', 'Porto'],
    ]);
  });

  it('sees a hidden value a press changed, in the form or in a popup it controls', () => {
    const form = tracked(`
      <div data-ui="select">
        <button id="trigger" type="button" aria-label="Carrier" aria-controls="list">A</button>
        <input type="hidden" name="carrier" value="a">
      </div>
    `);
    const list = document.createElement('div');
    list.id = 'list';
    list.innerHTML = '<div role="option"></div>';
    document.body.append(list);

    press(list.firstElementChild!);
    write(control(form, 'carrier'), 'b');
    list.remove();
    vi.runAllTimers();

    expect(isDirty(form)).toBe(true);
    expect(formChanges(form)).toEqual([
      { key: 'carrier', label: 'Carrier', kind: 'secret', before: '', after: '' },
    ]);
  });

  it('does not take what a press outside the form changed for an edit', () => {
    const form = tracked('<input name="name" value="Northwind">');
    const other = document.createElement('button');
    document.body.append(other);

    press(other);
    write(control(form, 'name'), 'Contoso');
    vi.runAllTimers();

    expect(isDirty(form)).toBe(false);
  });

  it('takes a field shown later as it is, and a first value of one that was there as an edit', () => {
    const form = tracked(`
      <div data-ui="tags-input"><input id="tag" aria-label="Tags"></div>
      <button type="button" id="more"></button>
    `);
    press(form.querySelector('#more')!);
    form.insertAdjacentHTML(
      'beforeend',
      '<div data-ui="number-field"><input type="hidden" name="limit" value="5"></div><input name="note" value="n">',
    );
    vi.runAllTimers();
    expect(isDirty(form)).toBe(false);

    press(form.querySelector('#tag')!);
    form
      .querySelector('[data-ui="tags-input"]')!
      .insertAdjacentHTML('beforeend', '<input type="hidden" name="tags" value="new">');
    vi.runAllTimers();

    expect(isDirty(form)).toBe(true);
    expect(formChanges(form).map((change) => change.label)).toEqual(['Tags']);
  });

  it('keeps the edit of a field that left the page', () => {
    const form = tracked('<div><input name="name" value="Northwind"></div><input name="b">');
    editControlled(control(form, 'name'), 'Contoso');
    vi.runAllTimers();

    form.querySelector('div')!.remove();
    press(control(form, 'b'));
    vi.runAllTimers();

    expect(isDirty(form)).toBe(true);
  });

  it('starts over from what the form holds after a reset', () => {
    const form = tracked('<input name="name" value="Northwind">');
    control(form, 'name').value = 'Contoso';
    control(form, 'name').dispatchEvent(new Event('input', { bubbles: true }));
    expect(isDirty(form)).toBe(true);

    form.reset();
    vi.advanceTimersByTime(0);
    expect(isDirty(form)).toBe(false);

    control(form, 'name').value = 'At once';
    control(form, 'name').dispatchEvent(new Event('input', { bubbles: true }));
    expect(isDirty(form)).toBe(true);
    vi.runAllTimers();
    expect(isDirty(form)).toBe(true);
  });

  it('leaves the edits alone when the reset was cancelled', () => {
    const form = tracked('<input name="name" value="Northwind">');
    form.addEventListener('reset', (event) => event.preventDefault());
    editControlled(control(form, 'name'), 'Contoso');

    form.reset();
    vi.runAllTimers();

    expect(isDirty(form)).toBe(true);
  });

  it('tells when the form turns edited and back, once each', () => {
    const heard = vi.fn();
    const form = tracked('<input name="name" value="Northwind">', heard);

    editControlled(control(form, 'name'), 'C');
    editControlled(control(form, 'name'), 'Co');
    expect(heard.mock.calls).toEqual([[true]]);

    form.reset();
    write(control(form, 'name'), 'Northwind');
    vi.runAllTimers();
    expect(heard.mock.calls).toEqual([[true], [false]]);
  });

  it('is left alone once stopped', () => {
    const form = formOf('<input name="name" value="Northwind">');
    trackForm(form)();
    editControlled(control(form, 'name'), 'Contoso');

    expect(isDirty(form)).toBe(false);
  });
});

describe('checkpointForm', () => {
  it('makes what was sent the saved state, with what the server wrote over it', () => {
    const form = tracked('<input name="name" value="Northwind">');
    editControlled(control(form, 'name'), ' Contoso ');

    const accept = checkpointForm(form);
    expect(isDirty(form)).toBe(true);
    accept();
    write(control(form, 'name'), 'Contoso');
    vi.runAllTimers();

    expect(isDirty(form)).toBe(false);
  });

  it('keeps what was typed while it saved as an edit of what was sent', () => {
    const form = tracked('<input name="name" value="Northwind"><input name="city" value="Porto">');
    editControlled(control(form, 'name'), 'Contoso');

    const accept = checkpointForm(form);
    editControlled(control(form, 'city'), 'Lisbon');
    accept();
    vi.runAllTimers();

    expect(formChanges(form).map((change) => [change.key, change.before])).toEqual([
      ['city', 'Porto'],
    ]);
  });

  it('does nothing for a form nothing tracks', () => {
    const form = formOf('<input name="name" value="Northwind">');
    control(form, 'name').value = 'Contoso';
    checkpointForm(form)();

    expect(isDirty(form)).toBe(true);
  });
});

function formOf(html: string): HTMLFormElement {
  const form = document.createElement('form');
  form.innerHTML = html;
  document.body.replaceChildren(form);

  return form;
}

function tracked(html: string, onDirtyChange?: (dirty: boolean) => void): HTMLFormElement {
  const form = formOf(html);
  stops.push(trackForm(form, onDirtyChange));

  return form;
}

const control = (form: HTMLFormElement, name: string) =>
  form.elements.namedItem(name) as HTMLInputElement;

/** What a framework does with a value it owns: the default moves with it. */
function write(input: HTMLInputElement, value: string) {
  input.value = value;
  input.defaultValue = value;
}

function press(target: Element) {
  for (const type of ['pointerdown', 'pointerup', 'click']) {
    target.dispatchEvent(new Event(type, { bubbles: true, composed: true }));
  }
}

function editControlled(input: HTMLInputElement, value: string) {
  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }));
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  write(input, value);
}
