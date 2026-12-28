import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { provideRouter, Router, RouterLink, RouterLinkActive } from '@angular/router';
import type { ChangeRequest } from '@slotted/core/state';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  provideTabBarDefaults,
  SlTabBar,
  SlTabBarBadge,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
  SlTabBarMore,
  SlTabBarMoreList,
} from './public-api';

const PARTS = [
  SlTabBar,
  SlTabBarBadge,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
  SlTabBarMore,
  SlTabBarMoreList,
];

@Component({ template: '' })
class Screen {}

@Component({ imports: [...PARTS, RouterLink, RouterLinkActive], template: '' })
class Host {
  readonly value = signal<string | null>('overview');
  readonly open = signal(false);
  readonly requests: ChangeRequest<unknown>[] = [];
  readonly clicks: (string | null)[] = [];

  /** Records what the bar held when the press arrived. */
  click() {
    this.clicks.push(this.value());
  }

  refuse(request: ChangeRequest<unknown>) {
    this.requests.push(request);
    request.cancel();
  }
}

describe('SlTabBar', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: Screen }])],
    });
  });

  it('is a named landmark with one link per destination, and no tablist', async () => {
    const fixture = await render(`<nav slTabBar><ul slTabBarList>${items()}</ul></nav>`);
    const bar = barOf(fixture);

    expect(bar.getAttribute('aria-label')).toBe('Navigation');
    expect(bar.hasAttribute('data-ui-tab-bar')).toBe(true);
    expect(bar.getAttribute('data-position')).toBe('sticky');
    expect(bar.querySelectorAll('li')).toHaveLength(3);
    expect(link('Orders').getAttribute('href')).toBe('#orders');
    expect(document.querySelector('[role="tablist"]')).toBeNull();
  });

  it('takes the name the application writes', async () => {
    const fixture = await render('<nav slTabBar aria-label="Main"></nav>');

    expect(barOf(fixture).getAttribute('aria-label')).toBe('Main');
  });

  it('takes the name the application binds', async () => {
    const fixture = await render(`<nav slTabBar [aria-label]="'Size ' + 1"></nav>`);

    expect(barOf(fixture).getAttribute('aria-label')).toBe('Size 1');
  });

  it('takes its words from messages', async () => {
    await render(withMore(`[messages]="{ more: 'Menu' }"`));

    expect(textOf(more())).toBe('Menu');
  });

  it('marks the destination its value names, and moves it with a reason', async () => {
    const fixture = await render(
      bar(`[(value)]="value" (valueChangeRequest)="requests.push($event)"`),
    );
    const { requests, value } = fixture.componentInstance;
    expect(link('Overview').getAttribute('aria-current')).toBe('page');

    await press(fixture, link('Orders'));

    expect(value()).toBe('orders');
    expect(link('Orders').getAttribute('aria-current')).toBe('page');
    expect(link('Overview').hasAttribute('aria-current')).toBe(false);
    expect(requests.at(-1)).toMatchObject({ value: 'orders', reason: 'pointer' });

    await press(fixture, link('Customers'), { detail: 0 });

    expect(requests.at(-1)).toMatchObject({ value: 'customers', reason: 'keyboard' });
  });

  it('stays where it is when the request is refused', async () => {
    const fixture = await render(bar(`[(value)]="value" (valueChangeRequest)="refuse($event)"`));

    await press(fixture, link('Orders'));

    expect(fixture.componentInstance.requests).toHaveLength(1);
    expect(link('Overview').getAttribute('aria-current')).toBe('page');
  });

  it('stays where it is when a press opens the destination in another tab', async () => {
    const fixture = await render(bar('[(value)]="value"'));

    await press(fixture, link('Orders'), { ctrlKey: true });

    expect(fixture.componentInstance.value()).toBe('overview');
  });

  it('runs the listener of the application before the value moves', async () => {
    const fixture = await render(
      bar('[(value)]="value"', destination('orders', { link: '(click)="click()"' })),
    );

    await press(fixture, link('Orders'));

    expect(fixture.componentInstance.clicks).toEqual(['overview']);
    expect(fixture.componentInstance.value()).toBe('orders');
  });

  it('refuses the press on a disabled destination, the router included, and keeps it reachable', async () => {
    const fixture = await render(
      bar(
        '[(value)]="value"',
        destination('orders', { item: 'disabled', link: 'routerLink="/orders" (click)="click()"' }),
      ),
    );

    await press(fixture, link('Orders'));

    expect(link('Orders').getAttribute('aria-disabled')).toBe('true');
    expect(link('Orders').getAttribute('href')).toBe('/orders');
    expect(fixture.componentInstance.clicks).toEqual([]);
    expect(fixture.componentInstance.value()).toBe('overview');
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('draws a button without an address, and keeps the aria-current a router writes', async () => {
    const fixture = await render(
      bar(
        '',
        `<li slTabBarItem value="search">
           <button slTabBarLink><span slTabBarLabel>Search</span></button>
         </li>
         <li slTabBarItem>
           <a slTabBarLink routerLink="/orders" routerLinkActive ariaCurrentWhenActive="page">
             <span slTabBarLabel>Orders</span>
           </a>
         </li>`,
      ),
    );

    await press(fixture, link('Orders'));

    expect(link('Search').getAttribute('type')).toBe('button');
    expect(link('Orders').hasAttribute('type')).toBe(false);
    expect(link('Orders').getAttribute('aria-current')).toBe('page');
    expect(link('Orders').hasAttribute('data-part-link')).toBe(true);
  });

  it('reads the badge after the label, as words of their own', async () => {
    await render(
      bar(
        '',
        `<li slTabBarItem>
           <a slTabBarLink href="#orders">
             <span slTabBarIcon></span>
             <span slTabBarLabel>Orders</span>
             <span slTabBarBadge [count]="128"> unread</span>
           </a>
         </li>`,
      ),
    );
    const badge = document.querySelector('[data-part-badge] > [data-ui-badge]');

    expect(textOf(link('Orders 99+ unread'))).toBe('Orders 99+ unread');
    expect(badge?.getAttribute('data-tone')).toBe('danger');
    expect(badge?.getAttribute('data-size')).toBe('sm');
    expect(badge?.getAttribute('data-variant')).toBe('solid');
  });

  it('takes from the provider what it does not state itself', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideTabBarDefaults({
          hideOnScroll: true,
          material: true,
          size: 'lg',
          variant: 'floating',
        }),
      ],
    });
    const fixture = await render(bar('size="sm" [material]="false"'));

    expect(barOf(fixture).getAttribute('data-size')).toBe('sm');
    expect(barOf(fixture).getAttribute('data-variant')).toBe('floating');
    expect(barOf(fixture).hasAttribute('data-material')).toBe(false);
  });
});

