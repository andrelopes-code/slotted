import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { provideRouter, Router, RouterLink } from '@angular/router';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';
import type { ChangeRequest } from '@slotted/core/state';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  provideFabDefaults,
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabBackToTop,
  SlFabBadge,
  SlFabButton,
  SlFabGroup,
  SlFabIcon,
  SlFabLabel,
} from './public-api';
import type { FabDirection, FabPlacement } from './public-api';

const PARTS = [
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabBackToTop,
  SlFabBadge,
  SlFabButton,
  SlFabGroup,
  SlFabIcon,
  SlFabLabel,
];

@Component({ template: '' })
class Screen {}

@Component({ imports: [...PARTS, RouterLink, SlVisuallyHidden], template: '' })
class Host {
  readonly disabled = signal(false);
  readonly loading = signal(false);
  readonly progress = signal<number | null>(null);
  readonly label = signal('New order');
  readonly open = signal(false);
  readonly placement = signal<FabPlacement | undefined>(undefined);
  readonly direction = signal<FabDirection | undefined>(undefined);
  readonly closeOnSelect = signal(true);
  readonly scrim = signal(false);
  readonly requests: ChangeRequest<unknown>[] = [];
  readonly presses = vi.fn();
  readonly completed = vi.fn();

  refuse(request: ChangeRequest<unknown>) {
    this.requests.push(request);
    request.cancel();
  }
}

const SINGLE = `
  <div slFab [extended]="false">
    <button
      slFabButton
      shortcut="c"
      [disabled]="disabled()"
      [loading]="loading()"
      [progress]="progress()"
      (click)="presses()"
      (complete)="completed()"
    >
      <span slFabIcon></span>
      <span slFabLabel>{{ label() }}</span>
    </button>
  </div>`;

const MENU = `
  <div slFab [placement]="placement()" [(open)]="open" (openChangeRequest)="requests.push($event)">
    <button slFabButton><span slFabIcon></span><span slFabLabel>Create</span></button>
    <div
      slFabActions
      [closeOnSelect]="closeOnSelect()"
      [direction]="direction()"
      [scrim]="scrim()"
    >
      <button slFabAction (click)="presses()"><span slFabLabel>Order</span></button>
      <button slFabAction [disabled]="disabled()" (click)="presses()">
        <span slFabIcon></span><span slFabLabel>Invoice</span>
      </button>
      <a slFabAction routerLink="/files"><span slFabLabel>File</span></a>
    </div>
  </div>`;

describe('SlFabButton', () => {
  beforeEach(setup);
  afterEach(() => vi.useRealTimers());

  it('is one button named by its label, folded or not', async () => {
    const fixture = await render(SINGLE);
    button().click();

    expect(fixture.componentInstance.presses).toHaveBeenCalledTimes(1);
    expect(button().textContent?.trim()).toBe('New order');
    expect(button().getAttribute('type')).toBe('button');
    expect(button().hasAttribute('aria-haspopup')).toBe(false);
    expect(button().getAttribute('aria-keyshortcuts')).toBe('C');
    expect(root().getAttribute('data-extended')).toBe('false');
  });

  it('reads the label, then the count and what it counts', async () => {
    await render(`
      <div slFab>
        <button slFabButton>
          <span slFabLabel>Review order</span>
          <span slFabBadge [count]="120"><span slVisuallyHidden> items</span></span>
        </button>
      </div>`);

    expect(button().textContent?.replace(/\s+/g, ' ').trim()).toBe('Review order 99+ items');
  });

  it('is a link on an anchor, which a router follows and a refused press does not', async () => {
    const fixture = await render(`
      <div slFab>
        <a slFabButton routerLink="/new" [disabled]="disabled()"><span slFabLabel>New</span></a>
      </div>`);
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    button().click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/');

    fixture.componentInstance.disabled.set(false);
    await fixture.whenStable();
    button().click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/new');
    expect(button().hasAttribute('type')).toBe(false);
  });

  it('refuses the press while disabled and while loading, and stays reachable', async () => {
    const fixture = await render(SINGLE);
    const host = fixture.componentInstance;
    host.disabled.set(true);
    await fixture.whenStable();
    button().click();
    expect(button().getAttribute('aria-disabled')).toBe('true');
    expect(button().hasAttribute('data-disabled')).toBe(true);
    expect((button() as HTMLButtonElement).disabled).toBe(false);

    host.disabled.set(false);
    host.loading.set(true);
    await fixture.whenStable();
    button().click();
    expect(button().getAttribute('aria-busy')).toBe('true');
    expect(shownFace()).toBe('wait');
    expect(host.presses).not.toHaveBeenCalled();

    host.loading.set(false);
    await fixture.whenStable();
    expect(button().querySelector('[data-face="wait"]')).not.toBeNull();
    expect(shownFace()).toBe('mark');
  });

  it('draws a progress, says it is done once, and is itself again', async () => {
    const fixture = await render(SINGLE);
    const host = fixture.componentInstance;
    vi.useFakeTimers();
    host.progress.set(40);
    fixture.detectChanges();
    const ring = button().querySelector('[data-part="ring"]');
    expect(ring).not.toBeNull();
    expect(button().style.getPropertyValue('--slotted-fab-progress')).toBe('40');
    expect(shownFace()).toBe('mark');

    host.progress.set(100);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(host.completed).toHaveBeenCalledTimes(1);
    expect(button().hasAttribute('data-complete')).toBe(true);
    expect(shownFace()).toBe('check');

    /* An application takes the progress away at once: the outline still closes. */
    host.progress.set(null);
    fixture.detectChanges();
    expect(button().querySelector('[data-part="ring"]')).toBe(ring);
    button().click();
    expect(host.presses).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1800);
    fixture.detectChanges();
    expect(button().hasAttribute('data-complete')).toBe(false);
    expect(button().hasAttribute('aria-disabled')).toBe(false);
    expect(button().querySelector('[data-part="ring"]')).toBeNull();
    expect(shownFace()).toBe('mark');
  });

  it('draws the next work from the start, however soon it begins', async () => {
    const fixture = await render(SINGLE);
    vi.useFakeTimers();
    fixture.componentInstance.progress.set(100);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(shownFace()).toBe('check');

    fixture.componentInstance.progress.set(0);
    fixture.detectChanges();
    fixture.detectChanges();
    expect(shownFace()).toBe('mark');
    expect(button().style.getPropertyValue('--slotted-fab-progress')).toBe('0');
  });

  it('reports a button nobody can name', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    await render('<div slFab><button slFabButton><span slFabIcon></span></button></div>');

    expect(error).toHaveBeenCalledWith(expect.stringContaining('needs an slFabLabel'));
    error.mockRestore();
  });

  it('keeps what the application wrote to describe it', async () => {
    await render(`
      <div slFab>
        <button slFabButton aria-describedby="note"><span slFabLabel>New</span></button>
      </div>`);

    expect(button().getAttribute('aria-describedby')).toBe('note');
  });
});

