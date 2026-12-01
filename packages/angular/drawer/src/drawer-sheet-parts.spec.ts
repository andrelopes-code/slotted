import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { SlDrawer } from './drawer';
import { SlDrawerBody, SlDrawerHeader, SlDrawerResizer, SlDrawerTitle } from './drawer-parts';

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
