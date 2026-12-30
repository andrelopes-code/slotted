import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';

import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

import { SlInlineEdit } from './inline-edit';
import { SlInlineEditEditor } from './inline-edit-parts';

const EDITOR = `
  <ng-template slInlineEditEditor let-field>
    <div slTextField [size]="field.size">
      <input
        slTextFieldInput
        [attr.aria-label]="field.label"
        [attr.aria-describedby]="field.describedBy"
        [invalid]="field.invalid"
        [readonly]="field.readOnly"
        [value]="field.value"
        (valueChange)="field.setValue($event)"
      />
    </div>
  </ng-template>
`;

@Component({
  standalone: true,
  imports: [SlInlineEdit, SlInlineEditEditor, SlTextField, SlTextFieldInput],
  template: '',
})
class Host {
  readonly requests: { value: unknown; reason: string }[] = [];
  readonly errors: unknown[] = [];
  commit = vi.fn();
}

describe('SlInlineEdit', () => {
  it('opens on the preview, focuses the field with its text selected, and saves on Enter', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit label="Company" value="Northwind" (valueChangeRequest)="requests.push($event)">
        ${EDITOR}
      </sl-inline-edit>
    `);
    const preview = previewOf(fixture);
    expect(preview.getAttribute('aria-label')).toBe('Edit Company');
    expect(describedText(preview)).toBe('Northwind');

    preview.click();
    await settle(fixture);
    const input = inputOf(fixture);
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute('aria-label')).toBe('Company');
    expect([input.selectionStart, input.selectionEnd]).toEqual([0, 9]);

    await type(fixture, input, 'Northwind Traders');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await wait(fixture);

    expect(fixture.componentInstance.requests.at(-1)).toMatchObject({
      value: 'Northwind Traders',
      reason: 'keyboard',
    });
    const back = previewOf(fixture);
    expect(describedText(back)).toBe('Northwind Traders');
    expect(document.activeElement).toBe(back);
  });

  it('drops the draft on Escape and keeps the saved value', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit label="Company" value="Northwind" (valueChangeRequest)="requests.push($event)">
        ${EDITOR}
      </sl-inline-edit>
    `);

    previewOf(fixture).click();
    await settle(fixture);
    const input = inputOf(fixture);
    await type(fixture, input, 'Typo');
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await settle(fixture);

    expect(fixture.componentInstance.requests).toEqual([]);
    expect(describedText(previewOf(fixture))).toBe('Northwind');
    expect(document.activeElement).toBe(previewOf(fixture));
  });

  it('keeps the draft and says why when the save is refused, then saves once it is accepted', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit label="Company" value="Northwind" [commit]="commit">
        ${EDITOR}
      </sl-inline-edit>
    `);
    fixture.componentInstance.commit
      .mockResolvedValueOnce('That name is taken.')
      .mockResolvedValueOnce(undefined);

    previewOf(fixture).click();
    await settle(fixture);
    const input = inputOf(fixture);
    await type(fixture, input, 'Contoso');
    expect(
      query(fixture, '[data-part="confirm"][data-part-confirm]')?.getAttribute('aria-label'),
    ).toBe('Save');
    expect(
      query(fixture, '[data-part="cancel"][data-part-cancel]')?.getAttribute('aria-label'),
    ).toBe('Cancel');
    buttonNamed(fixture, 'Save').click();
    fixture.detectChanges();
    expect(buttonNamed(fixture, 'Save').hasAttribute('data-loading')).toBe(true);
    expect(buttonNamed(fixture, 'Cancel').disabled).toBe(true);
    await wait(fixture);

    const alert = query(fixture, '[role="alert"]');
    expect(alert?.textContent?.trim()).toBe('That name is taken.');
    expect(inputOf(fixture).value).toBe('Contoso');
    expect(inputOf(fixture).getAttribute('aria-describedby')).toBe(alert?.id);
    expect(inputOf(fixture).getAttribute('aria-invalid')).toBe('true');

    buttonNamed(fixture, 'Save').click();
    await wait(fixture);

    expect(describedText(previewOf(fixture))).toBe('Contoso');
    expect(fixture.componentInstance.commit).toHaveBeenLastCalledWith(
      'Contoso',
      expect.objectContaining({}),
    );
  });

  it('makes the field read-only while it saves, and takes no value meanwhile', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit
        label="Company"
        value="Northwind"
        [commit]="commit"
        (valueChangeRequest)="requests.push($event)"
      >
        ${EDITOR}
      </sl-inline-edit>
    `);
    let accept: () => void = () => undefined;
    fixture.componentInstance.commit.mockReturnValue(
      new Promise<void>((resolve) => (accept = resolve)),
    );
    previewOf(fixture).click();
    await settle(fixture);
    const input = inputOf(fixture);
    await type(fixture, input, 'Contoso');
    buttonNamed(fixture, 'Save').click();
    fixture.detectChanges();

    expect(input.readOnly).toBe(true);
    await type(fixture, input, 'Contoso and more');
    accept();
    await wait(fixture);
    expect(fixture.componentInstance.requests.at(-1)?.value).toBe('Contoso');
    expect(describedText(previewOf(fixture))).toBe('Contoso');
  });

  it('hands the error of a save that threw to the application', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit
        label="Company"
        value="Northwind"
        [commit]="commit"
        (commitError)="errors.push($event)"
      >
        ${EDITOR}
      </sl-inline-edit>
    `);
    const error = new Error('offline');
    fixture.componentInstance.commit.mockRejectedValue(error);
    previewOf(fixture).click();
    await settle(fixture);
    buttonNamed(fixture, 'Save').click();
    await wait(fixture);

    expect(fixture.componentInstance.errors).toEqual([error]);
  });

  it('shows the catalog failure when the save rejects', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit label="Company" value="Northwind" [commit]="commit">
        ${EDITOR}
      </sl-inline-edit>
    `);
    fixture.componentInstance.commit.mockRejectedValue(new Error('503'));

    previewOf(fixture).click();
    await settle(fixture);
    inputOf(fixture).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await wait(fixture);

    expect(query(fixture, '[role="alert"]')?.textContent?.trim()).toBe(
      'Could not save. Try again.',
    );
  });

  it('saves when focus leaves for the page, and shows the placeholder for an empty value', async () => {
    const fixture = await renderTemplate(`
      <sl-inline-edit label="Notes" placeholder="Add a note" (valueChangeRequest)="requests.push($event)">
        ${EDITOR}
      </sl-inline-edit>
      <button type="button" id="elsewhere">Elsewhere</button>
    `);
    const preview = previewOf(fixture);
    expect(preview.hasAttribute('data-empty')).toBe(true);
    expect(describedText(preview)).toBe('Add a note');

    preview.click();
    await settle(fixture);
    await type(fixture, inputOf(fixture), 'Ships Friday');
    const elsewhere = query<HTMLButtonElement>(fixture, '#elsewhere')!;
    elsewhere.focus();
    await wait(fixture);

    expect(fixture.componentInstance.requests.at(-1)).toMatchObject({
      value: 'Ships Friday',
      reason: 'blur',
    });
    expect(document.activeElement).toBe(elsewhere);
  });

  it('does not open while disabled, and draws no button while read-only', async () => {
    const disabled = await renderTemplate(`
      <sl-inline-edit label="Company" value="Northwind" disabled>${EDITOR}</sl-inline-edit>
    `);
    expect(previewOf(disabled).disabled).toBe(true);

    const readOnly = await renderTemplate(`
      <sl-inline-edit label="Company" value="Northwind" readOnly>${EDITOR}</sl-inline-edit>
    `);

    expect(query(readOnly, 'button')).toBeNull();
    expect(query(readOnly, '[data-part="value"]')?.textContent).toBe('Northwind');
  });
});

