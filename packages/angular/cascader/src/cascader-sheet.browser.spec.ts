import { Component, signal } from '@angular/core';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlCascader } from './cascader';
import type { CascaderValue } from './cascader-defaults';

interface Place {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Place[];
}

const REGIONS: readonly Place[] = Array.from({ length: 6 }, (_, region) => ({
  id: `r${String(region + 1)}`,
  name: `Region ${String(region + 1)}`,
  children: Array.from({ length: 5 }, (__, site) => ({
    id: `r${String(region + 1)}-s${String(site + 1)}`,
    name: `Region ${String(region + 1)} / Site ${String(site + 1)}`,
  })),
}));

const HIERARCHY = {
  getChildren: (place: Place) => place.children,
  getKey: (place: Place) => place.id,
  getLabel: (place: Place) => place.name,
};

@Component({
  imports: [SlField, SlFieldLabel, SlCascader],
  template: `
    <div slField>
      <label slFieldLabel>Region</label>
      <sl-cascader
        layout="columns"
        [nodes]="nodes"
        [getKey]="hierarchy.getKey"
        [getLabel]="hierarchy.getLabel"
        [getChildren]="hierarchy.getChildren"
        [(value)]="value"
      />
    </div>
  `,
})
class Regions {
  readonly hierarchy = HIERARCHY;
  readonly nodes = REGIONS;
  readonly value = signal<CascaderValue>(null);
}

@Component({
  imports: [SlField, SlFieldLabel, SlCascader],
  template: `
    <div slField>
      <label slFieldLabel>Region</label>
      <sl-cascader
        selectionMode="multiple"
        search
        [nodes]="nodes"
        [getKey]="hierarchy.getKey"
        [getLabel]="hierarchy.getLabel"
        [getChildren]="hierarchy.getChildren"
        [(value)]="value"
      />
    </div>
  `,
})
class ManyRegions {
  readonly hierarchy = HIERARCHY;
  readonly nodes = REGIONS;
  readonly value = signal<CascaderValue>([]);
}

@Component({
  imports: [SlField, SlFieldLabel, SlCascader],
  template: `
    <div slField>
      <label slFieldLabel>Region</label>
      <sl-cascader
        presentation="popover"
        [nodes]="nodes"
        [getKey]="hierarchy.getKey"
        [getLabel]="hierarchy.getLabel"
        [getChildren]="hierarchy.getChildren"
      />
    </div>
  `,
})
class AnchoredRegions {
  readonly hierarchy = HIERARCHY;
  readonly nodes = REGIONS;
}

beforeEach(async () => {
  await page.viewport(393, 852);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of `cascader-sheet.browser.test.tsx` in `@slotted/react`. */
describe('the tree of a cascader on a phone', () => {
  it('is a modal sheet named by the label, one level at a time, the tree holding focus', async () => {
    await open(Regions);
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const heading = document.getElementById(panel.getAttribute('aria-labelledby')!)!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(layer()!.dataset['layout']).toBe('drill');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent?.trim()).toBe('Region');
    expect(label(trigger())).toBe('Region');
    expect(label(panel.querySelector<HTMLElement>('[role="tree"]')!)).toBe('Region');
    expect(document.activeElement).toBe(panel.querySelector('[role="tree"]'));
    expect(panel.querySelector('[data-part="back"]')).toBeNull();
    expect(panel.querySelector('[data-part="footer"]')).toBeNull();
    expect(Math.round(panel.getBoundingClientRect().top)).toBe(64);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(393);
  });

  it('goes down a level and back up by the way back, then closes on a leaf', async () => {
    const fixture = await open(Regions);
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;

    await userEvent.click(node('Region 2'));
    await expect.poll(() => node('Region 2 / Site 1')).toBeDefined();
    const back = panel.querySelector<HTMLElement>('[data-part="back"]')!;

    expect(back.getAttribute('aria-label')).toBe('Back to All');
    expect(back.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);

    await tap(back);
    await expect.poll(() => node('Region 1')).toBeDefined();

    await userEvent.click(node('Region 4'));
    await expect.poll(() => node('Region 4 / Site 2')).toBeDefined();
    await userEvent.click(node('Region 4 / Site 2'));
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);

    expect(fixture.componentInstance.value()).toBe('r4-s2');
    await expect.poll(() => document.activeElement).toBe(trigger());
  });

  it('keeps the sheet of a multiple cascader open, with its search field and Done', async () => {
    await open(ManyRegions);
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(field.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).not.toBe(field);

    await userEvent.click(node('Region 1'));
    await expect.poll(() => node('Region 1 / Site 1')).toBeDefined();
    await userEvent.click(node('Region 1 / Site 1'));

    expect(layer()!.hasAttribute('data-open')).toBe(true);

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;

    expect(done.textContent?.trim()).toBe('Done');
    expect(Math.round(done.closest('[data-part="footer"]')!.getBoundingClientRect().bottom)).toBe(
      852,
    );

    await tap(done);
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(false);
  });

  it('is the anchored layer with presentation="popover"', async () => {
    const fixture = TestBed.createComponent(AnchoredRegions);
    fixture.detectChanges();
    await fixture.whenStable();

    await userEvent.click(trigger());
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);

    expect(layer()!.dataset['presentation']).toBe('popover');
    expect(layer()!.querySelector('[data-part="backdrop"], [data-sheet-panel]')).toBeNull();
  });
});

const trigger = () => document.querySelector<HTMLElement>('[data-part="trigger"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="cascader"][data-part="positioner"]');
/** The words an element is named by through `aria-labelledby`. */
const label = (element: HTMLElement) =>
  document.getElementById(element.getAttribute('aria-labelledby') ?? '')?.textContent?.trim();
const node = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="treeitem"]')].find(
    (candidate) => candidate.querySelector('[data-part="label"]')?.textContent?.trim() === name,
  )!;

/** A finger on the trigger, as a phone opens it. */
async function open<T>(type: Type<T>): Promise<ComponentFixture<T>> {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();

  await tap(trigger());
  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));

  return fixture;
}

/** A touch through the browser's input pipeline, carried through the frame's scale. */
async function tap(element: Element) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + Math.min(20, rect.width / 2)) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
