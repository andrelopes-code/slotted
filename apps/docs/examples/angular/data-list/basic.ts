import { Component } from '@angular/core';
import type { GridColumn } from '@slotted/core/grid';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlBadge } from '@slotted/angular/badge';
import { SlButton } from '@slotted/angular/button';
import {
  SlDataList,
  SlDataListCellTemplate,
  SlDataListMediaTemplate,
} from '@slotted/angular/data-list';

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

@Component({
  selector: 'app-data-list-basic',
  imports: [
    SlAvatar,
    SlBadge,
    SlButton,
    SlDataList,
    SlDataListCellTemplate,
    SlDataListMediaTemplate,
  ],
  template: `
    <sl-data-list
      label="Accounts"
      rowKey="id"
      subtitle="email"
      trailing="balance"
      [columns]="columns"
      [rows]="accounts"
    >
      <ng-template slDataListMedia let-account>
        <span slAvatar size="sm" [name]="account.name"></span>
      </ng-template>
      <ng-template slDataListCell="status" let-row="row">
        <span slBadge size="sm" variant="soft" [tone]="tone[row.status]">{{ row.status }}</span>
      </ng-template>
      <ng-template slDataListCell="actions" let-row="row">
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          [attr.aria-label]="'Statement for ' + row.name"
        >
          Statement
        </button>
      </ng-template>
    </sl-data-list>
  `,
})
export class DataListBasicExample {
  protected readonly accounts = ACCOUNTS.slice(0, 4);
  protected readonly columns = [...COLUMNS, ACTIONS];
  protected readonly tone = TONE;
}
