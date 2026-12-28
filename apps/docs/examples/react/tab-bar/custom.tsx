import type { CSSProperties } from 'react';

import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

/* The page's ink as the ground, a taller bar, and a square mark around a larger icon. */
const STYLE = {
  '--slotted-tab-bar-background': 'var(--slotted-surface-inverse)',
  '--slotted-tab-bar-border-color': 'transparent',
  '--slotted-tab-bar-color': 'color-mix(in oklab, var(--slotted-text-inverse) 70%, transparent)',
  '--slotted-tab-bar-hover-color': 'var(--slotted-text-inverse)',
  '--slotted-tab-bar-hover-background':
    'color-mix(in oklab, var(--slotted-text-inverse) 12%, transparent)',
  '--slotted-tab-bar-current-color': 'var(--slotted-text-inverse)',
  '--slotted-tab-bar-current-background':
    'color-mix(in oklab, var(--slotted-text-inverse) 20%, transparent)',
  '--slotted-tab-bar-indicator-radius': 'var(--slotted-radius-md)',
  '--slotted-tab-bar-icon-size': '24px',
  '--slotted-tab-bar-min-block-size': '76px',
} as CSSProperties;

export default function TabBarCustom() {
  return (
    <TabBar aria-label="Northwind" defaultValue="orders" position="static" style={STYLE}>
      {DESTINATIONS.map(({ value, label, glyph }) => (
        <TabBarItem href={`#${value}`} key={value} value={value}>
          <TabBarIcon>
            <Icon>
              <Glyph name={glyph} />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>{label}</TabBarLabel>
        </TabBarItem>
      ))}
    </TabBar>
  );
}
