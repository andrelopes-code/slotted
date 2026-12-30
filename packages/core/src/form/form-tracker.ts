/**
 * What a form held before the reader changed it.
 *
 * The platform keeps a default beside each value, and it is not that: a
 * framework that owns a value moves the default with it, a hidden input has no
 * default of its own, and a value bound to a property leaves the default empty.
 * So the form is read at the start of each interaction until one changes it,
 * and compared with that reading from then on. What the application writes on
 * its own — an answer that arrived — is not an edit.
 */

import { defaultStateOf, editableControls, stateOf } from './control-state';
import type { Control } from './control-state';

/** Long enough for a framework to write what an event changed. */
const SETTLE = 50;

/** Events that come before the change they lead to, so the form is still as it was. */
const BEFORE = ['pointerdown', 'keydown', 'beforeinput'];
/** Events that come after it. */
const AFTER = ['input', 'change'];
const DURING = ['pointerup', 'click', 'drop'];

/** Popups inside popups a press is followed through, back to the form. */
const MAX_POPUPS = 8;

/** The hidden inputs of one name: what a control the platform has no element for submits. */
interface Hidden {
  /** The component that writes them. */
  readonly owner: Element;
  readonly values: string;
}

interface Tracker {
  isDirty(): boolean;
  initialStateOf(control: Control): string;
  /** The hidden inputs that changed: their name and the component that writes them. */
  changedHidden(): readonly { name: string; owner: Element }[];
  checkpoint(): () => void;
}

const NOTHING = '[]';

const trackers = new WeakMap<HTMLFormElement, Tracker>();

/**
 * Whether the reader changed anything in this form since it was shown, reset or
 * saved. A form nothing tracks is compared with its markup's defaults.
 */
export function isDirty(form: HTMLFormElement): boolean {
  const tracker = trackers.get(form);
  if (tracker !== undefined) return tracker.isDirty();

  return editableControls(form).some((control) => stateOf(control) !== defaultStateOf(control));
}

/** What the control held before the reader changed it. */
export function initialStateOf(form: HTMLFormElement, control: Control): string {
  return trackers.get(form)?.initialStateOf(control) ?? defaultStateOf(control);
}

/** The hidden inputs the reader changed through the component that writes them. */
export function changedHidden(form: HTMLFormElement): readonly { name: string; owner: Element }[] {
  return trackers.get(form)?.changedHidden() ?? [];
}

/**
 * Reads what is being sent. Calling the answer, once the save was accepted,
 * makes it the state the form is compared with; what was typed meanwhile is
 * still an edit.
 */
export function checkpointForm(form: HTMLFormElement): () => void {
  return trackers.get(form)?.checkpoint() ?? (() => undefined);
}

