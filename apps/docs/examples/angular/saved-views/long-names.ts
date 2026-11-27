import { Component } from '@angular/core';
import { SlSavedViews } from '@slotted/angular/saved-views';
import {
  emptyGridView,
  serializeGridView,
  type GridView,
  type SavedViewsState,
} from '@slotted/core/grid';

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

@Component({
  selector: 'app-saved-views-long-names',
  imports: [SlSavedViews],
  template: `
    <sl-saved-views [builtIn]="builtIn" [current]="current" [defaultState]="longNames" />
  `,
})
export class SavedViewsLongNames {
  protected readonly builtIn = builtIn;
  protected readonly current = late;
  protected readonly longNames = longNames;
}
