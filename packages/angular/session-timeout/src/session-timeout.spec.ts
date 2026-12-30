import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import type { SessionEndReason } from '@slotted/core/session-timeout';

import { SlButton } from '@slotted/angular/button';
import {
  SlAlertDialog,
  SlAlertDialogCancel,
  SlDialogBody,
  SlDialogFooter,
} from '@slotted/angular/dialog';

import { SlSessionTimeout } from './session-timeout';
import {
  SlSessionTimeoutDescription,
  SlSessionTimeoutTimer,
  SlSessionTimeoutTitle,
} from './session-timeout-parts';
import { SlSessionWatch } from './session-watch';

const T0 = Date.UTC(2026, 11, 5, 9);

@Component({
  standalone: true,
  imports: [
    SlAlertDialog,
    SlAlertDialogCancel,
    SlButton,
    SlDialogBody,
    SlDialogFooter,
    SlSessionTimeout,
    SlSessionTimeoutDescription,
    SlSessionTimeoutTimer,
    SlSessionTimeoutTitle,
    SlSessionWatch,
  ],
  template: `<sl-session-timeout [idleTimeout]="10000" [channel]="null"></sl-session-timeout>`,
})
class Host {
  readonly ends: SessionEndReason[] = [];
  renew: () => Promise<void> = () => Promise.resolve();
}

function renderSession(template: string, renew?: () => Promise<void>) {
  TestBed.overrideComponent(Host, { set: { template } });

  const fixture = TestBed.createComponent(Host);

  if (renew !== undefined) fixture.componentInstance.renew = renew;
  fixture.detectChanges();
  TestBed.tick();

  return fixture;
}

/** Time passes in steps, so each timeout schedules the next before the clock moves on. */
async function pass(ms: number) {
  for (let step = 0; step < ms; step += 500) {
    vi.advanceTimersByTime(Math.min(500, ms - step));
    await Promise.resolve();
    TestBed.tick();
  }
}

/* The layer is `entering` for one real frame before it reads as open. */
const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
const dialog = () => document.querySelector<HTMLElement>('[role="alertdialog"]');
const isOpen = () =>
  document.querySelector('[data-ui="dialog"]')?.hasAttribute('data-open') ?? false;
const button = (name: string) =>
  [...document.querySelectorAll<HTMLButtonElement>('[role="alertdialog"] button')].find(
    (node) => node.textContent?.trim() === name,
  )!;

describe('SlSessionTimeout', () => {
  beforeEach(() => {
    TestBed.resetTestingModule();
    vi.useFakeTimers({ now: T0, toFake: ['setTimeout', 'clearTimeout', 'Date'] });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('warns after the idle time with a dial of the time left', async () => {
    renderSession(
      `<sl-session-timeout [idleTimeout]="10000" [warningDuration]="20000" [channel]="null"></sl-session-timeout>`,
    );

    expect(isOpen()).toBe(false);

    await pass(10_000);

    const timer = dialog()!.querySelector('[role="timer"]')!;

    expect(dialog()!.querySelector('h2')!.textContent).toBe('Your session is about to end');
    expect(timer.textContent).toContain('00:20');
    expect(timer.querySelectorAll('line[data-on]')).toHaveLength(60);

    await pass(5_000);

    expect(timer.querySelectorAll('line[data-on]')).toHaveLength(45);
    expect(timer.getAttribute('data-tone')).toBe('warning');
  });

  it('drives an alert dialog of the application, composed of the parts', async () => {
    const renew = vi.fn(() => Promise.resolve());

    renderSession(
      `<sl-alert-dialog slSessionWatch #session="slSessionWatch" [idleTimeout]="10000" [warningDuration]="30000" [channel]="null" [extendSession]="renew">
        <div slDialogBody>
          <h2 slSessionTimeoutTitle>Still there?</h2>
          <p slSessionTimeoutDescription></p>
          <sl-session-timeout-timer figure="ring"></sl-session-timeout-timer>
          <span class="phase">{{ session.phase() }}</span>
        </div>
        <footer slDialogFooter>
          <button slButton slAlertDialogCancel variant="ghost" [loading]="session.extending()">Keep working</button>
        </footer>
      </sl-alert-dialog>`,
      renew,
    );
    await pass(10_000);
    await frame();
    TestBed.tick();

    expect(isOpen()).toBe(true);
    expect(dialog()!.querySelector('h2')!.textContent?.trim()).toBe('Still there?');
    expect(dialog()!.querySelector('p')!.textContent?.trim()).toBe(
      'You have been inactive. For your security, you will be signed out.',
    );
    expect(dialog()!.querySelector('[role="timer"] [data-part="dial"]')).toBeNull();
    expect(dialog()!.querySelector('[role="timer"] [data-part="ring"]')).not.toBeNull();
    expect(dialog()!.querySelector('.phase')!.textContent).toBe('warning');

    button('Keep working').click();
    await pass(500);

    expect(renew).toHaveBeenCalledTimes(1);
    expect(dialog()?.closest('[data-ui="dialog"]')?.hasAttribute('data-open') ?? false).toBe(false);
  });

  it('renews with extendSession and closes the warning', async () => {
    const renew = vi.fn(() => Promise.resolve());

    renderSession(
      `<sl-session-timeout [idleTimeout]="10000" [warningDuration]="30000" [channel]="null" [extendSession]="renew"></sl-session-timeout>`,
      renew,
    );
    await pass(12_000);
    button('Stay signed in').click();
    await pass(500);

    expect(renew).toHaveBeenCalledTimes(1);
    expect(isOpen()).toBe(false);
  });

  it('keeps the warning and says so when the renewal fails', async () => {
    renderSession(
      `<sl-session-timeout [idleTimeout]="10000" [warningDuration]="30000" [channel]="null" [extendSession]="renew"></sl-session-timeout>`,
      () => Promise.reject(new Error('401')),
    );
    await pass(12_000);
    button('Stay signed in').click();
    await pass(500);
    await frame();
    TestBed.tick();

    expect(isOpen()).toBe(true);
    expect(dialog()!.querySelector('[role="alert"]')!.textContent?.trim()).toBe(
      'Your session could not be renewed. Try again.',
    );
  });

  it('ends on sign-out and on timeout, with the reason', async () => {
    const fixture = renderSession(
      `<sl-session-timeout [idleTimeout]="10000" [warningDuration]="20000" [channel]="null" (expire)="ends.push($event)"></sl-session-timeout>`,
    );

    await pass(10_000);
    button('Sign out').click();

    expect(fixture.componentInstance.ends).toEqual(['signOut']);

    fixture.destroy();
    TestBed.resetTestingModule();

    const second = renderSession(
      `<sl-session-timeout [idleTimeout]="10000" [warningDuration]="20000" [channel]="null" (expire)="ends.push($event)"></sl-session-timeout>`,
    );

    await pass(30_000);

    expect(second.componentInstance.ends).toEqual(['timeout']);
  });

  it('says the time left every 30 seconds of the warning', async () => {
    const announce = vi.spyOn(getLiveAnnouncer(), 'announce');

    renderSession(
      `<sl-session-timeout [idleTimeout]="10000" [warningDuration]="90000" [channel]="null"></sl-session-timeout>`,
    );
    await pass(10_000 + 61_000);

    expect(
      announce.mock.calls.map(([message]) => message).filter((m) => m.startsWith('Signing')),
    ).toEqual(['Signing out in 1 min', 'Signing out in 30 sec']);
  });
});
