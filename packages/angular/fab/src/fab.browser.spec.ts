import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { cdp, page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import {
  injectFabClearance,
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabBackToTop,
  SlFabBadge,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from './public-api';
import type { FabExtended, FabPlacement } from './public-api';

@Component({
  imports: [
    SlFab,
    SlFabAction,
    SlFabActions,
    SlFabBackToTop,
    SlFabBadge,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
  ],
  template: `
    <div style="block-size: 3000px"></div>
    @if (present()) {
      <div slFab [extended]="extended()" [movable]="movable()" [(placement)]="placement">
        @if (movable()) {
          <button slFabButton (click)="press()"><span slFabLabel>New order</span></button>
        } @else {
          <button slFabBackToTop></button>
          <button slFabButton (click)="press()">
            <span slFabIcon>
              <span slIcon><svg slGlyph [name]="glyph()"></svg></span>
            </span>
            <span slFabLabel>{{ label() }}</span>
            <span slFabBadge [count]="count()"></span>
          </button>
          @if (kinds()) {
            <div slFabActions>
              <button slFabAction><span slFabLabel>Order</span></button>
              <button slFabAction><span slFabLabel>Invoice</span></button>
            </div>
          }
        }
      </div>
    }
  `,
})
class Host {
  readonly clearance = injectFabClearance();
  readonly count = signal(0);
  readonly extended = signal<FabExtended>('auto');
  readonly glyph = signal<GlyphName>('plus');
  readonly kinds = signal(false);
  readonly label = signal('New order');
  readonly movable = signal(false);
  readonly placement = signal<FabPlacement | undefined>('bottom-end');
  readonly present = signal(true);
  presses = 0;

  press() {
    this.presses += 1;
  }
}

/** The twin of `fab.browser.test.tsx` of `@slotted/react`: what the binding itself wires. */
describe('a floating button', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.documentElement.removeAttribute('style');
    scrollTo(0, 0);
  });

  it('folds its label on the way down, and brings the way back to the top', async () => {
    await mount();
    const whole = button().getBoundingClientRect().width;

    await scrollIn(800);
    expect(button().getBoundingClientRect().width).toBeLessThan(whole / 2);
    const top = document.querySelector<HTMLElement>('[data-part="back-to-top"]')!;
    expect(getComputedStyle(top).opacity).toBe('1');

    top.click();
    await expect.poll(() => scrollY, { timeout: 3000 }).toBe(0);
    await settled();
    expect(button().getBoundingClientRect().width).toBeCloseTo(whole, 0);
  });

  it('says the room it takes, and takes it back as it leaves', async () => {
    const fixture = await mount();
    const { bottom, height } = button().getBoundingClientRect();
    expect(fixture.componentInstance.clearance()).toBeGreaterThan(innerHeight - bottom + height);
    expect(document.documentElement.style.getPropertyValue('--slotted-fab-clearance')).toBe(
      `${fixture.componentInstance.clearance()}px`,
    );

    fixture.componentInstance.present.set(false);
    await settled();
    expect(fixture.componentInstance.clearance()).toBe(0);
    expect(document.documentElement.style.getPropertyValue('--slotted-fab-clearance')).toBe('');
  });

  it('opens its actions within the screen, and takes what is written in it for new', async () => {
    const fixture = await mount();
    fixture.componentInstance.kinds.set(true);
    await settled();
    button().click();
    await settled();
    const [first] = document.querySelectorAll<HTMLElement>('[role="menuitem"]');
    expect(document.activeElement).toBe(first);
    expect(first!.getBoundingClientRect().top).toBeGreaterThan(0);
    expect(first!.getBoundingClientRect().bottom).toBeLessThan(
      button().getBoundingClientRect().top,
    );
  });

  it('lets the old word and the old mark go as copies, and leaves one of each', async () => {
    /* The time the default theme gives the words, which a page without a theme does not have. */
    document.documentElement.style.setProperty('--slotted-duration-short', '300ms');
    const fixture = await mount();
    fixture.componentInstance.label.set('Write a note');
    fixture.componentInstance.glyph.set('pencil');
    await expect.poll(() => document.querySelectorAll('[data-ghost]').length).toBe(2);

    await settled();
    expect(document.querySelector('[data-ghost]')).toBeNull();
    expect(button().querySelector('[data-part="label"]')?.textContent).toBe('Write a note');
  });

  it('tells the first of a count', async () => {
    const fixture = await mount();
    const badge = button().querySelector('[data-part="badge"]')!;
    expect(badge.hasAttribute('data-pulse')).toBe(false);

    fixture.componentInstance.count.set(1);
    await expect.poll(() => badge.getAttribute('data-pulse')).toBe('odd');
  });

  it('shows its name in a hint while the label is away, and not while it is seen', async () => {
    const fixture = await mount();
    button().dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await wait(900);
    expect(document.querySelector('[data-ui="tooltip"][data-open]')).toBeNull();

    button().dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
    fixture.componentInstance.extended.set(false);
    await settled();
    button().dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await expect
      .poll(() => document.querySelector('[data-ui="tooltip"][data-open]')?.textContent?.trim())
      .toBe('New order');
  });

  it('follows the finger to another place, and is pressed again after it', async () => {
    const fixture = await mount();
    fixture.componentInstance.movable.set(true);
    fixture.componentInstance.extended.set(false);
    await settled();
    const from = middle(button());

    await touch('touchStart', from);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', { x: from.x - step * 28, y: from.y - step * 30 });
      await frame();
    }
    expect(middle(button()).x).toBeCloseTo(from.x - 280, 0);
    await wait(200);
    await touch('touchEnd');
    expect(fixture.componentInstance.placement()).toBe('center-start');
    await expect
      .poll(() => button().getBoundingClientRect().left, { timeout: 3000 })
      .toBeLessThan(20);
    expect(fixture.componentInstance.presses).toBe(0);

    await touch('touchStart', middle(button()));
    await touch('touchEnd');
    await expect.poll(() => fixture.componentInstance.presses).toBe(1);
  });
});

async function mount() {
  await page.viewport(390, 700);
  const fixture = TestBed.createComponent(Host);
  fixture.autoDetectChanges();
  await settled();

  return fixture;
}

function button() {
  return document.querySelector<HTMLElement>('[data-ui="fab"] [data-part="button"]')!;
}

function middle(element: Element) {
  const box = element.getBoundingClientRect();

  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/** A finger's scroll: one step a frame, then the time the motion takes to finish. */
async function scrollIn(distance: number, steps = 10) {
  for (let step = 0; step < steps; step += 1) {
    scrollBy(0, distance / steps);
    await frame();
  }

  await settled();
}

async function touch(
  type: 'touchStart' | 'touchMove' | 'touchEnd',
  point?: { readonly x: number; readonly y: number },
) {
  const box = window.frameElement?.getBoundingClientRect();
  const x = (box?.left ?? 0) + (point?.x ?? 0);
  const y = (box?.top ?? 0) + (point?.y ?? 0);

  await cdp().send('Input.dispatchTouchEvent', {
    touchPoints: point === undefined ? [] : [{ id: 0, x, y }],
    type,
  });
}

function frame() {
  return new Promise(requestAnimationFrame);
}

/** The spring is the longest of the button's motions. */
function settled() {
  return wait(800);
}

function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
