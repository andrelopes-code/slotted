import { useState } from 'react';

import type { GridColumn, GridQuery } from '@slotted/core/grid';
import { DataList } from '@slotted/react/data-list';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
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

const EMPTY_QUERY: GridQuery = { sort: [], filter: null, search: '', page: null, group: [] };

export default function DataListQueryExample() {
  const [query, setQuery] = useState<GridQuery>(EMPTY_QUERY);
  const [first] = query.sort;

  return (
    <Stack gap={3}>
      <Field>
        <FieldLabel>Search accounts</FieldLabel>
        <TextField
          onValueChange={(search) => setQuery({ ...query, search })}
          value={query.search}
        />
      </Field>
      <DataList
        columns={COLUMNS}
        label="Accounts"
        onQueryChange={setQuery}
        query={query}
        rowKey="id"
        rows={ACCOUNTS}
        subtitle="email"
        trailing="balance"
      />

      <Text size="sm" tone="muted">
        Sort: {first ? `${first.column}, ${first.direction}` : 'none'}
      </Text>
    </Stack>
  );
}