describe('SlFabActions', () => {
  beforeEach(setup);

  it('is the menu of the button, closed at first', async () => {
    await render(MENU);

    expect(button().getAttribute('aria-haspopup')).toBe('menu');
    expect(button().getAttribute('aria-expanded')).toBe('false');
    expect(button().getAttribute('aria-controls')).toBe(menu().id);
    expect(actions()).toHaveLength(3);
    expect(actions().every((action) => action.getAttribute('tabindex') === '-1')).toBe(true);
    expect(menu().getAttribute('data-direction')).toBe('up');
  });

  it('opens on a press, takes the focus to its first action and is named by the button', async () => {
    const fixture = await render(MENU);
    await press(fixture, button());

    expect(root().hasAttribute('data-open')).toBe(true);
    expect(menu().getAttribute('aria-labelledby')).toBe(button().id);
    expect(document.activeElement).toBe(actions()[0]);
    expect(shownFace()).toBe('cross');
    expect(fixture.componentInstance.open()).toBe(true);
    expect(fixture.componentInstance.requests.at(-1)?.reason).toBe('pointer');
  });

  it('opens at its last action on the up arrow', async () => {
    const fixture = await render(MENU);
    button().dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'ArrowUp' }));
    await fixture.whenStable();

    expect(document.activeElement).toBe(actions()[2]);
  });

  it('runs an action, closes and gives the focus back', async () => {
    const fixture = await render(MENU);
    await press(fixture, button());
    await press(fixture, actions()[1]!);

    expect(fixture.componentInstance.presses).toHaveBeenCalledTimes(1);
    expect(root().hasAttribute('data-open')).toBe(false);
    expect(document.activeElement).toBe(button());
    expect(fixture.componentInstance.requests.at(-1)?.reason).toBe('select');
  });

  it('closes behind a link that a router follows', async () => {
    const fixture = await render(MENU);
    await press(fixture, button());
    await press(fixture, actions()[2]!);

    expect(TestBed.inject(Router).url).toBe('/files');
    expect(root().hasAttribute('data-open')).toBe(false);
  });

  it('stays open where the application says so, and refuses a disabled action', async () => {
    const fixture = await render(MENU);
    fixture.componentInstance.closeOnSelect.set(false);
    fixture.componentInstance.disabled.set(true);
    await press(fixture, button());
    await press(fixture, actions()[1]!);
    expect(fixture.componentInstance.presses).not.toHaveBeenCalled();

    await press(fixture, actions()[0]!);
    expect(fixture.componentInstance.presses).toHaveBeenCalledTimes(1);
    expect(root().hasAttribute('data-open')).toBe(true);
  });

  it('closes on Escape and gives the focus back', async () => {
    const fixture = await render(MENU);
    await press(fixture, button());
    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }),
    );
    await fixture.whenStable();

    expect(root().hasAttribute('data-open')).toBe(false);
    expect(document.activeElement).toBe(button());
  });

  it('lets the application refuse the move', async () => {
    const fixture = await render(
      MENU.replace(
        '(openChangeRequest)="requests.push($event)"',
        '(openChangeRequest)="refuse($event)"',
      ),
    );
    await press(fixture, button());

    expect(fixture.componentInstance.requests).toHaveLength(1);
    expect(root().hasAttribute('data-open')).toBe(false);
  });

  it('opens down from the top edge, says when it is a row, and dims where it is asked to', async () => {
    const fixture = await render(MENU);
    fixture.componentInstance.placement.set('top-end');
    await fixture.whenStable();
    expect(menu().getAttribute('data-direction')).toBe('down');
    expect(menu().getAttribute('aria-orientation')).toBe('vertical');
    expect(root().querySelector('[data-part="scrim"]')).toBeNull();

    fixture.componentInstance.direction.set('start');
    fixture.componentInstance.scrim.set(true);
    await fixture.whenStable();
    expect(menu().getAttribute('aria-orientation')).toBe('horizontal');
    expect(root().querySelector('[data-part="scrim"]')).not.toBeNull();
  });
});

