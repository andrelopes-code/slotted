import { ChangeDetectionStrategy, Component, computed, Directive, signal } from '@angular/core';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { injectForwarded, injectWritten, SlWrittenAttributes } from './public-api';

/* A word of the family's own, which changes while the application writes none. */
const word = signal('Trail');

@Directive({
  selector: '[testNamed]',
  hostDirectives: [SlWrittenAttributes],
  host: { '[attr.aria-label]': 'label()' },
})
class Named {
  private readonly written = injectWritten('aria-label');

  protected readonly label = computed(() => this.written() ?? word());
}

@Component({
  selector: '[testForwarding]',
  hostDirectives: [SlWrittenAttributes],
  template: `<input [attr.aria-label]="written()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Forwarding {
  protected readonly written = injectForwarded('aria-label');
}

@Directive({
  selector: '[testDescribed]',
  hostDirectives: [SlWrittenAttributes],
  host: { '[attr.aria-describedby]': 'describedBy()' },
})
class Described {
  private readonly written = injectWritten('aria-describedby');

  protected readonly describedBy = computed(() =>
    [this.written(), 'field-help'].filter(Boolean).join(' '),
  );
}

@Component({
  imports: [Described],
  template: `<input testDescribed [attr.aria-describedby]="note()" [title]="title()" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Description {
  readonly note = signal<string | null>('note');
  readonly title = signal('');
}

abstract class Page {
  readonly name = signal<string | null | undefined>('First');
}

@Component({
  imports: [Named, Forwarding],
  template: `<nav testNamed [attr.aria-label]="name()"></nav>
    <div testForwarding [attr.aria-label]="name()"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class AttributeBinding extends Page {}

@Component({
  imports: [Named, Forwarding],
  template: `<nav testNamed [aria-label]="name()"></nav>
    <div testForwarding [aria-label]="name()"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class AriaBinding extends Page {}

@Component({
  imports: [Named, Forwarding],
  template: `<nav testNamed aria-label="First"></nav>
    <div testForwarding aria-label="First"></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Static extends Page {}

@Component({
  imports: [Named, Forwarding],
  template: `<nav testNamed></nav>
    <div testForwarding></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Unwritten extends Page {}

@Component({
  imports: [Named],
  template: `<nav testNamed aria-label="{{ name() }}, orders"></nav>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Interpolated extends Page {}

const BOUND: [string, Type<Page>][] = [
  ['[attr.aria-label]', AttributeBinding],
  ['[aria-label]', AriaBinding],
];

describe('an attribute the application writes on a component that has a value of its own', () => {
  it.each([...BOUND, ['aria-label', Static]] as [string, Type<Page>][])(
    'keeps %s at the first render',
    async (_form, page) => {
      const fixture = await render(page);

      expect(named(fixture)).toBe('First');
      expect(forwarded(fixture)).toBe('First');
    },
  );

  it('keeps an interpolated name', async () => {
    const fixture = await render(Interpolated);

    expect(named(fixture)).toBe('First, orders');
  });

  it.each(BOUND)('follows %s as it changes, and gives its own back', async (_form, page) => {
    const fixture = await render(page);

    await write(fixture, 'Second');
    expect([named(fixture), forwarded(fixture)]).toEqual(['Second', 'Second']);

    await write(fixture, null);
    expect([named(fixture), forwarded(fixture)]).toEqual(['Trail', null]);

    await write(fixture, 'Third');
    expect([named(fixture), forwarded(fixture)]).toEqual(['Third', 'Third']);
  });

  it.each(BOUND)('keeps its own while %s goes from one nothing to another', async (_form, page) => {
    const fixture = await render(page, null);

    await write(fixture, undefined);

    expect(named(fixture)).toBe('Trail');
  });

  it('follows its own word while the application writes none', async () => {
    const fixture = await render(Unwritten);

    word.set('Path');
    await fixture.whenStable();
    const after = named(fixture);
    word.set('Trail');

    expect(after).toBe('Path');
  });

  it.each([...BOUND, ['aria-label', Static]] as [string, Type<Page>][])(
    'names one element with %s when the name goes inside',
    async (_form, page) => {
      const fixture = await render(page);
      const host = () => query(fixture, '[testForwarding]').getAttribute('aria-label') ?? '';

      expect(host()).toBe('');

      await write(fixture, 'Second');

      expect(host()).toBe('');
    },
  );
});

/** A tooltip, or a script of the application, adds its id to the list and takes it back. */
describe('a reference written on the host by code, beside the bindings', () => {
  it('joins the list once, and leaves it', async () => {
    const fixture = TestBed.createComponent(Description);
    await fixture.whenStable();
    const input = (fixture.nativeElement as HTMLElement).querySelector('input')!;
    const check = async (title: string) => {
      fixture.componentInstance.title.set(title);
      await fixture.whenStable();
    };
    expect(input.getAttribute('aria-describedby')).toBe('note field-help');

    for (const turn of ['first', 'second']) {
      input.setAttribute('aria-describedby', 'note field-help tip');
      await check(`${turn}, open`);
      expect(input.getAttribute('aria-describedby')?.split(' ').sort()).toEqual([
        'field-help',
        'note',
        'tip',
      ]);

      const rest = input.getAttribute('aria-describedby')!.split(' ');
      input.setAttribute('aria-describedby', rest.filter((id) => id !== 'tip').join(' '));
      await check(`${turn}, closed`);
      expect(input.getAttribute('aria-describedby')).toBe('note field-help');
    }

    fixture.componentInstance.note.set(null);
    await fixture.whenStable();
    expect(input.getAttribute('aria-describedby')).toBe('field-help');
  });
});

async function render(page: Type<Page>, name?: string | null): Promise<ComponentFixture<Page>> {
  const fixture = TestBed.createComponent(page);
  if (name !== undefined) fixture.componentInstance.name.set(name);
  await fixture.whenStable();

  return fixture;
}

async function write(fixture: ComponentFixture<Page>, name: string | null | undefined) {
  fixture.componentInstance.name.set(name);
  await fixture.whenStable();
}

function named(fixture: ComponentFixture<Page>): string | null {
  return query(fixture, '[testNamed]').getAttribute('aria-label');
}

function forwarded(fixture: ComponentFixture<Page>): string | null {
  return query(fixture, '[testForwarding] input').getAttribute('aria-label');
}

function query(fixture: ComponentFixture<Page>, selector: string): Element {
  return (fixture.nativeElement as HTMLElement).querySelector(selector)!;
}
