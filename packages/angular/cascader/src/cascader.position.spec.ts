import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { CascaderLayoutAxis } from '@slotted/core/cascader';
import type { PositionerOptions } from '@slotted/core/positioner';
import { describe, expect, it, vi } from 'vitest';

import { SlCascader } from './cascader';

/* Every option the cascader hands its positioner, at creation and after. */
const given = vi.hoisted(() => [] as Partial<PositionerOptions>[]);

vi.mock('@slotted/core/positioner', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@slotted/core/positioner')>();

  /* No object spread: the build lowers it to a helper the hoisted factory cannot reach. */
  return Object.assign({}, actual, {
    createPositioner: (...args: Parameters<typeof actual.createPositioner>) => {
      given.push(args[2] ?? {});
      const handle = actual.createPositioner(...args);
      const setOptions = handle.setOptions;
      handle.setOptions = (options) => {
        given.push(options);
        setOptions(options);
      };

      return handle;
    },
  });
});

interface Place {
  id: string;
  name: string;
  children?: Place[];
}

@Component({
  standalone: true,
  imports: [SlCascader],
  template: `
    <sl-cascader
      aria-label="Location"
      [layout]="layout()"
      [portal]="false"
      [nodes]="places"
      [getKey]="getKey"
      [getLabel]="getLabel"
      [getChildren]="getChildren"
    />
  `,
})
class Host {
  readonly layout = signal<CascaderLayoutAxis>('tree');
  readonly places: Place[] = [
    { id: 'pt', name: 'Portugal', children: [{ id: 'lis', name: 'Lisboa' }] },
  ];
  readonly getKey = (place: Place) => place.id;
  readonly getLabel = (place: Place) => place.name;
  readonly getChildren = (place: Place) => place.children;
}

describe('the window of an open cascader', () => {
  /* The layout is read from the room the first placement measures, so it can
     change after the positioner exists. Kept matched to the trigger, a 506px
     window of columns was centered on a 336px trigger, 85px to its start. */
  it('follows a change of layout with the width it matches', async () => {
    TestBed.configureTestingModule({ imports: [Host] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();

    const trigger = document.querySelector<HTMLElement>("[data-part='trigger']")!;
    trigger.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowDown' }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(given.at(-1)?.matchWidth).toBe(true);
    /* Anchored at the control's start: a window slid along its side resized
       with its own position and looped the resize observer. */
    expect(given[0]?.shift).toBe(false);

    fixture.componentInstance.layout.set('columns');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(given.at(-1)?.matchWidth).toBe(false);
  });
});
