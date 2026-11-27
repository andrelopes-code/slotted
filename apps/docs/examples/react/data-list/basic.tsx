import type { ReactNode } from 'react';

import type { GridColumn } from '@slotted/core/grid';
import { Avatar } from '@slotted/react/avatar';
import { Badge } from '@slotted/react/badge';
import { Button } from '@slotted/react/button';
import { DataList } from '@slotted/react/data-list';
import type { DataListCellContext } from '@slotted/react/data-list';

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

const TONE: Record<string, 'secondary' | 'success' | 'warning'> = {
  Active: 'success',
  Closed: 'secondary',
  'On hold': 'warning',
};

const ACTIONS: GridColumn<Account> = { id: 'actions', label: 'Actions', kind: 'actions' };

export default function DataListBasicExample() {
  return (
    <DataList
      columns={[...COLUMNS, ACTIONS]}
      label="Accounts"
      renderCell={cell}
      renderMedia={(account) => <Avatar name={account.name} size="sm" />}
      rowKey="id"
      rows={ACCOUNTS.slice(0, 4)}
      subtitle="email"
      trailing="balance"
    />
  );
}

function cell({ column, row }: DataListCellContext<Account>): ReactNode {
  if (column.id === 'status') {
    return (
      <Badge size="sm" tone={TONE[row.status]} variant="soft">
        {row.status}
      </Badge>
    );
  }

  if (column.id === 'actions') {
    return (
      <Button aria-label={`Statement for ${row.name}`} size="sm" tone="secondary" variant="outline">
        Statement
      </Button>
    );
  }

  return undefined;
}