describe('SlTabBarMore', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: '**', component: Screen }])],
    });
  });

  it('opens the other destinations in a dialog, and closes it with the reason select', async () => {
    const fixture = await render(
      withMore('[(value)]="value"', '(openChangeRequest)="requests.push($event)"'),
    );
    expect(more().getAttribute('aria-haspopup')).toBe('dialog');
    expect(more().getAttribute('aria-expanded')).toBe('false');
    expect(more().hasAttribute('data-part-link')).toBe(true);

    await press(fixture, more());

    expect(more().getAttribute('aria-expanded')).toBe('true');
    expect(sheet().getAttribute('role')).toBe('dialog');
    expect(
      document.getElementById(sheet().getAttribute('aria-labelledby') ?? '')?.textContent,
    ).toBe('More');
    expect(more().getAttribute('aria-controls')).toBe(sheet().id);

    await press(fixture, link('Reports'));

    expect(fixture.componentInstance.requests).toMatchObject([
      { value: true, reason: 'pointer' },
      { value: false, reason: 'select' },
    ]);
    expect(fixture.componentInstance.value()).toBe('reports');
    expect(more().hasAttribute('data-current')).toBe(true);
    expect(link('Overview').hasAttribute('aria-current')).toBe(false);
  });

  /* RouterLink prevents the default of every press it routes: that is no refusal. */
  it('closes on a destination the router opens', async () => {
    const fixture = await render(
      bar(
        '',
        `<li slTabBarMore [(open)]="open"><ul slTabBarMoreList>
        <li slTabBarItem>
          <a slTabBarLink routerLink="/reports"><span slTabBarLabel>Reports</span></a>
        </li>
      </ul></li>`,
      ),
    );
    await press(fixture, more());
    expect(fixture.componentInstance.open()).toBe(true);

    await press(fixture, link('Reports'));

    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('is current while a destination of its own is', async () => {
    const fixture = await render(withMore('[(value)]="value"'));
    expect(more().hasAttribute('data-current')).toBe(false);

    fixture.componentInstance.value.set('billing');
    await settle(fixture);
    expect(more().hasAttribute('data-current')).toBe(true);

    fixture.componentInstance.value.set('orders');
    await settle(fixture);
    expect(more().hasAttribute('data-current')).toBe(false);
  });

  it('stays closed when the request is refused', async () => {
    const fixture = await render(withMore('', '(openChangeRequest)="refuse($event)"'));

    await press(fixture, more());

    expect(fixture.componentInstance.requests).toHaveLength(1);
    expect(more().getAttribute('aria-expanded')).toBe('false');
  });

  it('closes on Escape', async () => {
    const fixture = await render(withMore('', '[(open)]="open"'));
    await press(fixture, more());

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await settle(fixture);

    expect(fixture.componentInstance.open()).toBe(false);
    expect(more().getAttribute('aria-expanded')).toBe('false');
  });

  it('styles the sheet, which stands outside the bar, through panelClass', async () => {
    await render(withMore('', 'panelClass="brand wide"'));

    expect(sheet().classList.contains('brand')).toBe(true);
    expect(sheet().classList.contains('wide')).toBe(true);
    expect(sheet().contains(link('Reports'))).toBe(true);
  });

  it('carries a badge and an icon of its own', async () => {
    await render(
      withMore(
        '',
        '',
        `<span slTabBarIcon data-own></span><span slTabBarBadge [count]="2"> updates</span>`,
      ),
    );

    expect(textOf(more())).toBe('More 2 updates');
    expect(more().querySelectorAll('[data-part-icon]')).toHaveLength(1);
    expect(more().querySelector('[data-own]')).not.toBeNull();
  });
});

