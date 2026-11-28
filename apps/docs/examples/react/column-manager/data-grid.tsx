import type { GridColumn, GridColumnState, GridOutOfSpace } from '@slotted/core/grid';
import { normalizeColumnState } from '@slotted/core/grid';
import { ColumnManager, ColumnManagerTrigger } from '@slotted/react/column-manager';
import type { ColumnManagerHandle } from '@slotted/react/column-manager';
import { DataGrid } from '@slotted/react/data-grid';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { useRef, useState } from 'react';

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

const NO_ROOM_LOST: GridOutOfSpace = { popin: [], hidden: [] };

export default function ColumnManagerDataGridExample() {
  const manager = useRef<ColumnManagerHandle>(null);
  const [state, setState] = useState(() => normalizeColumnState({}, COLUMNS));
  const [outOfSpace, setOutOfSpace] = useState(NO_ROOM_LOST);

  function handleChange(next: GridColumnState) {
    setState(next);
  }

  function handleManage() {
    manager.current?.show();
  }

  return (
    <Stack gap={4}>
      <Inline>
        <ColumnManagerTrigger manager={manager}>Columns</ColumnManagerTrigger>
      </Inline>

      <DataGrid
        aria-label="Orders"
        columnState={state}
        columns={COLUMNS}
        height="16rem"
        onColumnStateChange={handleChange}
        onManageColumns={handleManage}
        onOutOfSpaceChange={setOutOfSpace}
        rowKey="id"
        rows={ROWS}
      />

      <ColumnManager
        columnState={state}
        columns={COLUMNS}
        onColumnStateChange={handleChange}
        outOfSpace={outOfSpace}
        ref={manager}
      />
    </Stack>
  );
}
