import { createContext, useContext, useState } from 'react';

import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { Page, PageBody } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';
import type { TabBarLinkRootProps } from '@slotted/react/tab-bar';
import { Text } from '@slotted/react/typography';

const ROUTES: { to: string; label: string; glyph: GlyphName }[] = [
  { to: '/overview', label: 'Overview', glyph: 'trending-up' },
  { to: '/orders', label: 'Orders', glyph: 'inbox' },
  { to: '/deliveries', label: 'Deliveries', glyph: 'calendar' },
  { to: '/alerts', label: 'Alerts', glyph: 'bell' },
];

/* A page shorter than the screen is a column of its height: the bar ends it at the bottom edge. */
const COLUMN = { display: 'flex', flexDirection: 'column', minBlockSize: '100dvh' } as const;

/* What the router of the application gives: the path, and a link that writes aria-current. */
const RouterContext = createContext<{ path: string; navigate?: (to: string) => void }>({
  path: '/orders',
});

function RouterLink({ to, onClick, ref: _ref, ...props }: TabBarLinkRootProps & { to: string }) {
  const { path, navigate } = useContext(RouterContext);

  return (
    <a
      {...props}
      aria-current={path === to ? 'page' : undefined}
      href={to}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
        navigate?.(to);
      }}
    />
  );
}

export default function TabBarRouted() {
  const [path, setPath] = useState('/orders');

  return (
    <RouterContext value={{ path, navigate: setPath }}>
      <div style={COLUMN}>
        <Page ground="surface" landmark="none">
          <PageHeader>
            <PageHeaderTitleArea>
              <PageHeaderTitleRow>
                <PageHeaderTitle>
                  <PageHeaderHeading>
                    {ROUTES.find(({ to }) => to === path)?.label}
                  </PageHeaderHeading>
                </PageHeaderTitle>
              </PageHeaderTitleRow>
            </PageHeaderTitleArea>
          </PageHeader>

          <PageBody>
            <Text tone="muted">The address of this screen is {path}.</Text>
          </PageBody>
        </Page>

        <TabBar aria-label="Northwind">
          {ROUTES.map(({ to, label, glyph }) => (
            <TabBarItem key={to} render={(props) => <RouterLink {...props} to={to} />}>
              <TabBarIcon>
                <Icon>
                  <Glyph name={glyph} />
                </Icon>
              </TabBarIcon>
              <TabBarLabel>{label}</TabBarLabel>
            </TabBarItem>
          ))}
        </TabBar>
      </div>
    </RouterContext>
  );
}
