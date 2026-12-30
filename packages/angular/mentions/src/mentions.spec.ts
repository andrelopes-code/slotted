import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { MentionSource } from '@slotted/core/mentions';
import { describe, expect, it, vi } from 'vitest';

import { SlPromptComposer, SlPromptComposerInput } from '@slotted/angular/prompt-composer';
import { SlTextarea } from '@slotted/angular/textarea';

import { SlMentions } from './mentions';

const PEOPLE = [
  { id: 'user:1', label: 'Ana Lima', description: 'Finance', avatar: '' },
  { id: 'user:2', label: 'Anita Duarte', description: 'Logistics', avatar: '' },
  { id: 'user:3', label: 'Bruno Costa', description: 'Sales', avatar: '' },
];

@Component({
  standalone: true,
  imports: [SlMentions, SlPromptComposer, SlPromptComposerInput, SlTextarea],
  template: '',
})
class Host {
  readonly people = [{ trigger: '@', items: PEOPLE }];
  readonly values: string[] = [];
  readonly reasons: string[] = [];
  readonly submitted: string[] = [];
  search = vi.fn();
  readonly value = signal<string | undefined>('');
  readonly draft = signal('');
  readonly ran: string[] = [];
  readonly commands: MentionSource[] = [
    {
      trigger: '/',
      at: 'start',
      items: [{ id: 'assign', label: 'assign' }],
      onSelect: (item, request) => {
        request.cancel();
        this.draft.set('');
        this.ran.push(item.id);
      },
    },
  ];

  get searched() {
    return [{ trigger: '#', search: this.search }];
  }

  record(request: { value: string; reason: string }) {
    this.values.push(request.value);
    this.reasons.push(request.reason);
    this.value.set(request.value);
  }
}

function renderTemplate(template: string) {
  TestBed.resetTestingModule();
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();

  return fixture;
}

