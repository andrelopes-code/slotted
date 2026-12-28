import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';
import type { TabBarSize } from '@slotted/react/tab-bar';

const SIZES: TabBarSize[] = ['sm', 'md', 'lg'];
const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

export default function TabBarSizes() {
  return (
    <Stack gap={8}>
      {SIZES.map((size) => (
        <TabBar
          aria-label={`Size ${size}`}
          defaultValue="orders"
          key={size}
          position="static"
          size={size}
        >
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
      ))}
    </Stack>
  );
}
