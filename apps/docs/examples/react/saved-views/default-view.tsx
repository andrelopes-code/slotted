import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
import { SavedViews } from '@slotted/react/saved-views';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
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

function opensOn(state: SavedViewsState): string {
  return state.views.find((view) => view.id === state.defaultId)?.name ?? 'Default';
}

export default function SavedViewsDefaultView() {
  const [current, setCurrent] = useState(late);
  const [opens, setOpens] = useState('High value');

  return (
    <Stack gap={4}>
      <SavedViews
        builtIn={builtIn}
        current={current}
        defaultState={{ ...views, defaultId: 'high' }}
        onStateChange={(state) => setOpens(opensOn(state))}
        onViewApply={(view) => setCurrent(view)}
      />
      <Text size="sm" tone="muted">
        A visit opens on: {opens}
      </Text>
    </Stack>
  );
}
