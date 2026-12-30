import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { SlScrollWheel } from './scroll-wheel';
import { SlScrollWheelColumn } from './scroll-wheel-column';
import { SlScrollWheelSeparator } from './scroll-wheel-separator';

const pad = (value: number) => String(value).padStart(2, '0');
const HOURS = Array.from({ length: 24 }, (_, hour) => ({ label: pad(hour), value: pad(hour) }));
const MINUTES = Array.from({ length: 60 }, (_, minute) => ({
  label: pad(minute),
  value: pad(minute),
}));
const SLOTS = ['09:00', '09:30', '10:00', '10:30'].map((label, at) => ({
  disabled: at % 2 === 0,
  label,
  value: label,
}));

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, SlScrollWheel, SlScrollWheelColumn, SlScrollWheelSeparator],
  template: '',
})
class Host {
  readonly hours = HOURS;
  readonly minutes = MINUTES;
  readonly slots = SLOTS;
  readonly control = new FormControl('07');
  readonly requests: { value: string; reason: string }[] = [];

  record(request: { value: string; reason: string }) {
    this.requests.push({ value: request.value, reason: request.reason });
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

const column = (fixture: Fixture, label: string) =>
  fixture.nativeElement.querySelector(`[aria-label="${label}"]`) as HTMLElement;

function press(fixture: Fixture, element: HTMLElement, key: string, timeStamp?: number) {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key });
  if (timeStamp !== undefined) Object.defineProperty(event, 'timeStamp', { value: timeStamp });
  element.dispatchEvent(event);
  fixture.detectChanges();
}

describe('SlScrollWheel', () => {
  it('draws a group of spinbuttons, each naming its option in words', () => {
    const fixture = renderTemplate(`
      <div slScrollWheel aria-label="Departure">
        <div slScrollWheelColumn aria-label="Hour" defaultValue="09" [options]="hours"></div>
        <span slScrollWheelSeparator>:</span>
        <div slScrollWheelColumn aria-label="Minute" defaultValue="41" loop [options]="minutes"></div>
      </div>
    `);
    const hour = column(fixture, 'Hour');
    const minute = column(fixture, 'Minute');

    expect(fixture.nativeElement.querySelector('[role="group"]').getAttribute('aria-label')).toBe(
      'Departure',
    );
    expect(hour.getAttribute('role')).toBe('spinbutton');
    expect(hour.getAttribute('aria-valuetext')).toBe('09');
    expect(hour.getAttribute('aria-valuenow')).toBe('10');
    expect(minute.querySelectorAll('[data-part="option"]')).toHaveLength(300);
    expect(minute.querySelectorAll('[data-centered]')).toHaveLength(1);
  });

  it('steps with the arrows and the page keys, wraps a looping column, and emits the request', () => {
    const fixture = renderTemplate(`
      <div slScrollWheel>
        <div slScrollWheelColumn aria-label="Minute" defaultValue="59" loop [options]="minutes"
          (valueChangeRequest)="record($event)"></div>
      </div>
    `);
    const minute = column(fixture, 'Minute');

    press(fixture, minute, 'ArrowDown');
    expect(fixture.componentInstance.requests.at(-1)).toEqual({ value: '00', reason: 'keyboard' });

    press(fixture, minute, 'PageDown');
    expect(minute.getAttribute('aria-valuetext')).toBe('05');
  });

  it('skips disabled options with a key and with Home', () => {
    const fixture = renderTemplate(`
      <div slScrollWheel><div slScrollWheelColumn aria-label="Slot" [options]="slots"></div></div>
    `);
    const slot = column(fixture, 'Slot');

    expect(slot.getAttribute('aria-valuetext')).toBe('09:30');
    press(fixture, slot, 'ArrowDown');
    expect(slot.getAttribute('aria-valuetext')).toBe('10:30');
    press(fixture, slot, 'Home');
    expect(slot.getAttribute('aria-valuetext')).toBe('09:30');
  });

  it('reaches an option by typing its digits in one breath', () => {
    const fixture = renderTemplate(`
      <div slScrollWheel><div slScrollWheelColumn aria-label="Minute" [options]="minutes"></div></div>
    `);
    const minute = column(fixture, 'Minute');

    press(fixture, minute, '1', 1000);
    press(fixture, minute, '4', 1200);

    expect(minute.getAttribute('aria-valuetext')).toBe('14');
  });

  it('commits a pressed option, and posts its value with the form', () => {
    const fixture = renderTemplate(`
      <form><div slScrollWheel>
        <div slScrollWheelColumn aria-label="Hour" name="hour" [options]="hours"></div>
      </div></form>
    `);
    const hour = column(fixture, 'Hour');
    const three = [...hour.querySelectorAll<HTMLElement>('[data-part="option"]')].find(
      (option) => option.textContent?.trim() === '03',
    );

    three?.click();
    fixture.detectChanges();

    expect(hour.hasAttribute('name')).toBe(false);
    expect(fixture.nativeElement.querySelector('input[name="hour"]').value).toBe('03');
  });

  it('follows a form control both ways', () => {
    const fixture = renderTemplate(`
      <div slScrollWheel>
        <div slScrollWheelColumn aria-label="Hour" [options]="hours" [formControl]="control"></div>
      </div>
    `);
    const hour = column(fixture, 'Hour');

    expect(hour.getAttribute('aria-valuetext')).toBe('07');
    press(fixture, hour, 'ArrowUp');
    expect(fixture.componentInstance.control.value).toBe('06');
  });

  it('answers no key while disabled, and leaves the tab order', () => {
    const fixture = renderTemplate(`
      <div slScrollWheel disabled><div slScrollWheelColumn aria-label="Hour" [options]="hours"></div></div>
    `);
    const hour = column(fixture, 'Hour');

    press(fixture, hour, 'ArrowDown');

    expect(hour.getAttribute('aria-valuetext')).toBe('00');
    expect(hour.getAttribute('tabindex')).toBe('-1');
    expect(hour.getAttribute('aria-disabled')).toBe('true');
  });
});
