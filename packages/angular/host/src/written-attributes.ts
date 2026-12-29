import { Directive, ElementRef, HostAttributeToken, inject, signal } from '@angular/core';
import type { AfterViewChecked, DoCheck, Signal, WritableSignal } from '@angular/core';

/** The attributes that hold a list of ids, to which more than one author adds. */
const LISTS = ['aria-labelledby', 'aria-describedby'];

interface Watched {
  readonly written: WritableSignal<string | null>;
  /** The value goes to an element inside, so the host gives it up. */
  readonly inside: boolean;
  /** What the host carried at the end of the last check: a difference since then is the application's. */
  shown: string | null;
}

interface Withheld {
  readonly name: string;
  readonly when: () => boolean;
  /** What the application wrote, while the host does not show it. */
  value: string | null;
}

/**
 * Tells what the application writes on a host from what the component writes there, in every
 * form a template has: `name="…"`, `[name]`, `[attr.name]` and an interpolation.
 *
 * A host binding runs after the bindings of the application and writes over them, so a component
 * with a value of its own for `aria-label` silently took the place of a bound one. This reads the
 * attribute between the two. It goes in the `hostDirectives` of the component, which reads the
 * value with `injectWritten` or `injectForwarded`.
 */
@Directive({ standalone: true })
export class SlWrittenAttributes implements DoCheck, AfterViewChecked {
  private readonly host: HTMLElement = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly watched = new Map<string, Watched>();
  private readonly withheld: Withheld[] = [];

  /** The attribute `name` as the application writes it. `stated` is its value in the markup. */
  watch(name: string, stated: string | null, inside: boolean): Signal<string | null> {
    const known = this.watched.get(name);
    if (known) return known.written.asReadonly();

    /* Before the first check, a value that is not in the markup is one a server rendered, and
       whose it was cannot be told: the binding it came from writes it again. */
    if (stated === null || inside) this.host.removeAttribute(name);

    const written = signal(stated);
    this.watched.set(name, { written, inside, shown: inside ? null : stated });

    return written.asReadonly();
  }

  /**
   * Called by a directive beside the component, after it writes in `name` by code: what the host
   * has there now is not the application's.
   */
  settle(name: string): void {
    const entry = this.watched.get(name);
    if (entry) entry.shown = this.host.getAttribute(name);
  }

  /** Keeps the attribute `name` off the host while `when` is true. */
  withhold(name: string, when: () => boolean): void {
    this.withheld.push({ name, when, value: null });
  }

  ngDoCheck(): void {
    for (const [name, entry] of this.watched) {
      const current = this.host.getAttribute(name);
      if (current === entry.shown) continue;

      /* A binding that goes from null to undefined takes away the component's own value, and the
         host binding, whose value did not change, does not write it again. */
      if (current === null && entry.written() === null) this.host.setAttribute(name, entry.shown!);

      entry.written.set(LISTS.includes(name) ? withoutOwn(current, entry) : current);
      /* Emptied, not removed: only so does the next check see a binding that takes its value back. */
      if (entry.inside && current !== null) this.host.setAttribute(name, '');
    }
  }

  ngAfterViewChecked(): void {
    for (const [name, entry] of this.watched) {
      entry.shown = this.host.getAttribute(name);
    }

    for (const entry of this.withheld) this.hold(entry);
  }

  private hold(entry: Withheld): void {
    const current = this.host.getAttribute(entry.name);

    if (entry.when()) {
      if (current === null) return;

      entry.value = current;
      this.host.removeAttribute(entry.name);
      return;
    }

    /* One the application wrote in the meantime is the newer. */
    if (current === null && entry.value !== null) this.host.setAttribute(entry.name, entry.value);
    entry.value = null;
  }
}

/**
 * What the application writes in the attribute `name` of the host, or null: for a component that
 * gives the attribute a value of its own, or asks whether the application gave one. The component
 * lists `SlWrittenAttributes` in its `hostDirectives`.
 */
export function injectWritten(name: string): Signal<string | null> {
  return watch(name, false);
}

/**
 * What the application writes in the attribute `name` of the host, for a component that puts it on
 * an element inside: the host stops showing it, so one element has the name and not two. The
 * component lists `SlWrittenAttributes` in its `hostDirectives`.
 */
export function injectForwarded(name: string): Signal<string | null> {
  return watch(name, true);
}

/**
 * Keeps the attribute `name` off the host while `when` is true, and gives back the last value the
 * application wrote in it: for the `href` of a link that is not available. The component lists
 * `SlWrittenAttributes` in its `hostDirectives`.
 */
export function withholdWritten(name: string, when: () => boolean): void {
  inject(SlWrittenAttributes, { self: true }).withhold(name, when);
}

/**
 * A list of ids changed by code still has the ones the component added: taken for the application's,
 * they would be added again at each change.
 */
function withoutOwn(current: string | null, entry: Watched): string | null {
  const written = ids(entry.written());
  const own = ids(entry.shown).filter((id) => !written.includes(id));

  return (
    ids(current)
      .filter((id) => !own.includes(id))
      .join(' ') || null
  );
}

function ids(list: string | null): string[] {
  return list?.split(/\s+/).filter(Boolean) ?? [];
}

function watch(name: string, inside: boolean): Signal<string | null> {
  const stated = inject(new HostAttributeToken(name), { optional: true });

  return inject(SlWrittenAttributes, { self: true }).watch(name, stated, inside);
}
