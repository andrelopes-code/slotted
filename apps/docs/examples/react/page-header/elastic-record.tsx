import { useId, useState } from 'react';

import { Container } from '@slotted/react/container';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderArea,
  PageHeaderBack,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderNav,
  PageHeaderSubheading,
  PageHeaderTabs,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
} from '@slotted/react/page-header';
import { Tab, TabList, Tabs } from '@slotted/react/tabs';

const INVOICES = Array.from({ length: 30 }, (_, index) => ({
  id: `INV-${20877 + index * 3}`,
  amount: `$${(1240 + ((index * 731) % 4200)).toLocaleString('en-US')}.00`,
}));

export default function PageHeaderElasticRecord() {
  const sectionId = useId();
  const [tab, setTab] = useState('invoices');

  return (
    <div>
      <PageHeader elastic material>
        <PageHeaderTitleArea>
          <PageHeaderNav>
            <PageHeaderBack href="#">Customers</PageHeaderBack>
          </PageHeaderNav>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Harbor &amp; Pine</PageHeaderHeading>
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
      <Container>
        <List aria-label="Invoices" id={sectionId} inset variant="ruled">
          {INVOICES.map((invoice) => (
            <ListItem key={invoice.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{invoice.id}</ListItemLabel>
                </ListItemBody>
                <ListItemEnd>{invoice.amount}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>
    </div>
  );
}
