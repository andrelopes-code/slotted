import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import {
  TabBar,
  TabBarDefaultsProvider,
  TabBarIcon,
  TabBarItem,
  TabBarLabel,
} from '@slotted/react/tab-bar';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

export default function TabBarDefaultsExample() {
  return (
    <TabBarDefaultsProvider position="static" size="lg" variant="floating">
      <TabBar aria-label="Northwind" defaultValue="orders">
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
    </TabBarDefaultsProvider>
  );
}
