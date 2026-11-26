import { useState } from 'react';

import {
  PageHeader,
  PageHeaderArea,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTabs,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Tab, TabList, TabPanel, Tabs } from '@slotted/react/tabs';
import { Text } from '@slotted/react/typography';

export default function PageHeaderTabsExample() {
  const [tab, setTab] = useState('invoices');

  return (
    <Tabs onValueChange={setTab} value={tab}>
      <Stack gap={4}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Customer Harbor &amp; Pine</PageHeaderHeading>
                <PageHeaderSubheading>Account 20877 · Net 30</PageHeaderSubheading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
          <PageHeaderArea>
            <PageHeaderContent>
              <PageHeaderDescription>
                Wholesale customer since 2019, invoiced monthly with a 2% early-payment discount.
              </PageHeaderDescription>
            </PageHeaderContent>
          </PageHeaderArea>
          <PageHeaderControls>
            <PageHeaderToggle />
            <PageHeaderPin />
          </PageHeaderControls>
          <PageHeaderTabs>
            <TabList aria-label="Customer sections">
              <Tab value="orders">Orders</Tab>
              <Tab value="invoices">Invoices</Tab>
              <Tab value="payments">Payments</Tab>
            </TabList>
          </PageHeaderTabs>
        </PageHeader>
        <TabPanel value="orders">
          <Text size="sm">12 open orders, $14,380.00 in total.</Text>
        </TabPanel>
        <TabPanel value="invoices">
          <Text size="sm">INV-20877 and INV-20902 are past due: $2,146.50.</Text>
        </TabPanel>
        <TabPanel value="payments">
          <Text size="sm">Last payment: $3,200.00 on September 30, 2026.</Text>
        </TabPanel>
      </Stack>
    </Tabs>
  );
}
