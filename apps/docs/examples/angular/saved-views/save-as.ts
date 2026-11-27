import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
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

function sortedByTotal(view: GridView): GridView {
  return {
    ...view,
    query: { ...view.query, sort: [{ column: 'total', direction: 'descending' }] },
  };
}

@Component({
  selector: 'app-saved-views-save-as',
  imports: [SlButton, SlInline, SlSavedViews, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <sl-saved-views
          [builtIn]="builtIn"
          [current]="current()"
          [defaultState]="views"
          (stateChangeRequest)="handleRequest($event)"
          (viewApply)="current.set($event.view)"
        />
        <button slButton size="sm" tone="secondary" variant="outline" (click)="sortByTotal()">
          Sort by total
        </button>
      </div>
      <p slText size="sm" tone="muted">Views: {{ names().join(', ') }}</p>
    </div>
  `,
})
export class SavedViewsSaveAs {
  protected readonly builtIn = builtIn;
  protected readonly views = views;
  protected readonly current = signal(sortedByTotal(late));
  protected readonly names = signal(views.views.map((view) => view.name));

  protected handleRequest(request: SavedViewsRequest) {
    this.names.set(request.value.views.map((view) => view.name));
  }

  protected sortByTotal() {
    this.current.update(sortedByTotal);
  }
}
