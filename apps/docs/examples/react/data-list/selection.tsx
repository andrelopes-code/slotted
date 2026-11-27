import { useState } from 'react';

import type { GridColumn } from '@slotted/core/grid';
import { Button } from '@slotted/react/button';
import { DataList } from '@slotted/react/data-list';
import type { DataListSelection } from '@slotted/react/data-list';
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

export default function DataListSelectionExample() {
  const [chosen, setChosen] = useState<DataListSelection>(['acme', 'star']);

  return (
    <Stack gap={4}>
      <Text size="sm" tone="muted">
        Multiple, controlled
      </Text>
      <DataList
        columns={COLUMNS.slice(0, 3)}
        label="Accounts to invoice"
        onValueChange={setChosen}
        rowKey="id"
        rows={ACCOUNTS.slice(0, 4)}
        selectionMode="multiple"
        subtitle="email"
        trailing="balance"
        value={chosen}
      />
      <Inline>
        <Button size="sm" tone="secondary" variant="outline" onClick={() => setChosen([])}>
          Clear selection
        </Button>
      </Inline>

      <Text size="sm" tone="muted">
        Single
      </Text>
      <DataList
        columns={COLUMNS.slice(0, 3)}
        label="Primary account"
        rowKey="id"
        rows={ACCOUNTS.slice(0, 3)}
        selectionMode="single"
        subtitle="email"
        trailing="balance"
      />
    </Stack>
  );
}
