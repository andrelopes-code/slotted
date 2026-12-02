import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SlPopover } from './popover';
import {
  SlPopoverActions,
  SlPopoverBody,
  SlPopoverClose,
  SlPopoverContent,
  SlPopoverFooter,
  SlPopoverHeader,
  SlPopoverLayer,
  SlPopoverTitle,
  SlPopoverTrigger,
} from './popover-parts';

const PARTS = [
  SlPopover,
  SlPopoverActions,
  SlPopoverBody,
  SlPopoverClose,
  SlPopoverContent,
  SlPopoverFooter,
  SlPopoverHeader,
  SlPopoverLayer,
  SlPopoverTitle,
  SlPopoverTrigger,
];

@Component({
  standalone: true,
  imports: PARTS,
  template: `<div slPopover presentation="auto" [open]="true">
    <button slPopoverTrigger>Help</button>
    <ng-template slPopoverLayer>
      <div slPopoverContent aria-label="Committed income">
        <div slPopoverBody>Text</div>
      </div>
    </ng-template>
  </div>`,
})
class LabelledHost {}

@Component({
  standalone: true,
  imports: PARTS,
  template: `<div slPopover presentation="auto" [open]="true">
    <button slPopoverTrigger>Help</button>
    <ng-template slPopoverLayer>
      <div slPopoverContent>
        <div slPopoverHeader>
          <div slPopoverTitle>Committed income</div>
          <button slPopoverClose></button>
        </div>
        <div slPopoverBody>Text</div>
      </div>
    </ng-template>
  </div>`,
})
class HeadedHost {}

/* The bar a phone app draws over its content: close, a centred title, a reload. */
@Component({
  standalone: true,
  imports: PARTS,
  template: `<div slPopover presentation="auto" [open]="true">
    <button slPopoverTrigger>Help</button>
    <ng-template slPopoverLayer>
      <div slPopoverContent>
        <div slPopoverHeader align="center">
          <button slPopoverClose></button>
          <div slPopoverTitle>Committed income</div>
          <div slPopoverActions><button type="button">Reload</button></div>
        </div>
        <div slPopoverBody>Text</div>
      </div>
    </ng-template>
  </div>`,
})
class CentredHost {}

@Component({
  standalone: true,
  imports: PARTS,
  template: `<div slPopover presentation="auto" [open]="true">
    <button slPopoverTrigger>Help</button>
    <ng-template slPopoverLayer>
      <div slPopoverContent aria-label="Committed income">
        <div slPopoverBody>Text</div>
        <div slPopoverFooter>
          <button type="button">Cancel</button><button type="button">Apply</button>
        </div>
      </div>
    </ng-template>
  </div>`,
})
class FootedHost {}

describe('the close control of a popover sheet', () => {
  let phone = true;

  beforeEach(() => {
    vi.stubGlobal(
      'matchMedia',
      vi.fn((query: string) => ({
        addEventListener: () => {},
        addListener: () => {},
        matches: phone,
        media: query,
        removeEventListener: () => {},
        removeListener: () => {},
      })),
    );
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    vi.unstubAllGlobals();
  });

  function mount(host: typeof LabelledHost) {
    const fixture = TestBed.createComponent(host);
    fixture.detectChanges();
    TestBed.tick();
    fixture.detectChanges();
    return fixture;
  }

  it.each([
    ['labelled', LabelledHost],
    ['headed', HeadedHost],
  ] as const)('stands in a footer of its own (%s)', (_, host) => {
    phone = true;
    mount(host);

    expect(document.querySelector('[data-part="header"] [data-part="close"]')).toBeNull();
    const closes = document.querySelectorAll<HTMLElement>(
      '[data-part="footer"] [data-part="close"]',
    );
    expect(closes).toHaveLength(1);
    expect(closes[0]!.textContent?.trim()).toBe('Close');
    expect(closes[0]!.hasAttribute('data-full-width')).toBe(true);
  });

  it('draws the close button of a centred header in the sheet, before the title', () => {
    phone = true;
    mount(CentredHost);
    const header = document.querySelector<HTMLElement>('[data-part="header"]')!;
    const parts = [...header.children].map((child) => child.getAttribute('data-part'));

    expect(header.getAttribute('data-align')).toBe('center');
    expect(parts).toEqual(['close', 'title', 'actions']);
    expect(getComputedStyle(header.querySelector('[data-part="close"]')!).display).not.toBe('none');
  });

  it('adds none to a footer of the consumer', () => {
    phone = true;
    mount(FootedHost);

    expect(document.querySelectorAll('[data-part="close"]')).toHaveLength(0);
  });

  it('stays in the header of an anchored popover', () => {
    phone = false;
    mount(HeadedHost);

    expect(document.querySelector('[data-part="header"] [data-part="close"]')).not.toBeNull();
    expect(document.querySelector('[data-part="footer"]')).toBeNull();
  });
});
