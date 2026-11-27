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

@Component({
  selector: 'app-saved-views-controlled',
  imports: [SlSavedViews, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <sl-saved-views
        [builtIn]="builtIn"
        [current]="current"
        [(open)]="open"
        [(state)]="state"
        (stateChangeRequest)="handleRequest($event)"
      />
      <p slText size="sm" tone="muted">
        Layer: {{ open() ? 'open' : 'closed' }}. Views: {{ state().views.length }}.
      </p>
      <p slText size="sm" tone="muted">{{ notice() }}</p>
    </div>
  `,
})
export class SavedViewsControlled {
  protected readonly builtIn = builtIn;
  protected readonly current = late;
  protected readonly state = signal(views);
  protected readonly open = signal(false);
  protected readonly notice = signal('Late orders is shared with the team and cannot be deleted.');

  protected handleRequest(request: SavedViewsRequest) {
    const removesShared =
      request.action === 'delete' && request.value.views.every((view) => view.id !== 'late');
    if (!removesShared) return;

    request.cancel();
    this.notice.set('The delete was refused: Late orders is shared with the team.');
  }
}
