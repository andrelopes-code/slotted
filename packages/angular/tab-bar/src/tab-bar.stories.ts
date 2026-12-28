import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import {
  SlAppShell,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
} from '@slotted/angular/app-shell';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlText } from '@slotted/angular/typography';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

import { SlTabBar } from './tab-bar';
import { provideTabBarDefaults } from './tab-bar-defaults';
import { ANGULAR_TAB_BAR_DOCS, ANGULAR_TAB_BAR_TOKENS } from './tab-bar.docs';
import { SlTabBarMore, SlTabBarMoreList } from './tab-bar-more';
import {
  SlTabBarBadge,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from './tab-bar-parts';

const DATA = {
  brand: {
    '--slotted-tab-bar-background': 'var(--slotted-surface-inverse)',
    '--slotted-tab-bar-border-color': 'transparent',
    '--slotted-tab-bar-color': 'color-mix(in oklab, var(--slotted-text-inverse) 70%, transparent)',
    '--slotted-tab-bar-current-background':
      'color-mix(in oklab, var(--slotted-text-inverse) 20%, transparent)',
    '--slotted-tab-bar-current-color': 'var(--slotted-text-inverse)',
    '--slotted-tab-bar-hover-color': 'var(--slotted-text-inverse)',
    '--slotted-tab-bar-icon-size': '24px',
    '--slotted-tab-bar-indicator-radius': 'var(--slotted-radius-md)',
    '--slotted-tab-bar-min-block-size': '76px',
  },
  destinations: [
    { value: 'overview', label: 'Overview', glyph: 'trending-up' },
    { value: 'orders', label: 'Orders', glyph: 'inbox' },
    { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
    { value: 'alerts', label: 'Alerts', glyph: 'bell' },
  ],
  others: [
    { value: 'returns', label: 'Returns', glyph: 'rotate-ccw' },
    { value: 'reports', label: 'Reports', glyph: 'file-spreadsheet' },
  ],
  orders: Array.from({ length: 24 }, (_, index) => `NW-${20418 + index * 13}`),
  path: 'orders',
};

const ORDERS = `<div class="slotted-demo-page">
  @for (order of orders; track order) {
    <p slText>Order {{ order }}</p>
  }
</div>`;

const MARK = `<span slTabBarIcon>
  <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
</span>
<span slTabBarLabel>{{ item.label }}</span>`;

const HOUSE = (fill: string) => `<svg
  fill="${fill}"
  stroke="currentColor"
  stroke-linejoin="round"
  stroke-width="2"
  viewBox="0 0 24 24"
><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" /></svg>`;

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_TAB_BAR_DOCS.tabBar.scenes, {
    basic: Basic,
    more: More,
    badges: Badges,
    keyboard: Keyboard,
    'hide-on-scroll': HideOnScroll,
    floating: Floating,
    sizes: Sizes,
    icons: Icons,
    wide: Wide,
    shell: Shell,
    routed: Routed,
    states: States,
    custom: Custom,
    defaults: Defaults,
  }) as never;

const meta: Meta = {
  title: 'Components/Tab Bar',
  component: SlTabBar,
  decorators: [
    moduleMetadata({
      imports: [
        SlAppShell,
        SlAppShellBanner,
        SlAppShellBrand,
        SlAppShellMain,
        SlField,
        SlFieldLabel,
        SlGlyph,
        SlIcon,
        SlStack,
        SlTabBar,
        SlTabBarBadge,
        SlTabBarIcon,
        SlTabBarItem,
        SlTabBarLabel,
        SlTabBarLink,
        SlTabBarList,
        SlTabBarMore,
        SlTabBarMoreList,
        SlText,
        SlTextField,
        SlTextFieldInput,
        SlVisuallyHidden,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Tab Bar',
        description: 'The three to five destinations of an application, at the bottom of a phone.',
        framework: 'Angular',
        ...ANGULAR_TAB_BAR_DOCS.tabBar,
        tokens: ANGULAR_TAB_BAR_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  parameters: scenario('basic'),
  render: () => draw(phone(ORDERS + bar())),
};

export const More: Story = {
  parameters: scenario('more'),
  render: () =>
    draw(
      phone(ORDERS + bar('', `<li slTabBarMore><ul slTabBarMoreList>${items('others')}</ul></li>`)),
    ),
};

export const Badges: Story = {
  parameters: scenario('badges'),
  render: () =>
    draw(`<nav slTabBar aria-label="Badges" position="static" value="messages">
      <ul slTabBarList>
        ${badged('messages', 'Messages', 'inbox', '[count]="4"', 'unread')}
        ${badged('orders', 'Orders', 'file-text', '[count]="128"', 'to pack')}
        ${badged('alerts', 'Alerts', 'bell', 'shape="dot"', 'New alerts')}
      </ul>
    </nav>`),
};

export const Keyboard: Story = {
  parameters: scenario('keyboard'),
  render: () =>
    draw(
      phone(`<div class="slotted-demo-page">
        <div slField>
          <label slFieldLabel>Shipment</label>
          <div slTextField><input slTextFieldInput value="SH-88213" /></div>
        </div>
      </div>${ORDERS}${bar()}`),
    ),
};

export const HideOnScroll: Story = {
  parameters: scenario('hide-on-scroll'),
  render: () => draw(phone(ORDERS + bar('hideOnScroll material'))),
};

export const Floating: Story = {
  parameters: scenario('floating'),
  render: () => draw(phone(ORDERS + bar('material variant="floating"'))),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () =>
    draw(`<div slStack [gap]="6">
      ${bar('position="static" size="sm"', '', 'Size sm')}
      ${bar('position="static" size="md"', '', 'Size md')}
      ${bar('position="static" size="lg"', '', 'Size lg')}
    </div>`),
};

export const Icons: Story = {
  parameters: scenario('icons'),
  render: () =>
    draw(`<nav slTabBar aria-label="Icons" position="static" value="home">
      <ul slTabBarList>
        @for (item of [['home', 'Home'], ['away', 'Away']]; track item[0]) {
          <li slTabBarItem [value]="item[0]">
            <a slTabBarLink [href]="'#' + item[0]">
              <span slTabBarIcon>
                <span slIcon data-when="rest">${HOUSE('none')}</span>
                <span slIcon data-when="current">${HOUSE('currentColor')}</span>
              </span>
              <span slTabBarLabel>{{ item[1] }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>`),
};

export const Wide: Story = {
  parameters: scenario('wide'),
  render: () =>
    draw(`<div slStack [gap]="6">
      ${bar('position="static"', '', 'Band')}
      ${bar('position="static" variant="floating"', '', 'Floating')}
    </div>`),
};

export const Shell: Story = {
  parameters: scenario('shell'),
  render: () =>
    draw(`<div class="slotted-demo-measure">
      <div class="slotted-demo-viewport" data-fill data-size="tall">
        <div slAppShell>
          <header slAppShellBanner><div slAppShellBrand>Northwind</div></header>
          <main slAppShellMain>${ORDERS}</main>
          ${bar()}
        </div>
      </div>
    </div>`),
};

export const Routed: Story = {
  parameters: scenario('routed'),
  render: () =>
    draw(`<nav slTabBar aria-label="Routed" position="static">
      <ul slTabBarList>
        @for (item of destinations; track item.value) {
          <li slTabBarItem [current]="path === item.value">
            <a slTabBarLink [href]="'#' + item.value" (click)="path = item.value">${MARK}</a>
          </li>
        }
      </ul>
    </nav>`),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () =>
    draw(`<nav slTabBar aria-label="Offline" position="static" value="orders">
      <ul slTabBarList>
        @for (item of destinations; track item.value) {
          <li slTabBarItem [disabled]="item.value === 'alerts'" [value]="item.value">
            <a slTabBarLink [href]="'#' + item.value">${MARK}</a>
          </li>
        }
      </ul>
    </nav>`),
};

export const Custom: Story = {
  parameters: scenario('custom'),
  render: () => draw(bar('position="static" [style]="brand"')),
};

export const Defaults: Story = {
  parameters: scenario('defaults'),
  decorators: [
    moduleMetadata({
      providers: [provideTabBarDefaults({ position: 'static', size: 'lg', variant: 'floating' })],
    }),
  ],
  render: () => draw(bar()),
};

function draw(template: string) {
  return { props: { ...DATA }, template };
}

/** The width of a phone, with a screen that scrolls in it. */
function phone(content: string) {
  return `<div class="slotted-demo-measure">
    <div class="slotted-demo-viewport" data-layout="page" data-scroll data-size="tall" tabindex="0">
      ${content}
    </div>
  </div>`;
}

function bar(attributes = '', more = '', label = 'Northwind') {
  return `<nav slTabBar aria-label="${label}" value="orders" ${attributes}>
    <ul slTabBarList>${items('destinations')}${more}</ul>
  </nav>`;
}

function items(list: 'destinations' | 'others') {
  return `@for (item of ${list}; track item.value) {
    <li slTabBarItem [value]="item.value">
      <a slTabBarLink [href]="'#' + item.value">${MARK}</a>
    </li>
  }`;
}

function badged(value: string, label: string, glyph: string, badge: string, words: string) {
  return `<li slTabBarItem value="${value}">
    <a slTabBarLink href="#${value}">
      <span slTabBarIcon><span slIcon><svg slGlyph name="${glyph}"></svg></span></span>
      <span slTabBarLabel>${label}</span>
      <span slTabBarBadge ${badge}><span slVisuallyHidden>${words}</span></span>
    </a>
  </li>`;
}
