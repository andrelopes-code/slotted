import { spokenText } from './spoken-text';

/**
 * The label of a control, as a reader hears it, or its own name: the words
 * that head the sheet a select, a multi-select or a picker opens on a phone.
 * Read from the element `aria-labelledby` names, then the field's own
 * `<label>`, then `aria-label`.
 */
export function controlLabel(control: HTMLElement | null): string {
  if (control === null) return '';

  const labelledBy = control.getAttribute('aria-labelledby');
  const named = labelledBy === null ? null : control.ownerDocument.getElementById(labelledBy);
  const label = named ?? (control as HTMLInputElement).labels?.[0] ?? null;
  const text = label === null ? '' : spokenText(label);

  return text === '' ? (control.getAttribute('aria-label') ?? '') : text;
}
