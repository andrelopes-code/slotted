import { Component, signal } from '@angular/core';
import type { GridColumn } from '@slotted/core/grid';
import { SlButton } from '@slotted/angular/button';
import { SlDataList } from '@slotted/angular/data-list';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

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

@Component({
  selector: 'app-data-list-loading',
  imports: [SlButton, SlDataList, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <p slText size="sm" tone="muted">First load, no rows yet</p>
      <sl-data-list
        loading
        label="Accounts, first load"
        rowKey="id"
        subtitle="email"
        trailing="balance"
        [columns]="columns"
        [rows]="none"
        [skeletonRows]="3"
      />

      <p slText size="sm" tone="muted">Refresh over the rows shown</p>
      <sl-data-list
        label="Accounts, refresh"
        rowKey="id"
        subtitle="email"
        trailing="balance"
        [columns]="shortColumns"
        [loading]="refreshing()"
        [rows]="accounts"
      />
      <div slInline>
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          [disabled]="refreshing()"
          (click)="refresh()"
        >
          Refresh
        </button>
      </div>
    </div>
  `,
})
export class DataListLoadingExample {
  protected readonly accounts = ACCOUNTS.slice(0, 3);
  protected readonly columns = COLUMNS;
  protected readonly none: Account[] = [];
  protected readonly refreshing = signal(false);
  protected readonly shortColumns = COLUMNS.slice(0, 3);

  protected refresh(): void {
    this.refreshing.set(true);
    setTimeout(() => this.refreshing.set(false), 2500);
  }
}
