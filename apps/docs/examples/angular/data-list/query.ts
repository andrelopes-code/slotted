import { Component, computed, signal } from '@angular/core';
import type { GridColumn, GridQuery } from '@slotted/core/grid';
import { SlDataList } from '@slotted/angular/data-list';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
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

const EMPTY_QUERY: GridQuery = { sort: [], filter: null, search: '', page: null, group: [] };

@Component({
  selector: 'app-data-list-query',
  imports: [SlDataList, SlField, SlFieldLabel, SlStack, SlText, SlTextField, SlTextFieldInput],
  template: `
    <div slStack [gap]="3">
      <div slField>
        <label slFieldLabel>Search accounts</label>
        <div slTextField>
          <input slTextFieldInput [value]="query().search" (valueChange)="search($event.value)" />
        </div>
      </div>
      <sl-data-list
        label="Accounts"
        rowKey="id"
        subtitle="email"
        trailing="balance"
        [columns]="columns"
        [rows]="accounts"
        [(query)]="query"
      />

      <p slText size="sm" tone="muted">Sort: {{ sortLabel() }}</p>
    </div>
  `,
})
export class DataListQueryExample {
  protected readonly accounts = ACCOUNTS;
  protected readonly columns = COLUMNS;
  protected readonly query = signal<GridQuery>(EMPTY_QUERY);
  protected readonly sortLabel = computed(() => {
    const [first] = this.query().sort;

    return first ? `${first.column}, ${first.direction}` : 'none';
  });

  protected search(search: string): void {
    this.query.update((query) => ({ ...query, search }));
  }
}
