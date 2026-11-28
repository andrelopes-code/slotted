import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlColumnManager, SlColumnManagerTrigger } from '@slotted/angular/column-manager';
import { SlDataGrid } from '@slotted/angular/data-grid';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import type { GridColumn } from '@slotted/core/grid';
import { normalizeColumnState } from '@slotted/core/grid';

interface Order {
  id: string;
  number: string;
  customer: string;
  status: string;
  total: number;
  due: string;
  owner: string;
}

const ROWS: Order[] = [
  {
    id: 'o1',
    number: 'SO-2026-01842',
    customer: 'Northwind Fabrication',
    status: 'Partial',
    total: 12480,
    due: '2026-09-24',
    owner: 'Marta Silva',
  },
  {
    id: 'o2',
    number: 'SO-2026-01843',
    customer: 'Helios Automation',
    status: 'Approval',
    total: 4120,
    due: '2026-09-26',
    owner: 'Daniel Okafor',
  },
  {
    id: 'o3',
    number: 'SO-2026-01844',
    customer: 'Pacific Rail Supply',
    status: 'Shipped',
    total: 31900,
    due: '2026-09-19',
    owner: 'Ana Ribeiro',
  },
  {
    id: 'o4',
    number: 'SO-2026-01845',
    customer: 'Tannery Row Leather',
    status: 'Draft',
    total: 860,
    due: '2026-10-02',
    owner: 'Marta Silva',
  },
  {
    id: 'o5',
    number: 'SO-2026-01846',
    customer: 'Lumen Optics',
    status: 'Delivered',
    total: 15230,
    due: '2026-09-12',
    owner: 'Kenji Mori',
  },
];

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const COLUMNS: GridColumn<Order>[] = [
  {
    id: 'number',
    label: 'Order',
    accessor: 'number',
    hideable: false,
    rowHeader: true,
    width: 140,
  },
  { id: 'customer', label: 'Customer', accessor: 'customer', width: 190 },
  { id: 'status', label: 'Status', accessor: 'status', width: 110 },
  {
    id: 'total',
    label: 'Total',
    accessor: 'total',
    kind: 'number',
    width: 110,
    format: (value) => (typeof value === 'number' ? USD.format(value) : ''),
  },
  { id: 'due', label: 'Due date', accessor: 'due', width: 120 },
  { id: 'owner', label: 'Owner', accessor: 'owner', width: 140 },
];

@Component({
  selector: 'app-column-manager-data-grid',
  imports: [SlButton, SlColumnManager, SlColumnManagerTrigger, SlDataGrid, SlInline, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slInline>
        <button
          slButton
          tone="secondary"
          variant="outline"
          slColumnManagerTrigger
          [slColumnManagerTriggerFor]="manager"
          type="button"
        >
          Columns
        </button>
      </div>

      <sl-data-grid
        #grid="slDataGrid"
        aria-label="Orders"
        height="16rem"
        manageable
        rowKey="id"
        [columns]="columns"
        [rows]="rows"
        [columnState]="state()"
        (columnStateChangeRequest)="state.set($event.value)"
        (manageColumns)="manager.show()"
      />

      <sl-column-manager
        #manager="slColumnManager"
        [columns]="columns"
        [outOfSpace]="grid.outOfSpace()"
        [columnState]="state()"
        (columnStateChangeRequest)="state.set($event.value)"
      />
    </div>
  `,
})
export class ColumnManagerDataGridExample {
  readonly rows = ROWS;
  readonly columns = COLUMNS as GridColumn<never>[];
  readonly state = signal(normalizeColumnState({}, COLUMNS));
}
