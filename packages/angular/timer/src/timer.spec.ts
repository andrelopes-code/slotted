import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { provideSlotted } from '@slotted/angular/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import type { ChangeRequest } from '@slotted/core/state';

import { SlTimer } from './timer';
import { provideTimerDefaults } from './timer-defaults';
import { SlTimerRing } from './timer-ring';

const T0 = Date.UTC(2026, 11, 5, 9);

@Component({
  standalone: true,
  imports: [SlTimer, SlTimerRing],
  template: `<span slTimer></span>`,
})
class Host {
  readonly t0 = T0;
  readonly running = signal(true);
  readonly changes: ChangeRequest<boolean>[] = [];
  completed = 0;
}

function renderTimer(template: string, providers: unknown[] = []) {
  TestBed.overrideComponent(Host, { set: { template } });
  TestBed.configureTestingModule({ providers: providers as never[] });

  const fixture = TestBed.createComponent(Host);

  fixture.detectChanges();
  TestBed.tick();

  const element = fixture.nativeElement as HTMLElement;
  const timer = (index = 0) => element.querySelectorAll<HTMLElement>('[role="timer"]')[index]!;
  const value = (index = 0) => timer(index).querySelector('[data-part="value"]')!.textContent;

  return { fixture, timer, value };
}

/** Time passes in steps, so each wake schedules the next one before the clock moves on. */
function pass(ms: number) {
  for (let step = 0; step < ms; step += 100) {
    vi.advanceTimersByTime(Math.min(100, ms - step));
    TestBed.tick();
  }
}

describe('SlTimer', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
    vi.useFakeTimers({ now: T0 });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('counts down to a deadline, second by second, under its name', () => {
    const { timer, value } = renderTimer(
      `<span slTimer [deadline]="t0 + 90000" label="Reply due"></span>`,
    );

    expect(timer().getAttribute('aria-label')).toBe('Reply due');
    expect(value()).toBe('01:30');

    pass(1_000);

    expect(value()).toBe('01:29');
  });

  it('counts how late a deadline is once it passes, in danger', () => {
    const { timer, value } = renderTimer(`<span slTimer [deadline]="t0 - 725000"></span>`);

    expect(value()).toBe('−12:05');
    expect(timer().hasAttribute('data-overdue')).toBe(true);
    expect(timer().getAttribute('data-tone')).toBe('danger');
  });

  it('ends a countdown once, stopping it with the reason timeout', () => {
    const { fixture, timer, value } = renderTimer(
      `<span slTimer [duration]="3000" (complete)="completed = completed + 1" (runningChangeRequest)="changes.push($event)"></span>`,
    );

    pass(3_000);

    expect(value()).toBe('00:00');
    expect(timer().hasAttribute('data-complete')).toBe(true);
    expect(timer().hasAttribute('data-paused')).toBe(false);
    expect(fixture.componentInstance.completed).toBe(1);
    expect(fixture.componentInstance.changes.map((change) => change.reason)).toEqual(['timeout']);

    pass(5_000);

    expect(fixture.componentInstance.completed).toBe(1);
  });

  it('holds still while the application stops it, and resumes where it was', () => {
    const { fixture, timer, value } = renderTimer(
      `<span slTimer [duration]="60000" [running]="running()"></span>`,
    );

    pass(10_000);
    fixture.componentInstance.running.set(false);
    TestBed.tick();
    pass(30_000);

    expect(value()).toBe('00:50');
    expect(timer().hasAttribute('data-paused')).toBe(true);

    fixture.componentInstance.running.set(true);
    TestBed.tick();
    pass(5_000);

    expect(value()).toBe('00:45');
  });

  it('counts up without a deadline or a duration, and resets to zero', () => {
    const { fixture, timer, value } = renderTimer(
      `<span slTimer #watch="slTimer" [warnAt]="2000"></span>`,
    );

    pass(2_500);

    expect(value()).toBe('00:02');
    expect(timer().getAttribute('data-tone')).toBe('warning');

    const watch = fixture.debugElement.children[0]!.injector.get(SlTimer);

    watch.reset();
    TestBed.tick();

    expect(value()).toBe('00:00');
  });

  it('announces a threshold and the end, and nothing between them', () => {
    const announce = vi.spyOn(getLiveAnnouncer(), 'announce');

    renderTimer(`<span slTimer [deadline]="t0 + 6000" label="Code" [warnAt]="5000"></span>`);
    pass(500);

    expect(announce).not.toHaveBeenCalled();

    pass(4_000);

    expect(announce.mock.calls.map(([message]) => message)).toEqual(['Code: 5 sec left']);

    pass(2_000);

    expect(announce.mock.calls.map(([message]) => message)).toEqual([
      'Code: 5 sec left',
      'Code: Time is up',
    ]);
  });

  it('writes words, and the words of the locale in force', () => {
    const { value } = renderTimer(`<span slTimer [deadline]="t0 - 720000"></span>`, [
      provideTimerDefaults({ format: 'words' }),
      provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } }),
    ]);

    // language: pt-BR
    expect(value()).toBe('12 min de atraso');
    // language: en-US
  });

  it('draws a ring when the length is known, and none for a stopwatch', () => {
    const { timer } = renderTimer(
      `<span slTimer [duration]="60000"><span slTimerRing></span></span><span slTimer><span slTimerRing></span></span>`,
    );

    expect(timer(0).querySelector('[data-ui="progress-indicator"]')).not.toBeNull();
    expect(timer(1).querySelector('[data-ui="progress-indicator"]')).toBeNull();
  });
});
