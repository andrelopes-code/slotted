import { useId, useState } from 'react';

import { Avatar } from '@slotted/react/avatar';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '@slotted/react/breadcrumb';
import { Button, IconButton } from '@slotted/react/button';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Glyph } from '@slotted/react/icon';
import { MenuItem } from '@slotted/react/menu';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderArea,
  PageHeaderBack,
  PageHeaderBreadcrumbs,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderFigure,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderNav,
  PageHeaderNavigation,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTabs,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
  PageHeaderVisual,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Tab, TabList, Tabs } from '@slotted/react/tabs';
import { Text } from '@slotted/react/typography';
import { Tag } from '@slotted/react/tag';
import { Toolbar, ToolbarItem, ToolbarOverflow } from '@slotted/react/toolbar';

const SECTIONS: Record<string, string> = {
  summary: 'Approved by finance on September 8, 2026.',
  items: '36 items across 4 tire models.',
  history: 'Created by Marina Duarte on September 7, 2026.',
};

export default function PageHeaderAnatomy() {
  const sectionId = useId();
  const [tab, setTab] = useState('items');

  return (
    <Stack gap={4}>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderNav>
            <PageHeaderBack href="#">Purchase orders</PageHeaderBack>
            <PageHeaderBreadcrumbs>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Purchasing</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Orders</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbItem>
                    <BreadcrumbPage>PO-2026-004521</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </PageHeaderBreadcrumbs>
          </PageHeaderNav>
          <PageHeaderTitleRow>
            <PageHeaderVisual>
              <Avatar name="Aurora Logistics" shape="square" size="lg" tone="accent" />
            </PageHeaderVisual>
            <PageHeaderTitle>
              <PageHeaderHeading>Purchase order PO-2026-004521</PageHeaderHeading>
              <PageHeaderMarks>
                <Tag tone="warning">Under review</Tag>
              </PageHeaderMarks>
              <PageHeaderSubheading>Aurora Logistics LLC</PageHeaderSubheading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <Toolbar aria-label="Order actions" overflow="menu">
                <ToolbarItem counterpart={<MenuItem>Reject</MenuItem>}>
                  <Button variant="outline">Reject</Button>
                </ToolbarItem>
                <ToolbarItem>
                  <Button tone="accent">Approve</Button>
                </ToolbarItem>
                <ToolbarOverflow />
              </Toolbar>
            </PageHeaderActions>
            <PageHeaderNavigation>
              <IconButton aria-label="Previous order" variant="ghost">
                <Glyph name="chevron-left" />
              </IconButton>
              <IconButton aria-label="Next order" variant="ghost">
                <Glyph name="chevron-right" />
              </IconButton>
            </PageHeaderNavigation>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
        <PageHeaderArea>
          <PageHeaderFigure>
            <Avatar name="Radial tire 22.5" shape="square" size="xl" tone="secondary" />
          </PageHeaderFigure>
          <PageHeaderContent>
            <PageHeaderDescription>
              Replenishment of 22.5-inch radial tires for the Tacoma fleet. Delivery is expected on
              September 24, 2026.
            </PageHeaderDescription>
            <DescriptionList>
              <DescriptionListItem>
                <DescriptionListTerm>Total</DescriptionListTerm>
                <DescriptionListDescription>$148,320.00</DescriptionListDescription>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Items</DescriptionListTerm>
                <DescriptionListDescription>36</DescriptionListDescription>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Buyer</DescriptionListTerm>
                <DescriptionListDescription>Marina Duarte</DescriptionListDescription>
              </DescriptionListItem>
            </DescriptionList>
          </PageHeaderContent>
        </PageHeaderArea>
        <PageHeaderControls>
          <PageHeaderToggle />
          <PageHeaderPin />
        </PageHeaderControls>
        <PageHeaderTabs>
          <Tabs onValueChange={setTab} value={tab}>
            <TabList aria-label="Order sections">
              <Tab controls={sectionId} value="summary">
                Summary
              </Tab>
              <Tab controls={sectionId} value="items">
                Items
              </Tab>
              <Tab controls={sectionId} value="history">
                History
              </Tab>
            </TabList>
          </Tabs>
        </PageHeaderTabs>
      </PageHeader>
      <Text id={sectionId} size="sm">
        {SECTIONS[tab]}
      </Text>
    </Stack>
  );
}
