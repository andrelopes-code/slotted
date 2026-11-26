import { Component, computed, signal } from '@angular/core';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxLoader,
  SlListboxMeta,
  SlListboxOptionContent,
} from '@slotted/angular/listbox';

interface Store {
  id: string;
  city: string;
  code: string;
}

const CITIES = ['Reno', 'Memphis', 'Columbus', 'Savannah', 'Tacoma', 'Tulsa', 'Boise', 'Omaha'];
const TOTAL = 120;
const PAGE = 20;

function stores(count: number): Store[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `store-${1001 + index}`,
    city: CITIES[index % CITIES.length] ?? '',
    code: `NW-${1001 + index}`,
  }));
}

@Component({
  selector: 'app-listbox-collection',
  imports: [
    SlListbox,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxLoader,
    SlListboxMeta,
    SlListboxOptionContent,
  ],
  template: `
    <div
      slListbox
      aria-label="Stores"
      virtual
      [itemSize]="36"
      [rows]="6"
      [items]="loaded()"
      [getKey]="storeKey"
      [getLabel]="storeLabel"
      [totalCount]="total"
      [hasMore]="hasMore()"
      [loading]="pending()"
      (loadMore)="handleLoadMore()"
    >
      <ng-template slListboxOptionContent let-store>
        <span slListboxIndicator></span>
        <span slListboxLabel>{{ store.city }}</span>
        <span slListboxMeta>{{ store.code }}</span>
      </ng-template>
      @if (hasMore()) {
        <div slListboxLoader>Loading more stores…</div>
      }
    </div>
  `,
})
export class ListboxCollection {
  protected readonly total = TOTAL;
  protected readonly loaded = signal(stores(PAGE));
  protected readonly pending = signal(false);
  protected readonly hasMore = computed(() => this.loaded().length < TOTAL);
  protected readonly storeKey = (store: Store) => store.id;
  protected readonly storeLabel = (store: Store) => store.city;

  protected handleLoadMore() {
    this.pending.set(true);
    setTimeout(() => {
      this.loaded.set(stores(Math.min(this.loaded().length + PAGE, TOTAL)));
      this.pending.set(false);
    }, 600);
  }
}
