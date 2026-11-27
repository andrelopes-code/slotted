import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { SavedViews, type SavedViewsRequest } from '@slotted/react/saved-views';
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

function sortedByTotal(view: GridView): GridView {
  return {
    ...view,
    query: { ...view.query, sort: [{ column: 'total', direction: 'descending' }] },
  };
}

export default function SavedViewsModified() {
  const [current, setCurrent] = useState(sortedByTotal(late));
  const [applied, setApplied] = useState('none');

  function handleViewApply(view: GridView, request: SavedViewsRequest) {
    setCurrent(view);
    setApplied(`${request.action} · ${request.reason}`);
  }

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <SavedViews
          builtIn={builtIn}
          current={current}
          defaultState={views}
          onViewApply={handleViewApply}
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
      <Text size="sm" tone="muted">
        Last applied: {applied}
      </Text>
    </Stack>
  );
}