async function renderTemplate(template: string) {
  TestBed.resetTestingModule();
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  document.body.append(fixture.nativeElement as HTMLElement);
  await settle(fixture);

  return fixture;
}

function query<E extends HTMLElement = HTMLElement>(
  fixture: ComponentFixture<Host>,
  selector: string,
) {
  return (fixture.nativeElement as HTMLElement).querySelector<E>(selector);
}

function previewOf(fixture: ComponentFixture<Host>) {
  return query<HTMLButtonElement>(fixture, 'button[data-part="preview"]')!;
}

function inputOf(fixture: ComponentFixture<Host>) {
  return query<HTMLInputElement>(fixture, 'input')!;
}

function buttonNamed(fixture: ComponentFixture<Host>, name: string) {
  return query<HTMLButtonElement>(fixture, `button[aria-label="${name}"]`)!;
}

function describedText(element: HTMLElement) {
  return document.getElementById(element.getAttribute('aria-describedby') ?? '')?.textContent;
}

async function settle(fixture: ComponentFixture<Host>) {
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
}

async function wait(fixture: ComponentFixture<Host>) {
  await new Promise((resolve) => setTimeout(resolve, 20));
  await settle(fixture);
}

async function type(fixture: ComponentFixture<Host>, input: HTMLInputElement, text: string) {
  input.value = text;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  await settle(fixture);
}