describe('SlFab', () => {
  beforeEach(setup);

  it('moves one place on an arrow key, unless the application refuses', async () => {
    const template = `
      <div slFab movable [(placement)]="placement" (placementChangeRequest)="requests.push($event)">
        <button slFabButton><span slFabLabel>New order</span></button>
      </div>`;
    const fixture = await render(template);
    arrow('ArrowUp');
    await fixture.whenStable();
    expect(root().getAttribute('data-placement')).toBe('center-end');
    expect(fixture.componentInstance.placement()).toBe('center-end');
    expect(fixture.componentInstance.requests.at(-1)?.reason).toBe('keyboard');

    fixture.destroy();
    TestBed.resetTestingModule();
    setup();
    const refused = await render(template.replace('requests.push($event)', 'refuse($event)'));
    arrow('ArrowUp');
    await refused.whenStable();
    expect(root().getAttribute('data-placement')).toBe('bottom-end');
  });

  it('says it is hidden, and draws the group and the way to the top with their names', async () => {
    await render(`
      <div slFab [messages]="{ backToTop: 'To the top' }" [visible]="false">
        <div slFabGroup aria-label="Help">
          <button slFabButton><span slFabLabel>Guide</span></button>
        </div>
        <button slFabBackToTop></button>
      </div>`);

    expect(root().hasAttribute('data-hidden')).toBe(true);
    expect(root().querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Help');
    const top = root().querySelector('[data-part="back-to-top"]')!;
    expect(top.getAttribute('aria-label')).toBe('To the top');
    expect(top.querySelector('svg [d], svg path')).not.toBeNull();
  });

  it('takes the defaults around it, and its own input first', async () => {
    TestBed.overrideComponent(Host, {
      add: {
        providers: [provideFabDefaults({ position: 'sticky', shape: 'rounded', tone: 'surface' })],
      },
    });
    await render('<div slFab tone="secondary"></div>');

    expect(root().getAttribute('data-position')).toBe('sticky');
    expect(root().getAttribute('data-shape')).toBe('rounded');
    expect(root().getAttribute('data-tone')).toBe('secondary');
    expect(root().getAttribute('data-size')).toBe('md');
  });
});

function setup() {
  TestBed.configureTestingModule({
    providers: [
      provideZonelessChangeDetection(),
      provideRouter([{ path: '**', component: Screen }]),
    ],
  });
}

async function render(template: string) {
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  document.body.append(fixture.nativeElement);
  await fixture.whenStable();

  return fixture;
}

/** A press the way a pointer makes it. */
async function press(fixture: ComponentFixture<Host>, element: HTMLElement) {
  element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
  await fixture.whenStable();
}

function arrow(key: string) {
  button().dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key }));
}

function root() {
  return document.querySelector<HTMLElement>('[data-ui="fab"]')!;
}

function button() {
  return root().querySelector<HTMLElement>('[data-part="button"]')!;
}

function menu() {
  return root().querySelector<HTMLElement>('[role="menu"]')!;
}

function actions() {
  return [...menu().querySelectorAll<HTMLElement>('[role="menuitem"]')];
}

function shownFace() {
  return button().querySelector('[data-part="face"][data-shown]')?.getAttribute('data-face');
}
