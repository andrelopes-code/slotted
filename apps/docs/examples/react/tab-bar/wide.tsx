import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { TabBar, TabBarBadge, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';
import type { TabBarVariant } from '@slotted/react/tab-bar';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const VARIANTS: TabBarVariant[] = ['band', 'floating'];
const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

export default function TabBarWide() {
  return (
    <Stack gap={8}>
      {VARIANTS.map((variant) => (
        <TabBar
          aria-label={`${variant} from 600 pixels`}
          defaultValue="orders"
          key={variant}
          position="static"
          variant={variant}
        >
          {DESTINATIONS.map(({ value, label, glyph }) => (
            <TabBarItem href={`#${value}`} key={value} value={value}>
              <TabBarIcon>
                <Icon>
                  <Glyph name={glyph} />
                </Icon>
              </TabBarIcon>
              <TabBarLabel>{label}</TabBarLabel>
              {value === 'deliveries' && (
                <TabBarBadge count={12}>
                  <VisuallyHidden>late</VisuallyHidden>
                </TabBarBadge>
              )}
            </TabBarItem>
          ))}
        </TabBar>
      ))}
    </Stack>
  );
}
