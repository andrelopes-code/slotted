import { useState } from 'react';

import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { MenuItem } from '@slotted/react/menu';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderNavigation,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Tag } from '@slotted/react/tag';
import { Toolbar, ToolbarItem, ToolbarOverflow } from '@slotted/react/toolbar';

const ORDERS = [
  { id: 'PO-2026-004519', supplier: 'Kiln & Co. Ceramics', status: 'Approved', tone: 'success' },
  {
    id: 'PO-2026-004520',
    supplier: 'Harbor & Pine Timber',
    status: 'Under review',
    tone: 'warning',
  },
  { id: 'PO-2026-004521', supplier: 'Aurora Logistics LLC', status: 'Rejected', tone: 'danger' },
  { id: 'PO-2026-004522', supplier: 'Atlas Freight', status: 'Draft', tone: 'secondary' },
] as const;

export default function PageHeaderActionsExample() {
  const [index, setIndex] = useState(1);
  const order = ORDERS[index] ?? ORDERS[0];

  return (
    <PageHeader>
      <PageHeaderTitleArea>
        <PageHeaderTitleRow>
          <PageHeaderTitle>
            <PageHeaderHeading>Purchase order {order.id}</PageHeaderHeading>
            <PageHeaderMarks>
              <Tag tone={order.tone}>{order.status}</Tag>
            </PageHeaderMarks>
            <PageHeaderSubheading>{order.supplier}</PageHeaderSubheading>
          </PageHeaderTitle>
          <PageHeaderActions>
            <Toolbar aria-label="Order actions" overflow="menu">
              <ToolbarItem counterpart={<MenuItem>Print</MenuItem>}>
                <Button variant="ghost">Print</Button>
              </ToolbarItem>
              <ToolbarItem counterpart={<MenuItem>Duplicate</MenuItem>}>
                <Button variant="ghost">Duplicate</Button>
              </ToolbarItem>
              <ToolbarItem counterpart={<MenuItem>Export</MenuItem>}>
                <Button variant="ghost">Export</Button>
              </ToolbarItem>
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
  );
}
