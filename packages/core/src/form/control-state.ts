/** What one control holds, as text two readings of it can be compared by. */

export type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** Inputs that hold nothing a reader edits. */
const NOT_EDITED = new Set(['hidden', 'submit', 'button', 'reset', 'image']);

/** The form's controls a reader edits, in document order. */
export function editableControls(form: HTMLFormElement): Control[] {
  return Array.from(form.elements).filter(isEditable);
}

export function stateOf(control: Control): string {
  if (control instanceof HTMLSelectElement) return selected(control, (option) => option.selected);
  if (control instanceof HTMLTextAreaElement) return control.value;
  if (isToggle(control)) return String(control.checked);
  if (control.type === 'file') return fileNames(control);

  return control.value;
}

/** What the markup gave the control. */
export function defaultStateOf(control: Control): string {
  if (control instanceof HTMLSelectElement) {
    const options = Array.from(control.options);
    /* A list with no default shows its first option, which nobody chose. */
    const shown = control.multiple || options.some((option) => option.defaultSelected);

    return selected(control, (option) =>
      shown ? option.defaultSelected : option === options.find((candidate) => !candidate.disabled),
    );
  }
  if (control instanceof HTMLTextAreaElement) return control.defaultValue;
  if (isToggle(control)) return String(control.defaultChecked);

  return control.type === 'file' ? '' : control.defaultValue;
}

/** Whether a state of this list includes the option. */
export function includesOption(state: string, option: HTMLOptionElement): boolean {
  return (JSON.parse(state) as string[]).includes(option.value);
}

export function fileNames(control: HTMLInputElement): string {
  return Array.from(control.files ?? [], (file) => file.name).join(', ');
}

function selected(control: HTMLSelectElement, pick: (option: HTMLOptionElement) => boolean) {
  return JSON.stringify(
    Array.from(control.options)
      .filter(pick)
      .map((option) => option.value),
  );
}

function isToggle(control: HTMLInputElement): boolean {
  return control.type === 'checkbox' || control.type === 'radio';
}

function isEditable(element: Element): element is Control {
  if (element instanceof HTMLInputElement) return !NOT_EDITED.has(element.type);

  return element instanceof HTMLTextAreaElement || element instanceof HTMLSelectElement;
}
