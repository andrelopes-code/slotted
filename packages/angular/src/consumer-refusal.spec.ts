import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import {
  SlCollapsible,
  SlCollapsibleHeader,
  SlCollapsibleTrigger,
} from '@slotted/angular/collapsible';
import { SlDialog, SlDialogTrigger } from '@slotted/angular/dialog';
import { SlDrawer, SlDrawerClose, SlDrawerHeader, SlDrawerTrigger } from '@slotted/angular/drawer';
import { afterEach, describe, expect, it } from 'vitest';

@Component({
  standalone: true,
  imports: [
    SlCollapsible,
    SlCollapsibleHeader,
    SlCollapsibleTrigger,
    SlDialog,
    SlDialogTrigger,
    SlDrawer,
    SlDrawerClose,
    SlDrawerHeader,
    SlDrawerTrigger,
  ],
  template: `<div slCollapsible [(open)]="disclosed">
      <div slCollapsibleHeader>
        <button data-test="disclosure" slCollapsibleTrigger (click)="refuse($event)">
          Delivery
        </button>
      </div>
    </div>
    <button data-test="dialog" [slDialogTrigger]="dialog" (click)="refuse($event)">Edit</button>
    <sl-dialog #dialog="slDialog" [(open)]="dialogOpen" aria-label="Edit" />
    <button data-test="drawer" [slDrawerTrigger]="drawer" (click)="refuse($event)">Details</button>
    <sl-drawer #drawer="slDrawer" [(open)]="drawerOpen">
      <header slDrawerHeader>
        <button data-test="close" slDrawerClose (click)="refuse($event)"></button>
      </header>
    </sl-drawer>`,
})
class RefusingHost {
  readonly refusing = signal(true);
  readonly disclosed = signal(false);
  readonly dialogOpen = signal(false);
  readonly drawerOpen = signal(false);

  refuse(event: MouseEvent) {
    if (this.refusing()) event.preventDefault();
  }
}

/**
 * A consumer's `(click)` on a family's control runs before the family's own
 * listener, so its `preventDefault()` refuses the action, as React's composed
 * `onClick` does.
 */
describe('a consumer’s preventDefault() on a family control', () => {
  afterEach(() => TestBed.resetTestingModule());

  it.each([
    ['a collapsible trigger', 'disclosure', 'disclosed'],
    ['a dialog trigger', 'dialog', 'dialogOpen'],
    ['a drawer trigger', 'drawer', 'drawerOpen'],
  ] as const)('refuses %s, and lets it act once the handler allows it', (_, id, state) => {
    const fixture = TestBed.createComponent(RefusingHost);
    const host = fixture.componentInstance;
    fixture.detectChanges();

    press(fixture, id);

    expect(host[state]()).toBe(false);

    host.refusing.set(false);
    press(fixture, id);

    expect(host[state]()).toBe(true);
  });

  it('refuses the close button of a drawer', () => {
    const fixture = TestBed.createComponent(RefusingHost);
    const host = fixture.componentInstance;
    host.drawerOpen.set(true);
    fixture.detectChanges();

    press(fixture, 'close');

    expect(host.drawerOpen()).toBe(true);

    host.refusing.set(false);
    press(fixture, 'close');

    expect(host.drawerOpen()).toBe(false);
  });
});

/** The fixture's own controls, or the drawer's, which its portal moved into the document. */
function press(fixture: ComponentFixture<RefusingHost>, id: string) {
  const root = fixture.nativeElement as HTMLElement;
  (root.querySelector<HTMLElement>(`[data-test="${id}"]`) ??
    document.querySelector<HTMLElement>(`[data-test="${id}"]`))!.click();
  fixture.detectChanges();
}
