import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

import { AppShell, AppShellBanner, AppShellBrand, AppShellMain } from '../app-shell';
import { Field, FieldLabel } from '../field';
import { Glyph, Icon } from '../icon';
import type { GlyphName } from '../icon';
import { Stack } from '../stack';
import { TextField } from '../text-field';
import { Text } from '../typography';
import { VisuallyHidden } from '../visually-hidden';
import { TabBar } from './tab-bar';
import { TabBarDefaultsProvider } from './tab-bar-defaults';
import { REACT_TAB_BAR_DOCS, REACT_TAB_BAR_TOKENS } from './tab-bar.docs';
import { TabBarBadge, TabBarIcon, TabBarItem, TabBarLabel } from './tab-bar-item';
import { TabBarMore } from './tab-bar-more';
import type { TabBarProps } from './tab-bar.types';

interface Destination {
  value: string;
  label: string;
  glyph: GlyphName;
}

const DESTINATIONS: Destination[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const OTHERS: Destination[] = [
  { value: 'returns', label: 'Returns', glyph: 'rotate-ccw' },
  { value: 'reports', label: 'Reports', glyph: 'file-spreadsheet' },
];
const ORDERS = Array.from({ length: 24 }, (_, index) => `NW-${20418 + index * 13}`);

const HOUSE = 'M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z';

const BRAND = {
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
} as CSSProperties;

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_TAB_BAR_DOCS.tabBar.scenes, {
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

const meta = {
  title: 'Components/Tab Bar',
  component: TabBar,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Tab Bar',
        description: 'The three to five destinations of an application, at the bottom of a phone.',
        framework: 'React',
        ...REACT_TAB_BAR_DOCS.tabBar,
        tokens: REACT_TAB_BAR_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  parameters: scenario('basic'),
  render: () => (
    <Phone>
      <Orders />
      <Bar />
    </Phone>
  ),
};

export const More: Story = {
  parameters: scenario('more'),
  render: () => (
    <Phone>
      <Orders />
      <Bar>
        <TabBarMore>{OTHERS.map(toItem)}</TabBarMore>
      </Bar>
    </Phone>
  ),
};

export const Badges: Story = {
  parameters: scenario('badges'),
  render: () => (
    <TabBar aria-label="Badges" defaultValue="messages" position="static">
      <TabBarItem href="#messages" value="messages">
        <Mark glyph="inbox" label="Messages" />
        <TabBarBadge count={4}>
          <VisuallyHidden>unread</VisuallyHidden>
        </TabBarBadge>
      </TabBarItem>
      <TabBarItem href="#orders" value="orders">
        <Mark glyph="file-text" label="Orders" />
        <TabBarBadge count={128}>
          <VisuallyHidden>to pack</VisuallyHidden>
        </TabBarBadge>
      </TabBarItem>
      <TabBarItem href="#alerts" value="alerts">
        <Mark glyph="bell" label="Alerts" />
        <TabBarBadge shape="dot">
          <VisuallyHidden>New alerts</VisuallyHidden>
        </TabBarBadge>
      </TabBarItem>
    </TabBar>
  ),
};

export const Keyboard: Story = {
  parameters: scenario('keyboard'),
  render: () => (
    <Phone>
      <div className="slotted-demo-page">
        <Field>
          <FieldLabel>Shipment</FieldLabel>
          <TextField defaultValue="SH-88213" />
        </Field>
      </div>
      <Orders />
      <Bar />
    </Phone>
  ),
};

export const HideOnScroll: Story = {
  parameters: scenario('hide-on-scroll'),
  render: () => (
    <Phone>
      <Orders />
      <Bar hideOnScroll material />
    </Phone>
  ),
};

export const Floating: Story = {
  parameters: scenario('floating'),
  render: () => (
    <Phone>
      <Orders />
      <Bar material variant="floating" />
    </Phone>
  ),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () => (
    <Stack gap={6}>
      <Bar aria-label="Size sm" position="static" size="sm" />
      <Bar aria-label="Size md" position="static" size="md" />
      <Bar aria-label="Size lg" position="static" size="lg" />
    </Stack>
  ),
};

export const Icons: Story = {
  parameters: scenario('icons'),
  render: () => (
    <TabBar aria-label="Icons" defaultValue="home" position="static">
      {['home', 'away'].map((value) => (
        <TabBarItem href={`#${value}`} key={value} value={value}>
          <TabBarIcon>
            <Icon data-when="rest">
              <House fill="none" />
            </Icon>
            <Icon data-when="current">
              <House fill="currentColor" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>{value === 'home' ? 'Home' : 'Away'}</TabBarLabel>
        </TabBarItem>
      ))}
    </TabBar>
  ),
};

export const Wide: Story = {
  parameters: scenario('wide'),
  render: () => (
    <Stack gap={6}>
      <Bar aria-label="Band" position="static" />
      <Bar aria-label="Floating" position="static" variant="floating" />
    </Stack>
  ),
};

export const Shell: Story = {
  parameters: scenario('shell'),
  render: () => (
    <div className="slotted-demo-measure">
      <div className="slotted-demo-viewport" data-fill="" data-size="tall">
        <AppShell>
          <AppShellBanner>
            <AppShellBrand>Northwind</AppShellBrand>
          </AppShellBanner>
          <AppShellMain>
            <Orders />
          </AppShellMain>
          <Bar />
        </AppShell>
      </div>
    </div>
  ),
};

export const Routed: Story = {
  parameters: scenario('routed'),
  render: function Render() {
    const [path, setPath] = useState('orders');

    return (
      <TabBar aria-label="Routed" position="static">
        {DESTINATIONS.map(({ value, label, glyph }) => (
          <TabBarItem
            key={value}
            render={({ ref: _ref, ...props }) => (
              <a
                {...props}
                aria-current={path === value ? 'page' : undefined}
                href={`#${value}`}
                onClick={() => setPath(value)}
              />
            )}
          >
            <Mark glyph={glyph} label={label} />
          </TabBarItem>
        ))}
      </TabBar>
    );
  },
};

export const States: Story = {
  parameters: scenario('states'),
  render: () => (
    <TabBar aria-label="Offline" defaultValue="orders" position="static">
      {DESTINATIONS.map(({ value, label, glyph }) => (
        <TabBarItem disabled={value === 'alerts'} href={`#${value}`} key={value} value={value}>
          <Mark glyph={glyph} label={label} />
        </TabBarItem>
      ))}
    </TabBar>
  ),
};

export const Custom: Story = {
  parameters: scenario('custom'),
  render: () => <Bar position="static" style={BRAND} />,
};

export const Defaults: Story = {
  parameters: scenario('defaults'),
  render: () => (
    <TabBarDefaultsProvider position="static" size="lg" variant="floating">
      <Bar />
    </TabBarDefaultsProvider>
  ),
};

/** The width of a phone, with a screen that scrolls in it. */
function Phone({ children }: { children: ReactNode }) {
  return (
    <div className="slotted-demo-measure">
      <div
        className="slotted-demo-viewport"
        data-layout="page"
        data-scroll=""
        data-size="tall"
        tabIndex={0}
      >
        {children}
      </div>
    </div>
  );
}

function Orders() {
  return (
    <div className="slotted-demo-page">
      {ORDERS.map((order) => (
        <Text key={order}>Order {order}</Text>
      ))}
    </div>
  );
}

function Bar({ children, ...props }: TabBarProps) {
  return (
    <TabBar aria-label="Northwind" defaultValue="orders" {...props}>
      {DESTINATIONS.map(toItem)}
      {children}
    </TabBar>
  );
}

function toItem({ value, label, glyph }: Destination) {
  return (
    <TabBarItem href={`#${value}`} key={value} value={value}>
      <Mark glyph={glyph} label={label} />
    </TabBarItem>
  );
}

function Mark({ glyph, label }: { glyph: GlyphName; label: string }) {
  return (
    <>
      <TabBarIcon>
        <Icon>
          <Glyph name={glyph} />
        </Icon>
      </TabBarIcon>
      <TabBarLabel>{label}</TabBarLabel>
    </>
  );
}

function House({ fill }: { fill: string }) {
  return (
    <svg
      fill={fill}
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path d={HOUSE} />
    </svg>
  );
}
