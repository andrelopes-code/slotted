import { useState } from 'react';

import type { GridColumn } from '@slotted/core/grid';
import { Button } from '@slotted/react/button';
import { DataList } from '@slotted/react/data-list';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

interface Account {
  id: string;
  name: string;
  email: string;
  balance: number;
  status: string;
  owner: string | null;
  region: string;
}

const ACCOUNTS: Account[] = [
  {
    id: 'acme',
    name: 'Acme Logistics',
    email: 'ops@acme.example',
    balance: 12480,
    status: 'Active',
    owner: 'Marta Silva',
    region: 'Lisbon',
  },
  {
    id: 'borealis',
    name: 'Borealis Foods',
    email: 'buying@borealis.example',
    balance: 3902.15,
    status: 'On hold',
    owner: null,
    region: 'Porto',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Studio',
    email: 'hello@cobalt.example',
    balance: 48120.4,
    status: 'Active',
    owner: 'John Reed',
    region: 'Madrid',
  },
  {
    id: 'dunmore',
    name: 'Dunmore Freight',
    email: 'accounts@dunmore.example',
    balance: 0,
    status: 'Closed',
    owner: 'Rui Neves',
    region: 'Seville',
  },
  {
    id: 'star',
    name: 'Star Pharma',
    email: 'purchasing@star.example',
    balance: 27650.9,
    status: 'Active',
    owner: 'Ana Costa',
    region: 'Lisbon',
  },
  {
    id: 'tailspin',
    name: 'Tailspin Market',
    email: 'orders@tailspin.example',
    balance: 860.5,
    status: 'On hold',
    owner: 'Marta Silva',
    region: 'Porto',
  },
];

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const COLUMNS: GridColumn<Account>[] = [
  { id: 'name', label: 'Account', rowHeader: true },
  { id: 'email', label: 'Email' },
  {
    id: 'balance',
    label: 'Balance',
    kind: 'number',
    format: (value) => USD.format(value as number),
  },
  { id: 'status', label: 'Status', priority: 1 },
  { id: 'owner', label: 'Owner', priority: 2 },
  { id: 'region', label: 'Region', priority: 3 },
];

export default function DataListLoadingExample() {
  const [refreshing, setRefreshing] = useState(false);

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2500);
  }

  return (
    <Stack gap={4}>
      <Text size="sm" tone="muted">
        First load, no rows yet
      </Text>
      <DataList
        columns={COLUMNS}
        label="Accounts, first load"
        loading
        rowKey="id"
        rows={[]}
        skeletonRows={3}
        subtitle="email"
        trailing="balance"
      />

      <Text size="sm" tone="muted">
        Refresh over the rows shown
      </Text>
      <DataList
        columns={COLUMNS.slice(0, 3)}
        label="Accounts, refresh"
        loading={refreshing}
        rowKey="id"
        rows={ACCOUNTS.slice(0, 3)}
        subtitle="email"
        trailing="balance"
      />
      <Inline>
        <Button
          disabled={refreshing}
          size="sm"
          tone="secondary"
          variant="outline"
          onClick={handleRefresh}
        >
          Refresh
        </Button>
      </Inline>
    </Stack>
  );
}
