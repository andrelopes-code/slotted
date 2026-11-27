import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { persistedSavedViews, SlSavedViews } from '@slotted/angular/saved-views';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import {
  emptyGridView,
  serializeGridView,
  serializeSavedViews,
  type GridView,
  type GridViewStorage,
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
  selector: 'app-saved-views-persistence',
  imports: [SlButton, SlInline, SlSavedViews, SlStack, SlTextField, SlTextFieldInput],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <sl-saved-views
          [builtIn]="builtIn"
          [current]="current()"
          [(state)]="persisted.state"
          (viewApply)="current.set($event.view)"
        />
        <button slButton size="sm" tone="secondary" variant="outline" (click)="sortByTotal()">
          Sort by total
        </button>
      </div>
      <div slTextField mono>
        <input slTextFieldInput aria-label="The stored entry" readonly [value]="entry()" />
      </div>
    </div>
  `,
})
export class SavedViewsPersistence {
  protected readonly builtIn = builtIn;
  protected readonly current = signal(sortedByTotal(late));
  protected readonly entry = signal(serializeSavedViews(views));
  private readonly storage: GridViewStorage = {
    getItem: () => serializeSavedViews(views),
    setItem: (_key, value) => this.entry.set(value),
    removeItem: () => this.entry.set(''),
  };
  protected readonly persisted = persistedSavedViews({
    key: 'orders:views',
    storage: this.storage,
  });

  protected sortByTotal() {
    this.current.update(sortedByTotal);
  }
}
