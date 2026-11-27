import { Component, signal } from '@angular/core';
import { SlSavedViews, type SavedViewsRequest } from '@slotted/angular/saved-views';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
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

@Component({
  selector: 'app-saved-views-default-view',
  imports: [SlSavedViews, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <sl-saved-views
        [builtIn]="builtIn"
        [current]="current()"
        [defaultState]="initial"
        (stateChangeRequest)="handleRequest($event)"
        (viewApply)="current.set($event.view)"
      />
      <p slText size="sm" tone="muted">A visit opens on: {{ opens() }}</p>
    </div>
  `,
})
export class SavedViewsDefaultView {
  protected readonly builtIn = builtIn;
  protected readonly initial: SavedViewsState = { ...views, defaultId: 'high' };
  protected readonly current = signal(late);
  protected readonly opens = signal('High value');

  protected handleRequest(request: SavedViewsRequest) {
    this.opens.set(opensOn(request.value));
  }
}
