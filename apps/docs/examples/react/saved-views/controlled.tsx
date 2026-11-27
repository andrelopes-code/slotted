import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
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

export default function SavedViewsControlled() {
  const [state, setState] = useState(views);
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(
    'Late orders is shared with the team and cannot be deleted.',
  );

  function handleStateChange(next: SavedViewsState, request: SavedViewsRequest) {
    const removesShared =
      request.action === 'delete' && next.views.every((view) => view.id !== 'late');
    if (removesShared) {
      request.cancel();
      setNotice('The delete was refused: Late orders is shared with the team.');
      return;
    }

    setState(next);
  }

  return (
    <Stack gap={4}>
      <SavedViews
        builtIn={builtIn}
        current={late}
        onOpenChange={(next) => setOpen(next)}
        onStateChange={handleStateChange}
        open={open}
        state={state}
      />
      <Text size="sm" tone="muted">
        Layer: {open ? 'open' : 'closed'}. Views: {state.views.length}.
      </Text>
      <Text size="sm" tone="muted">
        {notice}
      </Text>
    </Stack>
  );
}
