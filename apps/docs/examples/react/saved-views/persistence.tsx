import {
  emptyGridView,
  serializeGridView,
  serializeSavedViews,
  type GridView,
  type GridViewStorage,
  type SavedViewsState,
} from '@slotted/core/grid';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { SavedViews, usePersistedSavedViews } from '@slotted/react/saved-views';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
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

function sortedByTotal(view: GridView): GridView {
  return {
    ...view,
    query: { ...view.query, sort: [{ column: 'total', direction: 'descending' }] },
  };
}

export default function SavedViewsPersistence() {
  const [current, setCurrent] = useState(sortedByTotal(late));
  const [entry, setEntry] = useState(serializeSavedViews(views));
  const [storage] = useState<GridViewStorage>(() => ({
    getItem: () => serializeSavedViews(views),
    setItem: (_key, value) => setEntry(value),
    removeItem: () => setEntry(''),
  }));
  const persisted = usePersistedSavedViews({ key: 'orders:views', storage });

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <SavedViews
          builtIn={builtIn}
          current={current}
          onStateChange={persisted.onStateChange}
          onViewApply={(view) => setCurrent(view)}
          state={persisted.state}
        />
        <Button
          onClick={() => setCurrent(sortedByTotal(current))}
          size="sm"
          tone="secondary"
          variant="outline"
        >
          Sort by total
        </Button>
      </Inline>
      <TextField aria-label="The stored entry" mono readOnly value={entry} />
    </Stack>
  );
}
