import { useState } from 'react';

import { IconButton } from '@slotted/react/button';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { DetailPanel, DetailPanelBody, DetailPanelSection } from '@slotted/react/detail-panel';
import { Glyph } from '@slotted/react/icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderNavigation,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

const ORDERS = [
  {
    id: 'SO-2026-01841',
    customer: 'Harbor Street Grocers',
    status: 'Shipped',
    tone: 'success',
    total: '$1,960.00',
    owner: 'Daniel Costa',
  },
  {
    id: 'SO-2026-01842',
    customer: 'Meridian Controls Group',
    status: 'Awaiting payment',
    tone: 'warning',
    total: '$4,280.00',
    owner: 'Marta Silva',
  },
  {
    id: 'SO-2026-01843',
    customer: 'Kestrel Freight',
    status: 'Disputed',
    tone: 'danger',
    total: '$7,315.50',
    owner: 'Priya Nair',
  },
] as const;

export default function DetailPanelNavigationExample() {
  const [index, setIndex] = useState(1);
  const order = ORDERS[index] ?? ORDERS[0];
  const fields = [
    { term: 'Customer', value: order.customer },
    { term: 'Account owner', value: order.owner },
    { term: 'Total', value: order.total },
  ];

  return (
    <DetailPanel recordKey={order.id}>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Sales order {order.id}</PageHeaderHeading>
              <PageHeaderMarks>
                <Tag tone={order.tone}>{order.status}</Tag>
              </PageHeaderMarks>
              <PageHeaderSubheading>{order.customer}</PageHeaderSubheading>
            </PageHeaderTitle>
            <PageHeaderNavigation>
              <IconButton
                aria-label="Previous order"
                disabled={index === 0}
                onClick={() => setIndex(index - 1)}
                variant="ghost"
              >
                <Glyph name="chevron-left" />
              </IconButton>
              <IconButton
                aria-label="Next order"
                disabled={index === ORDERS.length - 1}
                onClick={() => setIndex(index + 1)}
                variant="ghost"
              >
                <Glyph name="chevron-right" />
              </IconButton>
            </PageHeaderNavigation>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
      <DetailPanelBody
        aside={
          <DescriptionList>
            {fields.map((field) => (
              <DescriptionListItem key={field.term}>
                <DescriptionListTerm>{field.term}</DescriptionListTerm>
                <DescriptionListDescription>{field.value}</DescriptionListDescription>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        }
      >
        <DetailPanelSection label="Payments" name="payments">
          <Text size="sm">
            {order.status}. Total {order.total}, net 30.
          </Text>
        </DetailPanelSection>
      </DetailPanelBody>
    </DetailPanel>
  );
}
