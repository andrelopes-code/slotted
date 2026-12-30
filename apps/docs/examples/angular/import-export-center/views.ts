import { Component, signal } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';
import type { ChangeRequest } from '@slotted/core/state';

const NOW = 1790344800000;

const VIEWS = [
  {
    value: 'all',
    label: 'All',
  },
  {
    value: 'mine',
    label: 'Mine',
  },
  {
    value: 'archived',
    label: 'Archived',
  },
];

const ALL: ImportExportJob[] = [
  {
    key: 'suppliers',
    direction: 'import',
    title: 'Supplier list',
    status: 'succeeded',
    format: 'XLSX',
    actor: 'Rui Tavares',
    createdAt: '2026-09-25T10:40:00Z',
    finishedAt: '2026-09-25T10:42:00Z',
    counts: {
      total: 420,
      processed: 420,
      created: 36,
      updated: 384,
    },
    source: {
      name: 'suppliers-2026.xlsx',
      size: 96000,
      href: '#suppliers',
    },
  },
  {
    key: 'catalog-autumn',
    direction: 'import',
    title: 'Product catalog',
    status: 'succeeded',
    format: 'XLSX',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T10:50:00Z',
    finishedAt: '2026-09-25T11:00:00Z',
    counts: {
      total: 3000,
      processed: 2988,
      created: 2210,
      updated: 778,
      failed: 12,
    },
    errorCount: 12,
    errors: [
      {
        row: 14,
        column: 'SKU',
        value: '',
        message: 'Required field is empty',
      },
      {
        row: 208,
        column: 'Price',
        value: '12.5O',
        message: 'Not a number',
      },
      {
        row: 391,
        column: 'HS code',
        value: '8471.3',
        message: 'Code with 8 digits expected',
      },
    ],
    source: {
      name: 'catalog-autumn-2026.xlsx',
      size: 1800000,
      href: '#catalog',
    },
    errorsFile: {
      name: 'catalog-autumn-2026-errors.csv',
      size: 2048,
      href: '#catalog-errors',
    },
  },
  {
    key: 'invoices-q3',
    direction: 'export',
    title: 'Q3 invoices',
    status: 'succeeded',
    format: 'CSV',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T09:38:00Z',
    finishedAt: '2026-09-25T09:40:00Z',
    result: {
      name: 'invoices-q3-2026.csv',
      size: 640000,
      href: '#invoices-q3',
      expiresAt: '2026-10-02T09:40:00Z',
    },
  },
  {
    key: 'freight',
    direction: 'import',
    title: 'Freight table',
    status: 'canceled',
    format: 'JSON',
    actor: 'Rui Tavares',
    createdAt: '2026-09-24T17:30:00Z',
    finishedAt: '2026-09-24T17:31:00Z',
    stage: 'No records written',
  },
];

const MINE = ALL.filter((job) => job.actor === 'Marina Duarte');

@Component({
  selector: 'app-import-export-center-views',
  imports: [SlImportExportCenter],
  template: `
    <section
      slImportExportCenter
      timeZone="UTC"
      [(view)]="view"
      [jobs]="view() === 'mine' ? mine : all"
      [now]="now"
      [views]="views"
      (viewChangeRequest)="refuseArchived($event)"
    ></section>
  `,
})
export class ImportExportCenterViewsExample {
  protected readonly all = ALL;
  protected readonly mine = MINE;
  protected readonly now = NOW;
  protected readonly view = signal<string | undefined>('all');
  protected readonly views = VIEWS;

  protected refuseArchived(request: ChangeRequest<string | undefined>) {
    if (request.value === 'archived') request.cancel();
  }
}