function bar(attributes = '', content = items()) {
  return `<nav slTabBar ${attributes}><ul slTabBarList>${content}</ul></nav>`;
}

function withMore(attributes = '', moreAttributes = '', content = '') {
  return bar(
    attributes,
    `${items()}<li slTabBarMore ${moreAttributes}>${content}<ul slTabBarMoreList>
      ${destination('reports')}${destination('billing')}
    </ul></li>`,
  );
}

function items() {
  return ['overview', 'orders', 'customers'].map((value) => destination(value)).join('');
}

function destination(value: string, { item = '', link: attributes = '' } = {}) {
  const label = `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
  const href = attributes.includes('routerLink') ? '' : `href="#${value}"`;

  return `<li slTabBarItem value="${value}" ${item}>
    <a slTabBarLink ${href} ${attributes}>
      <span slTabBarIcon></span>
      <span slTabBarLabel>${label}</span>
    </a>
  </li>`;
}

async function render(template: string) {
  TestBed.overrideComponent(Host, { set: { template } });
  const fixture = TestBed.createComponent(Host);
  document.body.append(fixture.nativeElement as HTMLElement);
  await settle(fixture);

  return fixture;
}

async function settle(fixture: ComponentFixture<unknown>) {
  fixture.detectChanges();
  await fixture.whenStable();
  await new Promise((resolve) => setTimeout(resolve));
  fixture.detectChanges();
}

/** A pointer's press: the click reports its count, where a keyboard's reports none. */
async function press(
  fixture: ComponentFixture<unknown>,
  target: HTMLElement,
  init: MouseEventInit = {},
) {
  target.dispatchEvent(
    new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1, ...init }),
  );
  await settle(fixture);
}

function barOf(fixture: ComponentFixture<unknown>) {
  return (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('[slTabBar]')!;
}

function link(name: string) {
  const found = [...document.querySelectorAll<HTMLElement>('[slTabBarLink]')].find(
    (element) => textOf(element) === name,
  );
  if (found === undefined) throw new Error(`No destination is named ${name}.`);

  return found;
}

function more() {
  return document.querySelector<HTMLElement>('[slTabBarMore] > button')!;
}

function sheet() {
  return document.querySelector<HTMLElement>('[data-part-panel]')!;
}

function textOf(element: HTMLElement) {
  return (element.textContent ?? '').replace(/\s+/g, ' ').trim();
}