/** Follows a form's edits, and says when it turns edited and back. Returns how to stop. */
export function trackForm(
  form: HTMLFormElement,
  onDirtyChange?: (dirty: boolean) => void,
): () => void {
  const doc = form.ownerDocument;
  const controls = new Map<Control, string>();
  const hidden = new Map<string, Hidden>();
  const changed = new Set<Control | string>();
  let components = new WeakSet<Element>();
  let timer: ReturnType<typeof setTimeout> | undefined;
  /* The form was reset or saved: what it settles on is what it is compared with. */
  let restarting = false;
  let interactions = 0;
  let reported = false;

  const tracker: Tracker = {
    isDirty: () => !restarting && (changed.size > 0 || timer !== undefined) && check(),
    initialStateOf: (control) => controls.get(control) ?? defaultStateOf(control),

    changedHidden: () =>
      Array.from(hidden, ([name, { owner }]) => ({ name, owner })).filter(({ name }) =>
        changed.has(name),
      ),

    checkpoint() {
      const sent = new Map(editableControls(form).map((control) => [control, stateOf(control)]));
      const sentHidden = readHidden(form);
      const sentAt = interactions;

      return () => {
        if (sentAt === interactions) {
          restart();
          return;
        }

        for (const [control, state] of sent) controls.set(control, state);
        for (const [name, { owner }] of hidden) hidden.set(name, { owner, values: NOTHING });
        for (const [name, group] of sentHidden) hidden.set(name, group);
        changed.clear();
        report(check());
      };
    },
  };

  /** Takes the form as it is now for the state it is compared with. */
  function record(edited?: EventTarget | null) {
    controls.clear();
    hidden.clear();
    changed.clear();
    components = new WeakSet();
    adopt(edited);
  }

  /**
   * Takes what the form gained as it is: a field that was just shown is not an
   * edit. The one being edited started from its default, and the first hidden
   * input of a component that was already there is its first value.
   */
  function adopt(edited?: EventTarget | null) {
    for (const [name, group] of readHidden(form)) {
      if (hidden.has(name)) continue;

      hidden.set(name, components.has(group.owner) ? { ...group, values: NOTHING } : group);
    }

    for (const control of editableControls(form)) {
      if (controls.has(control)) continue;

      controls.set(control, control === edited ? defaultStateOf(control) : stateOf(control));
    }

    form.querySelectorAll('[data-ui]').forEach((component) => components.add(component));
    components.add(form);
  }

  /** Compares the form with the state it had; what left the page keeps its verdict. */
  function check(): boolean {
    adopt();

    for (const [control, state] of controls) {
      if (control.form === form) mark(control, stateOf(control) !== state);
      else if (!changed.has(control)) controls.delete(control);
    }

    const present = readHidden(form);
    for (const [name, { owner, values }] of hidden) {
      const now = present.get(name);

      if (now !== undefined || owner.isConnected) mark(name, (now?.values ?? NOTHING) !== values);
      else if (!changed.has(name)) hidden.delete(name);
    }

    return changed.size > 0;
  }

  function mark(key: Control | string, differs: boolean) {
    if (differs) changed.add(key);
    else changed.delete(key);
  }

  function report(dirty: boolean) {
    if (dirty === reported) return;

    reported = dirty;
    onDirtyChange?.(dirty);
  }

  function restart() {
    restarting = true;
    changed.clear();
    settleSoon();
    report(false);
  }

  function settleSoon() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      if (restarting) record();
      restarting = false;
      report(check());
    }, SETTLE);
  }

  function handleInteraction(event: Event) {
    const target = event.composedPath()[0] ?? event.target;
    const edited = AFTER.includes(event.type) ? target : null;

    if (restarting) {
      restarting = false;
      record(edited);
    } else if (BEFORE.includes(event.type) && timer === undefined && changed.size === 0) {
      record();
    } else {
      adopt(edited);
    }

    if (!reaches(form, target)) return;

    interactions += 1;
    settleSoon();
  }

  /* Heard after the framework's own listeners: an application that draws again
     on the answer must not put back the value the event is about to change. */
  function handleEdited() {
    if (timer !== undefined) report(tracker.isDirty());
  }

  function handleReset(event: Event) {
    /* The values are restored after the event, unless a listener cancelled it. */
    setTimeout(() => {
      if (!event.defaultPrevented && trackers.get(form) === tracker) restart();
    });
  }

  const watched = [...BEFORE, ...DURING, ...AFTER];
  for (const type of watched) doc.addEventListener(type, handleInteraction, true);
  for (const type of AFTER) doc.addEventListener(type, handleEdited);
  form.addEventListener('reset', handleReset);
  record();
  trackers.set(form, tracker);

  return () => {
    clearTimeout(timer);
    trackers.delete(form);
    for (const type of watched) doc.removeEventListener(type, handleInteraction, true);
    for (const type of AFTER) doc.removeEventListener(type, handleEdited);
    form.removeEventListener('reset', handleReset);
  };
}

function readHidden(form: HTMLFormElement): Map<string, Hidden> {
  const found = new Map<string, { owner: Element; values: string[] }>();

  for (const element of Array.from(form.elements)) {
    if (!(element instanceof HTMLInputElement) || element.type !== 'hidden') continue;
    if (element.name === '') continue;

    const group = found.get(element.name);
    if (group === undefined) {
      const owner = element.closest('[data-ui]') ?? form;
      found.set(element.name, { owner, values: [element.value] });
    } else {
      group.values.push(element.value);
    }
  }

  return new Map(
    Array.from(found, ([name, { owner, values }]) => [
      name,
      { owner, values: JSON.stringify(values) },
    ]),
  );
}

/** Whether an event happened in the form, or in a popup an element of the form controls. */
function reaches(form: HTMLFormElement, target: EventTarget | null): boolean {
  let node = target instanceof Element ? target : null;

  for (let popups = 0; node !== null && popups < MAX_POPUPS; popups += 1) {
    if (form.contains(node) || (node as { form?: unknown }).form === form) return true;

    node = controllerOf(node);
  }

  return false;
}

function controllerOf(node: Element): Element | null {
  for (let at: Element | null = node; at !== null; at = at.parentElement) {
    if (at.id === '') continue;

    const id = at.id.replace(/["\\]/g, '\\$&');
    const controller = node.ownerDocument.querySelector(`[aria-controls~="${id}"]`);
    if (controller !== null) return controller;
  }

  return null;
}
