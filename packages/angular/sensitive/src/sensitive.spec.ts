import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { provideSlotted } from '@slotted/angular/i18n';
import type { ChangeRequest } from '@slotted/core/state';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

import { SlSensitive } from './sensitive';
import { provideSensitiveDefaults } from './sensitive-defaults';
import { provideSensitivePrivacy } from './sensitive-privacy';

/** The declared template names the component, so the compiler does not report it unused. */
@Component({
  standalone: true,
  imports: [SlSensitive],
  template: `<span slSensitive label="balance">$12,480.00</span>`,
})
class Host {
  readonly revealed = signal<boolean | undefined>(undefined);
  readonly changes: ChangeRequest<boolean>[] = [];
}

function renderTemplate(template: string, providers: unknown[] = []) {
  TestBed.overrideComponent(Host, { set: { template } });
  TestBed.configureTestingModule({ providers: providers as never[] });

  const fixture = TestBed.createComponent(Host);

  fixture.detectChanges();

  const root = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
    '[data-ui="sensitive"]',
  )!;
  const mask = () => root.querySelector<HTMLElement>('[data-part="mask"]')!;

  return { fixture, root, mask };
}

const BALANCE = `<span slSensitive label="balance">$12,480.00</span>`;

describe('SlSensitive', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('keeps the value laid out but hidden from assistive technology, under a mask named for it', () => {
    const { mask, root } = renderTemplate(BALANCE);
    const value = root.querySelector('[data-part="value"]')!;

    expect(value.textContent).toBe('$12,480.00');
    expect(value.getAttribute('aria-hidden')).toBe('true');
    expect(root.hasAttribute('data-revealed')).toBe(false);
    expect(mask().tagName).toBe('BUTTON');
    expect(mask().getAttribute('aria-label')).toBe('Show balance');
    expect(mask().getAttribute('aria-pressed')).toBe('false');
  });

  it('reveals on a press of the mask and hides on the next, reporting the reason', () => {
    const { fixture, mask, root } = renderTemplate(
      `<span slSensitive label="balance" (revealedChangeRequest)="changes.push($event)">$12,480.00</span>`,
    );

    mask().dispatchEvent(new MouseEvent('click', { detail: 1 }));
    fixture.detectChanges();

    expect(root.hasAttribute('data-revealed')).toBe(true);
    expect(mask().getAttribute('aria-pressed')).toBe('true');
    expect(fixture.componentInstance.changes[0]).toMatchObject({ value: true, reason: 'pointer' });

    mask().dispatchEvent(new MouseEvent('click', { detail: 0 }));
    fixture.detectChanges();

    expect(root.hasAttribute('data-revealed')).toBe(false);
    expect(fixture.componentInstance.changes[1]).toMatchObject({
      value: false,
      reason: 'keyboard',
    });
  });

  it('reveals while held by Space and hides on release', () => {
    const { fixture, mask, root } = renderTemplate(
      `<span slSensitive label="balance" reveal="hold">$12,480.00</span>`,
    );

    mask().dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    fixture.detectChanges();
    expect(root.hasAttribute('data-revealed')).toBe(true);

    mask().dispatchEvent(new KeyboardEvent('keyup', { key: ' ' }));
    fixture.detectChanges();
    expect(root.hasAttribute('data-revealed')).toBe(false);
  });

  it('draws only the mosaic under none, with no control of its own', () => {
    const { mask, root } = renderTemplate(
      `<span slSensitive label="balance" reveal="none">$12,480.00</span>`,
    );

    expect(root.querySelector('button')).toBeNull();
    expect(mask().getAttribute('aria-hidden')).toBe('true');
  });

  it('hides again after hideAfter, with the reason timeout', () => {
    vi.useFakeTimers();
    const { fixture, root } = renderTemplate(
      `<span slSensitive label="balance" [defaultRevealed]="true" [hideAfter]="10000" (revealedChangeRequest)="changes.push($event)">$12,480.00</span>`,
    );

    vi.advanceTimersByTime(10_000);
    fixture.detectChanges();

    expect(root.hasAttribute('data-revealed')).toBe(false);
    expect(fixture.componentInstance.changes[0]).toMatchObject({ value: false, reason: 'timeout' });
  });

  it('obeys a controlled value and only asks', () => {
    const { fixture, mask, root } = renderTemplate(
      `<span slSensitive label="balance" [revealed]="false" (revealedChangeRequest)="changes.push($event)">$12,480.00</span>`,
    );

    mask().dispatchEvent(new MouseEvent('click', { detail: 1 }));
    fixture.detectChanges();

    expect(fixture.componentInstance.changes).toHaveLength(1);
    expect(root.hasAttribute('data-revealed')).toBe(false);
  });

  it('starts the mosaic at a column taken from the label', () => {
    const { root } = renderTemplate(BALANCE);

    expect(root.style.getPropertyValue('--slotted-sensitive-offset')).toMatch(/^\d$/);
  });

  it('follows the privacy mode, and a change of mode resets the value', () => {
    const hidden = signal(false);
    const { fixture, root } = renderTemplate(BALANCE, [provideSensitivePrivacy({ hidden })]);

    expect(root.hasAttribute('data-revealed')).toBe(true);

    hidden.set(true);
    fixture.detectChanges();

    expect(root.hasAttribute('data-revealed')).toBe(false);
  });

  it('takes the application defaults, and names the mask in the locale in force', () => {
    const { mask, root } = renderTemplate(BALANCE, [
      provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } }),
      provideSensitiveDefaults({ reveal: 'hold' }),
    ]);

    expect(root.getAttribute('data-reveal')).toBe('hold');
    // language: pt-BR
    expect(mask().getAttribute('aria-label')).toBe('Mostrar balance');
    // language: en-US
  });
});
