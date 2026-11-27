import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';
import { SavedViews } from '@slotted/react/saved-views';

const builtIn: GridView = {
  ...emptyGridView(),
  query: { ...emptyGridView().query, sort: [{ column: 'id', direction: 'ascending' }] },
};

const late: GridView = {
  ...builtIn,
  query: { ...builtIn.query, search: 'Late', sort: [{ column: 'due', direction: 'ascending' }] },
};

const highValue: GridView = {
  ...builtIn,
  density: 'compact',
  query: { ...builtIn.query, sort: [{ column: 'total', direction: 'descending' }] },
};

const longNames: SavedViewsState = {
  views: [
    {
      id: 'midwest',
      name: 'Late orders from the Midwest distributors awaiting carrier confirmation',
      view: serializeGridView(late),
    },
    {
      id: 'reference',
      name: 'SO-2026-Q3-HELIOS-AUTOMATION-GMBH-PREPAID-OVER-10000-USD',
      view: serializeGridView(highValue),
    },
  ],
  defaultId: 'midwest',
  activeId: 'midwest',
};

export default function SavedViewsLongNames() {
  return <SavedViews builtIn={builtIn} current={late} defaultState={longNames} />;
}
