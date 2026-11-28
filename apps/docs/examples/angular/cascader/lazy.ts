import { Component, signal } from '@angular/core';
import { SlCascader } from '@slotted/angular/cascader';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
  lazy?: boolean;
}

const regions: readonly Place[] = [
  { id: 'eu', name: 'Europe', lazy: true },
  { id: 'na', name: 'North America', lazy: true },
  { id: 'ap', name: 'Asia Pacific', lazy: true },
];

const warehouses: Record<string, readonly Place[]> = {
  eu: [
    { id: 'eu-rtm', name: 'Rotterdam' },
    { id: 'eu-ham', name: 'Hamburg' },
  ],
  na: [
    { id: 'na-chi', name: 'Chicago' },
    { id: 'na-dal', name: 'Dallas' },
  ],
  ap: [{ id: 'ap-sin', name: 'Singapore' }],
};

const getKey = (place: Place) => place.id;
const getLabel = (place: Place) => place.name;
const hasChildren = (place: Place) => place.lazy === true;

@Component({
  selector: 'app-cascader-lazy',
  imports: [SlCascader],
  template: `
    <sl-cascader
      aria-label="Warehouse"
      [nodes]="regions"
      [getKey]="getKey"
      [getLabel]="getLabel"
      [getChildren]="getChildren"
      [hasChildren]="hasChildren"
      [isNodeFailed]="isFailed"
      [isNodeLoading]="isLoading"
      (loadChildren)="load($event.key, $event.signal)"
      (retry)="retry($event)"
    />
  `,
})
export class CascaderLazyExample {
  readonly regions = regions;
  readonly getKey = getKey;
  readonly getLabel = getLabel;
  readonly hasChildren = hasChildren;
  readonly getChildren = (place: Place) => place.children ?? this.loaded()[place.id];
  readonly isFailed = (place: Place) => this.failed().includes(place.id);
  readonly isLoading = (place: Place) => this.loading().includes(place.id);

  private readonly loaded = signal<Record<string, readonly Place[]>>({});
  private readonly loading = signal<readonly string[]>([]);
  private readonly failed = signal<readonly string[]>([]);
  private refused = false;

  load(key: string, signal: AbortSignal) {
    this.failed.update((keys) => keys.filter((failedKey) => failedKey !== key));
    this.loading.update((keys) => [...keys, key]);

    const timer = window.setTimeout(() => {
      this.loading.update((keys) => keys.filter((loadingKey) => loadingKey !== key));

      if (key === 'na' && !this.refused) {
        this.refused = true;
        this.failed.update((keys) => [...keys, key]);

        return;
      }

      this.loaded.update((current) => ({ ...current, [key]: warehouses[key] ?? [] }));
    }, 1200);

    signal.addEventListener('abort', () => {
      window.clearTimeout(timer);
      this.loading.update((keys) => keys.filter((loadingKey) => loadingKey !== key));
    });
  }

  retry(key: string) {
    this.load(key, new AbortController().signal);
  }
}
