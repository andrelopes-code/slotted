/**
 * What a reader changed in a form, one entry per
 * field, in document order, for the dialog that asks before leaving.
 */

import { editableControls, includesOption, stateOf } from './control-state';
import type { Control } from './control-state';
import { changedHidden, initialStateOf, isDirty } from './form-tracker';

export type FormChangeKind = 'text' | 'toggle' | 'choice' | 'secret';

export interface FormChange {
  /** The field's name, or its id when it has none. */
  readonly key: string;
  /** What the reader calls the field: its label, its accessible name, or its name. */
  readonly label: string;
  /**
   * `text`: before and after are the values; `toggle`: `'true'` or `'false'`;
   * `choice`: the labels of the options chosen; `secret`: a password, or a
   * control that submits keys and not its words: the values are never given.
   */
  readonly kind: FormChangeKind;
  readonly before: string;
  readonly after: string;
}

/** A control a hidden input speaks for, by the name the reader knows it by. */
const NAMED = [
  'input:not([type="hidden"]), select, textarea',
  '[role="combobox"], [role="listbox"], button',
];

/** The fields edited since the form was shown, reset or saved, as the reader sees them. */
export function formChanges(form: HTMLFormElement): FormChange[] {
  const changes: FormChange[] = [];
  const seen = new Set<string>();
  const listed: Control[] = [];

  /* The hidden inputs are compared here too, before they are asked for below. */
  if (!isDirty(form)) return changes;

  for (const element of editableControls(form)) {
    const key = element.name || element.id;
    if (key === '' || seen.has(key)) continue;

    const change = changeOf(form, element, key);
    if (change === null) continue;

    seen.add(key);
    listed.push(element);
    changes.push(change);
  }

  for (const { name, owner } of changedHidden(form)) {
    /* A number field writes both what is typed and what is submitted. */
    if (seen.has(name) || listed.some((element) => owner.contains(element))) continue;

    changes.push({
      key: name,
      label: ownerLabel(owner, name),
      kind: 'secret',
      before: '',
      after: '',
    });
  }

  return changes;
}

function changeOf(form: HTMLFormElement, element: Control, key: string): FormChange | null {
  if (element.type === 'radio') return groupChange(form, element as HTMLInputElement, key);
  if (element.type === 'checkbox') return checkboxChange(form, element as HTMLInputElement, key);

  const before = initialStateOf(form, element);
  const after = stateOf(element);
  if (before === after) return null;

  const label = labelOf(element);
  if (element instanceof HTMLSelectElement) {
    const texts = (state: string) =>
      Array.from(element.options)
        .filter((option) => includesOption(state, option))
        .map((option) => option.text.trim())
        .join(', ');

    return { key, label, kind: 'choice', before: texts(before), after: texts(after) };
  }
  if (element.type === 'password') return { key, label, kind: 'secret', before: '', after: '' };

  return { key, label, kind: 'text', before, after };
}

/* One checkbox is a toggle; several under one name are a choice among them. */
function checkboxChange(
  form: HTMLFormElement,
  element: HTMLInputElement,
  key: string,
): FormChange | null {
  if (element.name !== '' && sameName(form, element).length > 1) {
    return groupChange(form, element, key);
  }

  const before = initialStateOf(form, element);
  const after = stateOf(element);
  if (before === after) return null;

  return { key, label: labelOf(element), kind: 'toggle', before, after };
}

function groupChange(
  form: HTMLFormElement,
  element: HTMLInputElement,
  key: string,
): FormChange | null {
  const group = element.name === '' ? [element] : sameName(form, element);
  if (group.every((box) => stateOf(box) === initialStateOf(form, box))) return null;

  const chosen = (state: (box: HTMLInputElement) => string) =>
    group
      .filter((box) => state(box) === 'true')
      .map(labelOf)
      .join(', ');

  return {
    key,
    label: groupLabel(element),
    kind: 'choice',
    before: chosen((box) => initialStateOf(form, box)),
    after: chosen(stateOf),
  };
}

function sameName(form: HTMLFormElement, element: HTMLInputElement): HTMLInputElement[] {
  return Array.from(form.elements).filter(
    (other): other is HTMLInputElement =>
      other instanceof HTMLInputElement &&
      other.type === element.type &&
      other.name === element.name,
  );
}

/** The name of a control that submits through hidden inputs: its own, or its field's. */
function ownerLabel(owner: Element, name: string): string {
  const own = namedBy(owner);
  if (own !== null) return own;

  for (const selector of NAMED) {
    const element = owner.querySelector<HTMLElement>(selector);
    if (element !== null) return labelText(element) ?? namedBy(element) ?? name;
  }

  return name;
}

function labelOf(element: Control): string {
  return labelText(element) ?? namedBy(element) ?? element.name ?? element.id;
}

/** The text of an element's label, without the text of a control nested inside it. */
function labelText(element: HTMLElement): string | null {
  const label = (element as { labels?: NodeListOf<HTMLLabelElement> | null }).labels?.[0];

  if (label !== undefined) {
    const copy = label.cloneNode(true) as HTMLElement;

    copy.querySelectorAll('input, select, textarea').forEach((nested) => nested.remove());

    const text = clean(copy.textContent);

    if (text !== '') return text;
  }

  return null;
}

/* A group is named by its fieldset's legend or its radiogroup's name. */
function groupLabel(element: HTMLInputElement): string {
  const group = element.closest('fieldset, [role="radiogroup"], [role="group"]');
  const legend = group?.querySelector(':scope > legend');

  if (legend) return clean(legend.textContent);
  if (group instanceof HTMLElement) return namedBy(group) ?? element.name;

  return element.name;
}

function namedBy(element: Element): string | null {
  const label = element.getAttribute('aria-label');

  if (label) return clean(label);

  const ids = element.getAttribute('aria-labelledby');

  if (!ids) return null;

  const text = ids
    .split(/\s+/)
    .map((id) => element.ownerDocument.getElementById(id)?.textContent ?? '')
    .join(' ');

  return clean(text) || null;
}

function clean(text: string | null): string {
  return (text ?? '').replace(/\s+/g, ' ').trim();
}