describe('SlMentions', () => {
  it('opens a list at the trigger, marks the query, and inserts the picked name', async () => {
    const fixture = renderTemplate(`
      <sl-mentions [sources]="people" (valueChangeRequest)="record($event)">
        <textarea slTextarea aria-label="Comment"></textarea>
      </sl-mentions>
    `);
    const textarea = await ready(fixture);

    await type(fixture, textarea, 'Ask @an');
    const options = [...document.querySelectorAll<HTMLElement>('[role="option"]')];
    expect(options.map((row) => row.textContent?.replace(/\s+/g, ''))).toEqual([
      'ALAnaLimaFinance',
      'ADAnitaDuarteLogistics',
    ]);
    expect(document.querySelector('[role="listbox"] mark')?.textContent).toBe('An');
    expect(options[0]?.querySelector('[data-part="label"]')?.textContent).toBe('Ana Lima');
    expect(textarea.getAttribute('aria-activedescendant')).toBe(options[0]?.id);

    options[1]?.click();
    await settle(fixture);

    expect(textarea.value).toBe('Ask @Anita Duarte ');
    expect(fixture.componentInstance.values.at(-1)).toBe('Ask @[Anita Duarte](user:2) ');
    expect(fixture.componentInstance.reasons.at(-1)).toBe('select');
    expect(document.querySelector('[role="listbox"]')).toBeNull();
  });

  it('draws each mention on the layer over the textarea and posts the value with the form', async () => {
    const fixture = renderTemplate(`
      <form>
        <sl-mentions name="comment" defaultValue="Hi @[Ana Lima](user:1)" [sources]="people">
          <textarea slTextarea aria-label="Comment"></textarea>
        </sl-mentions>
      </form>
    `);
    const textarea = await ready(fixture);
    const root = fixture.nativeElement as HTMLElement;

    expect(textarea.value).toBe('Hi @Ana Lima');
    expect(root.querySelector('[data-part="mark"]')?.textContent).toBe('@Ana Lima');
    expect(root.querySelector('[data-part="highlight"]')?.getAttribute('aria-hidden')).toBe('true');
    expect(new FormData(root.querySelector('form')!).get('comment')).toBe('Hi @[Ana Lima](user:1)');
  });

  it('follows a value the consumer owns', async () => {
    const fixture = renderTemplate(`
      <sl-mentions [sources]="people" [value]="value()" (valueChangeRequest)="record($event)">
        <textarea slTextarea aria-label="Comment"></textarea>
      </sl-mentions>
    `);
    const textarea = await ready(fixture);

    fixture.componentInstance.value.set('Re: @[Bruno Costa](user:3)');
    await settle(fixture);

    expect(textarea.value).toBe('Re: @Bruno Costa');
  });

  it('says when nothing matches, and when a search failed, with a retry', async () => {
    const fixture = renderTemplate(`
      <sl-mentions [sources]="searched">
        <textarea slTextarea aria-label="Comment"></textarea>
      </sl-mentions>
    `);
    fixture.componentInstance.search
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue([]);
    const textarea = await ready(fixture);

    await type(fixture, textarea, '#zz');
    await wait(fixture);
    expect(document.body.textContent).toContain('Search failed');

    [...document.querySelectorAll('button')]
      .find((button) => button.textContent?.includes('Try again'))
      ?.click();
    await wait(fixture);

    expect(document.body.textContent).toContain('No matches for “zz”');
  });

  it('accepts a row with Enter in a prompt composer without submitting it', async () => {
    const fixture = renderTemplate(`
      <form slPromptComposer (valueSubmit)="submitted.push($event.value)">
        <sl-mentions [sources]="people">
          <textarea slPromptComposerInput aria-label="Message"></textarea>
        </sl-mentions>
      </form>
    `);
    const textarea = await ready(fixture);

    await type(fixture, textarea, '@bru');
    textarea.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
    );
    await settle(fixture);

    expect(textarea.value).toBe('@Bruno Costa ');
    expect(fixture.componentInstance.submitted).toEqual([]);
  });

  it('leaves no tint and no name behind once the composer sends and empties the field', async () => {
    const fixture = renderTemplate(`
      <form slPromptComposer>
        <sl-mentions name="message" [sources]="people">
          <textarea slPromptComposerInput aria-label="Message"></textarea>
        </sl-mentions>
      </form>
    `);
    const textarea = await ready(fixture);
    const tints = () => document.querySelectorAll('sl-mentions [data-part="mark"]').length;
    const press = () =>
      textarea.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
      );
    await type(fixture, textarea, '@bru');
    press();
    await settle(fixture);
    expect(tints()).toBe(1);

    press();
    await wait(fixture);

    expect(textarea.value).toBe('');
    expect(tints()).toBe(0);
    expect(document.querySelector<HTMLInputElement>('input[name="message"]')!.value).toBe('');
  });

  it('runs a command behind a slash, writes no name, and empties the field', async () => {
    const fixture = renderTemplate(`
      <form slPromptComposer>
        <sl-mentions [sources]="commands">
          <textarea slPromptComposerInput [(value)]="draft" aria-label="Message"></textarea>
        </sl-mentions>
      </form>
    `);
    const textarea = await ready(fixture);

    await type(fixture, textarea, '3 /as');
    expect(document.querySelector('[role="option"]')).toBeNull();

    await type(fixture, textarea, '/as');
    expect(document.querySelectorAll('[role="option"]')).toHaveLength(1);
    textarea.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }),
    );
    await wait(fixture);

    expect(fixture.componentInstance.ran).toEqual(['assign']);
    expect(textarea.value).toBe('');
    expect(document.querySelector('[role="option"]')).toBeNull();
  });
});

async function ready(fixture: {
  whenStable: () => Promise<unknown>;
  detectChanges: () => void;
  nativeElement: unknown;
}) {
  await settle(fixture);

  return (fixture.nativeElement as HTMLElement).querySelector('textarea')!;
}

async function settle(fixture: { whenStable: () => Promise<unknown>; detectChanges: () => void }) {
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
}

async function wait(fixture: { whenStable: () => Promise<unknown>; detectChanges: () => void }) {
  await new Promise((resolve) => setTimeout(resolve, 20));
  await settle(fixture);
}

async function type(
  fixture: { whenStable: () => Promise<unknown>; detectChanges: () => void },
  textarea: HTMLTextAreaElement,
  text: string,
) {
  textarea.focus();
  textarea.value = text;
  textarea.setSelectionRange(text.length, text.length);
  textarea.dispatchEvent(new Event('input', { bubbles: true }));
  await settle(fixture);
}
