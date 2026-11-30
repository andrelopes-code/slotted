import { useState } from 'react';

import { Avatar } from '@slotted/react/avatar';
import { Button } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Page, PageBody } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import {
  TopNavigation,
  TopNavigationAccount,
  TopNavigationActions,
  TopNavigationBrand,
  TopNavigationCount,
  TopNavigationHome,
  TopNavigationMark,
  TopNavigationName,
  TopNavigationNotifications,
  TopNavigationSearch,
} from '@slotted/react/top-navigation';
import { Text } from '@slotted/react/typography';

export default function TopNavigationSearchExample() {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={0}>
      <Container size="measure">
        <TopNavigation onSearchOpenChange={setOpen} searchOpen={open}>
          <TopNavigationBrand>
            <TopNavigationHome href="#home">
              <TopNavigationMark>
                <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                  <rect
                    fill="var(--slotted-tone-accent-solid)"
                    height="18"
                    rx="5"
                    width="18"
                    x="3"
                    y="3"
                  />
                  <path
                    d="M7 15.5 12 7l5 8.5"
                    stroke="var(--slotted-tone-accent-on-solid)"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.2"
                  />
                </svg>
              </TopNavigationMark>
              <TopNavigationName>Northwind Traders</TopNavigationName>
            </TopNavigationHome>
          </TopNavigationBrand>
          <TopNavigationSearch>
            <TextField
              aria-label="Search"
              placeholder="Search orders, products, suppliers…"
              start={
                <Icon>
                  <Glyph name="search" />
                </Icon>
              }
              type="search"
              variant="subtle"
            />
          </TopNavigationSearch>
          <TopNavigationActions>
            <TopNavigationNotifications>
              <TopNavigationCount>3</TopNavigationCount>
            </TopNavigationNotifications>
            <TopNavigationAccount>
              <Avatar
                decorative
                name="Maria Chen"
                src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
                size="xs"
              />
            </TopNavigationAccount>
          </TopNavigationActions>
        </TopNavigation>
      </Container>
      <Page ground="surface" landmark="none">
        <PageBody>
          <Inline align="center" gap={3}>
            <Button
              onClick={() => {
                setOpen(true);
              }}
              tone="secondary"
              variant="outline"
            >
              Open the search
            </Button>
            <Text size="sm" tone="muted">
              Search {open ? 'open' : 'closed'}
            </Text>
          </Inline>
        </PageBody>
      </Page>
    </Stack>
  );
}
