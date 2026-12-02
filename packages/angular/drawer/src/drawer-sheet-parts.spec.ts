import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { SlDrawer } from './drawer';
import type { DrawerChangeRequest } from './drawer-defaults';
import {
  SlDrawerBody,
  SlDrawerClose,
  SlDrawerFooter,
  SlDrawerHeader,
  SlDrawerResizer,
  SlDrawerTitle,
} from './drawer-parts';

@Component({
  standalone: true,
  imports: [SlDrawer, SlDrawerBody, SlDrawerHeader, SlDrawerResizer, SlDrawerTitle],
  template: `<sl-drawer [open]="true" [side]="side()" size="content">
    @if (resizer()) {
      <div slDrawerResizer></div>
    }
    <header slDrawerHeader><h2 slDrawerTitle>T</h2></header>
    <div slDrawerBody>Body</div>
  </sl-drawer>`,
})
class SheetHost {
  readonly side = signal<'bottom' | 'end'>('bottom');
  readonly resizer = signal(false);
}

describe('the grip of a bottom sheet', () => {
  afterEach(() => TestBed.resetTestingModule());

  function mount(side: 'bottom' | 'end', resizer: boolean) {
    const fixture = TestBed.createComponent(SheetHost);
    fixture.componentInstance.side.set(side);
    fixture.componentInstance.resizer.set(resizer);
    fixture.detectChanges();
    TestBed.tick();
    return fixture;
  }

  const resizers = () => document.querySelectorAll('[data-part="panel"] [data-part="resizer"]');

  it('is drawn without a written separator', () => {
    mount('bottom', false);

    expect(resizers()).toHaveLength(1);
    expect(resizers()[0]!.querySelector('[data-part="grip"]')).not.toBeNull();
  });

  it('is drawn once when the consumer writes a separator', () => {
    mount('bottom', true);

    expect(resizers()).toHaveLength(1);
  });

  it('comes back when the written separator goes', () => {
    const fixture = mount('bottom', true);

    fixture.componentInstance.resizer.set(false);
    fixture.detectChanges();
    TestBed.tick();

    expect(resizers()).toHaveLength(1);
  });

  it('is not drawn on a side drawer', () => {
    mount('end', false);

    expect(resizers()).toHaveLength(0);
  });
});

@Component({
  standalone: true,
  imports: [SlDrawer, SlDrawerBody, SlDrawerClose, SlDrawerFooter, SlDrawerHeader, SlDrawerTitle],
  template: `<sl-drawer
    [open]="true"
    [side]="side()"
    size="content"
    (openChangeRequest)="requests.push($event)"
  >
    <header slDrawerHeader [align]="align()">
      <button slDrawerClose></button>
      <h2 slDrawerTitle>Choose</h2>
    </header>
    <div slDrawerBody>Body</div>
    @if (footer()) {
      <footer slDrawerFooter>
        <button type="button">Cancel</button><button type="button">Apply</button>
      </footer>
    }
  </sl-drawer>`,
})
class ClosableHost {
  readonly side = signal<'bottom' | 'end'>('bottom');
  readonly align = signal<'start' | 'center'>('start');
  readonly footer = signal(false);
  readonly requests: DrawerChangeRequest[] = [];
}

describe('the close control of a bottom sheet', () => {
  afterEach(() => TestBed.resetTestingModule());

  function mount(side: 'bottom' | 'end', footer: boolean) {
    const fixture = TestBed.createComponent(ClosableHost);
    fixture.componentInstance.side.set(side);
    fixture.componentInstance.footer.set(footer);
    fixture.detectChanges();
    TestBed.tick();
    return fixture;
  }

  it('stands in a footer of its own, and closes with dismiss', () => {
    const fixture = mount('bottom', false);

    expect(document.querySelector('[data-part="header"] [data-part="close"]')).toBeNull();
    const closes = document.querySelectorAll<HTMLElement>(
      '[data-part="footer"] [data-part="close"]',
    );
    expect(closes).toHaveLength(1);
    expect(closes[0]!.textContent?.trim()).toBe('Close');
    expect(closes[0]!.hasAttribute('data-full-width')).toBe(true);

    closes[0]!.click();

    expect(fixture.componentInstance.requests.at(-1)?.reason).toBe('dismiss');
  });

  it('adds none to a footer of the consumer', () => {
    mount('bottom', true);

    expect(document.querySelectorAll('[data-part="close"]')).toHaveLength(0);
    expect(document.querySelectorAll('[data-part="footer"]')).toHaveLength(1);
  });

  it('is drawn before the title of a centred header, in a bottom sheet too', () => {
    const fixture = TestBed.createComponent(ClosableHost);
    fixture.componentInstance.align.set('center');
    fixture.detectChanges();
    TestBed.tick();
    const header = document.querySelector<HTMLElement>('[data-part="header"]')!;
    const close = header.querySelector<HTMLElement>('[data-part="close"]')!;

    expect(header.getAttribute('data-align')).toBe('center');
    expect(getComputedStyle(close).display).not.toBe('none');
  });

  it('stays in the header of a side drawer', () => {
    mount('end', false);

    expect(document.querySelector('[data-part="header"] [data-part="close"]')).not.toBeNull();
    expect(document.querySelector('[data-part="footer"]')).toBeNull();
  });
});
