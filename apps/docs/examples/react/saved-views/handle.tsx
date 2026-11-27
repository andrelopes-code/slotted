import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { SavedViews, type SavedViewsHandle } from '@slotted/react/saved-views';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useRef, useState } from 'react';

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

export default function SavedViewsHandleExample() {
  const [current, setCurrent] = useState(late);
  const [applied, setApplied] = useState('none');
  const handle = useRef<SavedViewsHandle>(null);

  return (
    <Stack gap={4}>
      <Inline gap={3}>
        <SavedViews
          ref={handle}
          builtIn={builtIn}
          current={current}
          defaultState={views}
          onViewApply={(view, request) => {
            setCurrent(view);
            setApplied(`${request.action} · ${request.reason}`);
          }}
        />
        <Button onClick={() => handle.current?.open()} size="sm" tone="secondary" variant="outline">
          Open the views
        </Button>
        <Button
          onClick={() => handle.current?.apply('high')}
          size="sm"
          tone="secondary"
          variant="outline"
        >
          Apply High value
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        Last applied: {applied}
      </Text>
    </Stack>
  );
}
