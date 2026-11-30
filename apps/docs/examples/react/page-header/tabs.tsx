import { useId, useState } from 'react';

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
import { Tab, TabList, Tabs } from '@slotted/react/tabs';
import { Text } from '@slotted/react/typography';

const SECTIONS: Record<string, string> = {
  orders: '12 open orders, $14,380.00 in total.',
  invoices: 'INV-20877 and INV-20902 are past due: $2,146.50.',
  payments: 'Last payment: $3,200.00 on September 30, 2026.',
};

export default function PageHeaderTabsExample() {
  const sectionId = useId();
  const [tab, setTab] = useState('invoices');

  return (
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
          <Tabs onValueChange={setTab} value={tab}>
            <TabList aria-label="Customer sections">
              <Tab controls={sectionId} value="orders">
                Orders
              </Tab>
              <Tab controls={sectionId} value="invoices">
                Invoices
              </Tab>
              <Tab controls={sectionId} value="payments">
                Payments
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
