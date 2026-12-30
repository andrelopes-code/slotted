import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { cpfMask } from '@slotted/core/mask';
import type { ChangeRequest } from '@slotted/core/state';
import { describe, expect, it } from 'vitest';

import { SlTextField } from './text-field';
import { SlTextFieldInput } from './text-field-input';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, SlTextField, SlTextFieldInput],
  template: `<div slTextField></div>`,
})
class Host {
  readonly cpfMask = cpfMask;
  readonly control = new FormControl('52998224725');
  readonly requests: ChangeRequest<string>[] = [];
}

function renderTemplate(template: string) {
  TestBed.resetTestingModule();
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  return fixture;
}

const input = (fixture: ReturnType<typeof renderTemplate>) =>
  fixture.nativeElement.querySelector('[data-part="input"]') as HTMLInputElement;

describe('SlTextField mask', () => {
  it('shows a raw form value formatted, with the preset keyboard', () => {
    const fixture = renderTemplate(
      `<div slTextField><input slTextFieldInput aria-label="CPF" [mask]="cpfMask" [formControl]="control" /></div>`,
    );

    expect(input(fixture).value).toBe('529.982.247-25');
    expect(input(fixture).getAttribute('inputmode')).toBe('numeric');
  });

  it('gives the form the raw characters as they are typed, and keeps the separators on screen', async () => {
    const fixture = renderTemplate(
      `<div slTextField><input slTextFieldInput aria-label="CPF" [mask]="cpfMask" [formControl]="control" /></div>`,
    );
    fixture.componentInstance.control.setValue('');
    await fixture.whenStable();

    type(input(fixture), '5299');

    expect(fixture.componentInstance.control.value).toBe('5299');
    expect(input(fixture).value).toBe('529.9');
  });

  it('requests the value as it reads under maskValue formatted', async () => {
    const fixture = renderTemplate(
      `<div slTextField><input slTextFieldInput aria-label="CPF" [mask]="cpfMask" maskValue="formatted" (valueChangeRequest)="requests.push($event)" /></div>`,
    );
    await fixture.whenStable();

    type(input(fixture), '5299');

    expect(fixture.componentInstance.requests.at(-1)?.value).toBe('529.9');
  });

  it('draws the guide hidden from assistive technology', async () => {
    const fixture = renderTemplate(
      `<div slTextField><input slTextFieldInput aria-label="CPF" defaultValue="52998" [mask]="cpfMask" maskGuide /></div>`,
    );
    await fixture.whenStable();

    const guide = fixture.nativeElement.querySelector('[data-part="guide"]') as HTMLElement;

    expect(guide.getAttribute('aria-hidden')).toBe('true');
    expect(guide.textContent).toBe('529.98_.___-__');
  });
});

/**
 * Types as a browser does: a `beforeinput` the engine may refuse, then the
 * insertion and the `input` event it corrects to the pattern.
 */
function type(element: HTMLInputElement, text: string) {
  element.focus();
  for (const data of text) {
    const init = { bubbles: true, cancelable: true, data, inputType: 'insertText' };
    if (!element.dispatchEvent(new InputEvent('beforeinput', init))) continue;

    const at = element.selectionStart ?? element.value.length;
    element.value =
      element.value.slice(0, at) + data + element.value.slice(element.selectionEnd ?? at);
    element.setSelectionRange(at + 1, at + 1);
    element.dispatchEvent(new InputEvent('input', init));
  }
}
