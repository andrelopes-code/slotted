import { useState } from 'react';

import type { GridColumn, GridQuery } from '@slotted/core/grid';
import { DataList } from '@slotted/react/data-list';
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

const NO_MATCH: GridQuery = { sort: [], filter: null, search: 'zzz', page: null, group: [] };

export default function DataListEmptyExample() {
  const [failed, setFailed] = useState(true);

  return (
    <Stack gap={4}>
      <Text size="sm" tone="muted">
        No records yet
      </Text>
      <DataList columns={COLUMNS} label="New accounts" rowKey="id" rows={[]} />

      <Text size="sm" tone="muted">
        A search that matches nothing
      </Text>
      <DataList
        columns={COLUMNS}
        defaultQuery={NO_MATCH}
        label="Searched accounts"
        rowKey="id"
        rows={ACCOUNTS}
      />

      <Text size="sm" tone="muted">
        The request failed
      </Text>
      <DataList
        columns={COLUMNS}
        error={failed}
        label="Fetched accounts"
        onRetry={() => setFailed(false)}
        rowKey="id"
        rows={failed ? [] : ACCOUNTS.slice(0, 3)}
        subtitle="email"
        trailing="balance"
      />
    </Stack>
  );
}
