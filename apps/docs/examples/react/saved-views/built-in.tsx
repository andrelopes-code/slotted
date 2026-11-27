import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { SavedViews } from '@slotted/react/saved-views';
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

export default function SavedViewsBuiltIn() {
  const [current, setCurrent] = useState(builtIn);

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <SavedViews
          builtIn={builtIn}
          current={current}
          defaultState={{ ...views, activeId: null }}
          messages={{ builtIn: 'Standard layout', label: 'Order views' }}
          onViewApply={(view) => setCurrent(view)}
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
      <TextField
        aria-label="The view in use, as it is kept"
        mono
        readOnly
        value={serializeGridView(current)}
      />
    </Stack>
  );
}
