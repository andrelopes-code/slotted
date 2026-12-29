import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { SlButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import { SlToastRegion } from '@slotted/angular/toast';
import { SlText } from '@slotted/angular/typography';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

import { SlFab } from './fab';
import { SlFabAction, SlFabActions } from './fab-actions';
import { SlFabBackToTop } from './fab-back-to-top';
import { SlFabButton } from './fab-button';
import { provideFabDefaults } from './fab-defaults';
import { SlFabDemo } from './fab.demo';
import { ANGULAR_FAB_DOCS, ANGULAR_FAB_TOKENS } from './fab.docs';
import { SlFabBadge, SlFabGroup, SlFabIcon, SlFabLabel } from './fab-parts';

const DATA = {
  brand: {
    '--slotted-fab-background': 'var(--slotted-surface-inverse)',
    '--slotted-fab-color': 'var(--slotted-text-inverse)',
    '--slotted-fab-glow-color': 'transparent',
    '--slotted-fab-radius': 'var(--slotted-radius-lg)',
    '--slotted-fab-size': '64px',
  },
  count: 3,
  kinds: [
    { label: 'Import file', glyph: 'upload' },
    { label: 'Invoice', glyph: 'file-text' },
    { label: 'Order', glyph: 'inbox' },
  ],
  open: false,
  orders: Array.from({ length: 24 }, (_, index) => `NW-${20418 + index * 13}`),
  placements: [
    'top-start',
    'top-center',
    'top-end',
    'center-start',
    'center-center',
    'center-end',
    'bottom-start',
    'bottom-center',
    'bottom-end',
  ],
  reason: 'nothing yet',
  screen: 0,
  screens: [
    { value: 'orders', label: 'Orders', glyph: 'inbox', action: 'New order', mark: 'plus' },
    { value: 'notes', label: 'Notes', glyph: 'file-text', action: 'Write', mark: 'pencil' },
    { value: 'files', label: 'Files', glyph: 'file', action: 'Upload a file', mark: 'upload' },
  ],
  selecting: false,
};

const ORDERS = `<div class="slotted-demo-page">
  @for (order of orders; track order) {
    <p slText>Order {{ order }}</p>
  }
</div>`;

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_FAB_DOCS.fab.scenes, {
    basic: Basic,
    tasks: Tasks,
    actions: Actions,
    directions: Directions,
    'hide-on-scroll': HideOnScroll,
    visible: Visible,
    swap: Swap,
    progress: Progress,
    loading: Loading,
    badge: WithBadge,
    shortcut: Shortcut,
    movable: Movable,
    'back-to-top': BackToTop,
    group: Group,
    toast: WithToast,
    clearance: Clearance,
    pane: Pane,
    placements: Placements,
    sizes: Sizes,
    tones: Tones,
    shapes: Shapes,
    states: States,
    links: Links,
    controlled: Controlled,
    custom: Custom,
    defaults: Defaults,
  }) as never;

