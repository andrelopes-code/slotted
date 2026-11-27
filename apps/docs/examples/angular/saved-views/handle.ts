import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlSavedViews, type SavedViewApply } from '@slotted/angular/saved-views';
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

@Component({
  selector: 'app-saved-views-handle',
  imports: [SlButton, SlInline, SlSavedViews, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <sl-saved-views
          #savedViews="slSavedViews"
          [builtIn]="builtIn"
          [current]="current()"
          [defaultState]="views"
          (viewApply)="handleViewApply($event)"
        />
        <button slButton size="sm" tone="secondary" variant="outline" (click)="savedViews.show()">
          Open the views
        </button>
        <button
          slButton
          size="sm"
          tone="secondary"
          variant="outline"
          (click)="savedViews.apply('high')"
        >
          Apply High value
        </button>
      </div>
      <p slText size="sm" tone="muted">Last applied: {{ applied() }}</p>
    </div>
  `,
})
export class SavedViewsHandleExample {
  protected readonly builtIn = builtIn;
  protected readonly views = views;
  protected readonly current = signal(late);
  protected readonly applied = signal('none');

  protected handleViewApply({ view, request }: SavedViewApply) {
    this.current.set(view);
    this.applied.set(`${request.action} · ${request.reason}`);
  }
}
