import {
  emptyGridView,
  serializeGridView,
  serializeSavedViews,
  type GridColumn,
  type GridView,
  type GridViewStorage,
  type SavedViewsState,
} from '@slotted/core/grid';
import { DataGrid, usePersistedGridView } from '@slotted/react/data-grid';
import { SavedViews, usePersistedSavedViews } from '@slotted/react/saved-views';
import { Stack } from '@slotted/react/stack';
import { useState } from 'react';

const builtIn: GridView = {
  ...emptyGridView(),
  query: { ...emptyGridView().query, sort: [{ column: 'id', direction: 'ascending' }] },
};

const late: GridView = {
  ...builtIn,
  query: { ...builtIn.query, search: 'Late', sort: [{ column: 'due', direction: 'ascending' }] },
};

const midwest: GridView = {
  ...builtIn,
  query: { ...builtIn.query, search: 'Midwest' },
};

const highValue: GridView = {
  ...builtIn,
  density: 'compact',
  query: { ...builtIn.query, sort: [{ column: 'total', direction: 'descending' }] },
};

const views: SavedViewsState = {
  views: [
    { id: 'late', name: 'Late orders', view: serializeGridView(late) },
    { id: 'midwest', name: 'Midwest accounts', view: serializeGridView(midwest) },
    { id: 'high', name: 'High value', view: serializeGridView(highValue) },
  ],
  defaultId: null,
  activeId: 'late',
};

interface Order {
  id: string;
  customer: string;
  region: string;
  status: string;
  total: number;
  due: string;
}

const orders: Order[] = [
  {
    id: 'SO-2026-01842',
    customer: 'Northwind Fabrication',
    region: 'Midwest',
    status: 'Late',
    total: 12480,
    due: '2026-09-15',
  },
  {
    id: 'SO-2026-01843',
    customer: 'Helios Automation GmbH',
    region: 'Europe',
    status: 'Open',
    total: 4120,
    due: '2026-09-28',
  },
  {
    id: 'SO-2026-01844',
    customer: 'Meridian Controls Group',
    region: 'Midwest',
    status: 'Open',
    total: 18900,
    due: '2026-10-02',
  },
  {
    id: 'SO-2026-01845',
    customer: 'Aurora Textiles',
    region: 'Northeast',
    status: 'Late',
    total: 2310,
    due: '2026-09-12',
  },
  {
    id: 'SO-2026-01846',
    customer: 'Columbus Tool & Die',
    region: 'Midwest',
    status: 'Shipped',
    total: 7640,
    due: '2026-09-20',
  },
  {
    id: 'SO-2026-01847',
    customer: 'Pacific Rim Logistics',
    region: 'West',
    status: 'Late',
    total: 31200,
    due: '2026-09-18',
  },
  {
    id: 'SO-2026-01848',
    customer: 'Blue Ridge Components',
    region: 'Southeast',
    status: 'Open',
    total: 960,
    due: '2026-10-06',
  },
  {
    id: 'SO-2026-01849',
    customer: 'Great Lakes Hydraulics',
    region: 'Midwest',
    status: 'Late',
    total: 15325,
    due: '2026-09-10',
  },
];

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const columns: GridColumn<Order>[] = [
  { id: 'id', label: 'Order', accessor: 'id', rowHeader: true, width: 150, sortable: true },
  { id: 'customer', label: 'Customer', accessor: 'customer', width: 220, sortable: true },
  { id: 'region', label: 'Region', accessor: 'region', width: 130, sortable: true },
  { id: 'status', label: 'Status', accessor: 'status', width: 110, sortable: true },
  {
    id: 'total',
    label: 'Total',
    accessor: 'total',
    numeric: true,
    width: 120,
    sortable: true,
    format: (value) => USD.format(value as number),
  },
  { id: 'due', label: 'Due', accessor: 'due', kind: 'date', width: 130, sortable: true },
];

export default function SavedViewsWithDataGrid() {
  const [storage] = useState<GridViewStorage>(() => {
    const held: Record<string, string> = {
      'orders:views': serializeSavedViews({ ...views, activeId: null, defaultId: 'late' }),
    };

    return {
      getItem: (key) => held[key] ?? null,
      setItem: (key, value) => {
        held[key] = value;
      },
      removeItem: (key) => {
        delete held[key];
      },
    };
  });
  const saved = usePersistedSavedViews({ key: 'orders:views', storage, columns });
  const opened = saved.openedDefault ?? builtIn;
  const grid = usePersistedGridView({
    key: 'orders:grid',
    columns,
    storage,
    defaultQuery: opened.query,
    defaultColumnState: opened.columns,
    defaultDensity: opened.density,
  });
  const current: GridView = { columns: grid.columnState, query: grid.query, density: grid.density };

  return (
    <Stack gap={4}>
      <SavedViews
        builtIn={builtIn}
        columns={columns}
        current={current}
        onStateChange={saved.onStateChange}
        onViewApply={(view) => grid.setView(view)}
        state={saved.state}
      />
      <DataGrid
        aria-label="Orders"
        columnState={grid.columnState}
        columns={columns}
        density={grid.density}
        height="22rem"
        onColumnStateChange={grid.onColumnStateChange}
        onQueryChange={grid.onQueryChange}
        query={grid.query}
        rowKey="id"
        rows={orders}
      />
    </Stack>
  );
}