const meta: Meta = {
  title: 'Components/Fab',
  component: SlFab,
  decorators: [
    moduleMetadata({
      imports: [
        SlButton,
        SlFab,
        SlFabAction,
        SlFabActions,
        SlFabBackToTop,
        SlFabBadge,
        SlFabButton,
        SlFabDemo,
        SlFabGroup,
        SlFabIcon,
        SlFabLabel,
        SlGlyph,
        SlIcon,
        SlStack,
        SlTabBar,
        SlTabBarIcon,
        SlTabBarItem,
        SlTabBarLabel,
        SlTabBarLink,
        SlTabBarList,
        SlText,
        SlToastRegion,
        SlVisuallyHidden,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Fab',
        description: 'The main action of a screen, floating in a corner over the content.',
        framework: 'Angular',
        ...ANGULAR_FAB_DOCS.fab,
        tokens: ANGULAR_FAB_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  parameters: scenario('basic'),
  render: () => draw(phone(ORDERS + single('plus', 'New order'))),
};

export const Tasks: Story = {
  parameters: scenario('tasks'),
  render: () =>
    draw(
      box(
        `${menu('', 'scrim', `(click)="demo.say(kind.label + ' created')"`)}
         <sl-toast-region attach="inline" />`,
        'tall',
      ),
    ),
};

export const Actions: Story = {
  parameters: scenario('actions'),
  render: () => draw(phone(ORDERS + menu('', 'scrim'))),
};

export const Directions: Story = {
  parameters: scenario('directions'),
  render: () => draw(phone(ORDERS + menu('', 'direction="start"'))),
};

export const HideOnScroll: Story = {
  parameters: scenario('hide-on-scroll'),
  render: () => draw(phone(ORDERS + single('plus', 'New alert', 'hideOnScroll'))),
};

export const Visible: Story = {
  parameters: scenario('visible'),
  render: () =>
    draw(
      phone(
        `<div class="slotted-demo-page">
          <button slButton (click)="selecting = !selecting">
            {{ selecting ? 'Done' : 'Select' }}
          </button>
        </div>${ORDERS}${single('pencil', 'Write', '[visible]="!selecting"')}`,
      ),
    ),
};

export const Swap: Story = {
  parameters: scenario('swap'),
  render: () =>
    draw(
      phone(
        `${ORDERS}
        <div slFab position="sticky">
          <button slFabButton>
            <span slFabIcon>
              <span slIcon><svg slGlyph [name]="screens[screen].mark"></svg></span>
            </span>
            <span slFabLabel>{{ screens[screen].action }}</span>
          </button>
        </div>
        <nav slTabBar aria-label="Northwind" [value]="screens[screen].value">
          <ul slTabBarList>
            @for (item of screens; track item.value) {
              <li slTabBarItem [value]="item.value">
                <button slTabBarLink type="button" (click)="screen = $index">
                  <span slTabBarIcon>
                    <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
                  </span>
                  <span slTabBarLabel>{{ item.label }}</span>
                </button>
              </li>
            }
          </ul>
        </nav>`,
      ),
    ),
};

export const Progress: Story = {
  parameters: scenario('progress'),
  render: () =>
    draw(
      phone(
        ORDERS +
          single(
            'upload',
            'Upload a photo',
            '',
            '[progress]="demo.progress()" (click)="demo.upload()"',
          ),
      ),
    ),
};

export const Loading: Story = {
  parameters: scenario('loading'),
  render: () =>
    draw(
      phone(
        ORDERS +
          single('rotate-cw', 'Refresh', '', '[loading]="demo.loading()" (click)="demo.refresh()"'),
      ),
    ),
};

export const WithBadge: Story = {
  parameters: scenario('badge'),
  render: () =>
    draw(
      phone(
        `<div class="slotted-demo-page">
          <button slButton (click)="count = count + 1">Add a product</button>
        </div>
        <div slFab position="sticky" [extended]="false">
          <button slFabButton (click)="count = 0">
            ${mark('inbox', 'Review order')}
            <span slFabBadge [count]="count"><span slVisuallyHidden>items</span></span>
          </button>
        </div>`,
      ),
    ),
};

export const Shortcut: Story = {
  parameters: scenario('shortcut'),
  render: () =>
    draw(phone(ORDERS + single('pencil', 'Compose', '[extended]="false"', 'shortcut="c"'))),
};

export const Movable: Story = {
  parameters: scenario('movable'),
  render: () =>
    draw(phone(ORDERS + single('mic', 'Talk to dispatch', 'movable [extended]="false"'))),
};

export const BackToTop: Story = {
  parameters: scenario('back-to-top'),
  render: () =>
    draw(
      phone(
        `${ORDERS}
        <div slFab position="sticky">
          <button slFabBackToTop></button>
          <button slFabButton>${mark('download', 'Export')}</button>
        </div>`,
      ),
    ),
};

export const Group: Story = {
  parameters: scenario('group'),
  render: () =>
    draw(
      phone(
        `${ORDERS}
        <div slFab position="sticky" shape="rounded" tone="surface">
          <div slFabGroup aria-label="Help">
            <button slFabButton>${mark('circle-question', 'Guide')}</button>
            <button slFabButton>${mark('play', 'Tour')}</button>
          </div>
        </div>`,
      ),
    ),
};

export const WithToast: Story = {
  parameters: scenario('toast'),
  render: () =>
    draw(
      box(
        `${single('check', 'Finish', '', `(click)="demo.say('Task finished')"`)}
         <sl-toast-region attach="inline" />`,
        'tall',
      ),
    ),
};

export const Clearance: Story = {
  parameters: scenario('clearance'),
  render: () =>
    draw(
      phone(
        `<div class="slotted-demo-page">
          <p slText>The button takes {{ demo.clearance() }} pixels at the end of this list.</p>
        </div>${ORDERS}${single('plus', 'Add a line')}`,
      ),
    ),
};

export const Pane: Story = {
  parameters: scenario('pane'),
  render: () =>
    draw(`<div class="slotted-demo-grid" data-columns="2">
      ${phone(ORDERS + single('pencil', 'Write'))}
      <div class="slotted-demo-page"><p slText>The detail keeps its own corner.</p></div>
    </div>`),
};

export const Placements: Story = {
  parameters: scenario('placements'),
  render: () =>
    draw(
      box(
        `@for (placement of placements; track placement) {
          <div slFab position="sticky" tone="surface" [extended]="false" [placement]="placement">
            <button slFabButton>
              <span slFabIcon><span slIcon><svg slGlyph name="plus"></svg></span></span>
              <span slFabLabel>{{ placement }}</span>
            </button>
          </div>
        }`,
        'tall',
      ),
    ),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () =>
    draw(stack(['sm', 'md', 'lg'].map((size) => single('plus', 'New order', `size="${size}"`)))),
};

export const Tones: Story = {
  parameters: scenario('tones'),
  render: () =>
    draw(
      stack(
        ['accent', 'secondary', 'surface'].map((tone) =>
          single('pencil', 'Compose', `tone="${tone}"`),
        ),
      ),
    ),
};

export const Shapes: Story = {
  parameters: scenario('shapes'),
  render: () =>
    draw(
      stack(
        ['full', 'rounded'].map((shape) => seenAndFolded('plus', 'New order', `shape="${shape}"`)),
      ),
    ),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () =>
    draw(
      stack(
        ['', 'loading', '[progress]="62"', 'disabled'].map((state) =>
          seenAndFolded('upload', 'Upload', '', state),
        ),
      ),
    ),
};

export const Links: Story = {
  parameters: scenario('links'),
  render: () =>
    draw(
      phone(
        `${ORDERS}
        <div slFab position="sticky">
          <a slFabButton href="#price-list">${mark('download', 'Price list')}</a>
        </div>`,
      ),
    ),
};

export const Controlled: Story = {
  parameters: scenario('controlled'),
  render: () =>
    draw(
      phone(
        `<div class="slotted-demo-page">
          <button slButton (click)="open = true">Receive a delivery</button>
          <p slText>Last change: {{ reason }}</p>
        </div>
        ${menu('openOnHover [(open)]="open" (openChangeRequest)="reason = $event.reason"')}`,
      ),
    ),
};

export const Custom: Story = {
  parameters: scenario('custom'),
  render: () => draw(box(single('pencil', 'Sketch', '[style]="brand"'))),
};

export const Defaults: Story = {
  parameters: scenario('defaults'),
  decorators: [
    moduleMetadata({ providers: [provideFabDefaults({ shape: 'rounded', tone: 'surface' })] }),
  ],
  render: () =>
    draw(stack([single('plus', 'New order'), single('pencil', 'Compose', 'tone="accent"')])),
};

function draw(template: string) {
  return { props: { ...DATA }, template };
}

/** The width of a phone, with a screen that scrolls in it. */
function phone(content: string) {
  return `<div slFabDemo #demo="slFabDemo" class="slotted-demo-measure">
    <div class="slotted-demo-viewport" data-layout="page" data-scroll data-size="tall" tabindex="0">
      ${content}
    </div>
  </div>`;
}

/** A box that stands in for the screen: the button and a toast hold its edges. */
function box(content: string, size: 'layer' | 'tall' = 'layer') {
  return `<div slFabDemo #demo="slFabDemo" class="slotted-demo-measure">
    <div class="slotted-demo-viewport" data-layout="page" data-size="${size}">${content}</div>
  </div>`;
}

function stack(contents: readonly string[]) {
  return `<div slStack [gap]="6">${contents.map((content) => box(content)).join('')}</div>`;
}

function mark(glyph: string, label: string) {
  return `<span slFabIcon><span slIcon><svg slGlyph name="${glyph}"></svg></span></span>
    <span slFabLabel>${label}</span>`;
}

function single(glyph: string, label: string, attributes = '', button = '') {
  return `<div slFab position="sticky" ${attributes}>
    <button slFabButton ${button}>${mark(glyph, label)}</button>
  </div>`;
}

function seenAndFolded(glyph: string, label: string, attributes: string, button = '') {
  return (
    single(glyph, label, attributes, button) +
    single(glyph, label, `${attributes} placement="bottom-start" [extended]="false"`, button)
  );
}

function menu(attributes: string, actions = '', action = '') {
  return `<div slFab position="sticky" ${attributes}>
    <button slFabButton>${mark('plus', 'Create')}</button>
    <div slFabActions ${actions}>
      @for (kind of kinds; track kind.label) {
        <button slFabAction ${action}>
          <span slFabIcon><span slIcon><svg slGlyph [name]="kind.glyph"></svg></span></span>
          <span slFabLabel>{{ kind.label }}</span>
        </button>
      }
    </div>
  </div>`;
}
