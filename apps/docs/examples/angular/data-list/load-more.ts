import { Component, computed, signal } from '@angular/core';
import type { GridColumn } from '@slotted/core/grid';
import { SlDataList } from '@slotted/angular/data-list';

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

const PAGE = 3;

@Component({
  selector: 'app-data-list-load-more',
  imports: [SlDataList],
  template: `
    <sl-data-list
      label="Accounts"
      rowKey="id"
      subtitle="email"
      trailing="balance"
      [columns]="columns"
      [hasMore]="shown() < total"
      [loading]="fetching()"
      [rows]="rows()"
      [totalCount]="total"
      (loadMore)="loadMore()"
    />
  `,
})
export class DataListLoadMoreExample {
  protected readonly columns = COLUMNS.slice(0, 3);
  protected readonly fetching = signal(false);
  protected readonly shown = signal(PAGE);
  protected readonly total = ACCOUNTS.length;
  protected readonly rows = computed(() => ACCOUNTS.slice(0, this.shown()));

  protected loadMore(): void {
    this.fetching.set(true);
    setTimeout(() => {
      this.shown.update((count) => count + PAGE);
      this.fetching.set(false);
    }, 1200);
  }
}
