import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { SlField, SlFieldLabel } from '@slotted/angular/field';

import { SlPhoneField } from './phone-field';

const FLAGS = { BR: '<svg viewBox="0 0 3 2"><rect width="3" height="2" fill="green"/></svg>' };

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, SlField, SlFieldLabel, SlPhoneField],
  template: '',
})
class Host {
  readonly flags = FLAGS;
  readonly control = new FormControl('+5511987654321');
  readonly values: string[] = [];
  readonly countries: string[] = [];
  country: string | undefined = undefined;
  value: string | undefined = undefined;

  recordValue(request: { value: string }) {
    this.values.push(request.value);
  }

  recordCountry(request: { value: string }) {
    this.countries.push(request.value);
  }
}

function renderTemplate(template: string) {
  TestBed.resetTestingModule();
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();

  return fixture;
}

type Fixture = ReturnType<typeof renderTemplate>;

const input = (fixture: Fixture) =>
  (fixture.nativeElement as HTMLElement).querySelector<HTMLInputElement>('input[type="tel"]')!;
const trigger = (fixture: Fixture) =>
  (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('[role="combobox"]')!;

describe('SlPhoneField', () => {
  it('starts in the country of its E.164 value and shows the national number formatted', () => {
    const fixture = renderTemplate(
      '<sl-phone-field aria-label="Phone" defaultValue="+5511987654321" locale="en-US" [flags]="flags" />',
    );
    const root = (fixture.nativeElement as HTMLElement).querySelector('[data-ui="phone-field"]');

    expect(input(fixture).value).toBe('(11) 98765-4321');
    expect(trigger(fixture).getAttribute('aria-label')).toBe('Country, Brazil +55');
    expect(root?.getAttribute('data-country')).toBe('BR');
    expect(root?.querySelector('[data-part="flag"] svg')).not.toBeNull();
    expect(root?.hasAttribute('aria-label')).toBe(false);
  });

  it('takes the country from the locale, and draws its ISO code without flags', () => {
    const fixture = renderTemplate('<sl-phone-field aria-label="Phone" locale="pt-BR" />');

    expect(trigger(fixture).getAttribute('aria-label')).toBe('Country, Brasil +55');
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('[data-part="flag"]')
        ?.textContent?.trim(),
    ).toBe('BR');
  });

  it('asks for the number in E.164 as the national digits are typed', () => {
    const fixture = renderTemplate(
      '<sl-phone-field aria-label="Phone" defaultCountry="US" locale="en-US" (valueChangeRequest)="recordValue($event)" />',
    );

    type(input(fixture), '2015550123');
    fixture.detectChanges();

    expect(fixture.componentInstance.values.at(-1)).toBe('+12015550123');
  });

  it('moves to the country of a pasted international number, and says so', async () => {
    const fixture = renderTemplate(
      '<sl-phone-field aria-label="Phone" defaultCountry="BR" locale="en-US" (countryChangeRequest)="recordCountry($event)" (valueChangeRequest)="recordValue($event)" />',
    );

    paste(input(fixture), '+44 20 7946 0958');
    fixture.detectChanges();

    expect(fixture.componentInstance.countries.at(-1)).toBe('GB');
    expect(fixture.componentInstance.values.at(-1)).toBe('+442079460958');
    expect(trigger(fixture).getAttribute('aria-label')).toMatch(/United Kingdom \+44/);
    await expect
      .poll(() => document.body.textContent)
      .toContain('Country set to United Kingdom +44');
  });

  it('keeps the digits under the new code when the country changes, in a form', () => {
    const fixture = renderTemplate(
      `<sl-phone-field aria-label="Phone" locale="en-US" [countries]="['BR', 'PT']" [formControl]="control" />`,
    );

    trigger(fixture).click();
    fixture.detectChanges();
    const portugal = [...document.querySelectorAll<HTMLElement>('[role="option"]')].find((option) =>
      option.textContent?.includes('Portugal'),
    );
    portugal?.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.control.value).toBe('+35111987654321');
  });

  it('is named by its field, and keeps the country out of the field', () => {
    const fixture = renderTemplate(
      '<div slField><label slFieldLabel>Driver phone</label><sl-phone-field locale="en-US" defaultValue="+5511987654321" /></div>',
    );
    const label = (fixture.nativeElement as HTMLElement).querySelector('label')!;

    expect(label.htmlFor).toBe(input(fixture).id);
    expect(trigger(fixture).getAttribute('aria-labelledby')).toBeNull();
  });
});

function paste(element: HTMLInputElement, text: string) {
  const event = new Event('paste', { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'clipboardData', { value: { getData: () => text } });
  element.dispatchEvent(event);
}

/**
 * Types as a browser does: a `beforeinput` the mask may refuse, then the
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
