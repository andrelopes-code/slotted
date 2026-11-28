import { Component } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';

const NOW = 1790344800000;

const VIEWS = [{ value: 'all', label: 'All' }];

const JOBS: ImportExportJob[] = [
  {
    key: 'stock-september',
    direction: 'export',
    title: 'Stock movements, September',
    status: 'queued',
    format: 'XLSX',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T13:59:00Z',
    stage: 'Starts after the customer import',
  },
  {
    key: 'customers',
    direction: 'import',
    title: 'Customer contacts',
    status: 'running',
    format: 'CSV',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T13:58:00Z',
    source: {
      name: 'customers-2026-09-24.csv',
      size: 4200000,
    },
    stage: 'Writing records',
    progress: {
      value: 1204,
      max: 5000,
    },
    eta: '2026-09-25T14:03:00Z',
  },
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
    key: 'statement',
    direction: 'export',
    title: 'Overdue customer statement',
    status: 'failed',
    format: 'PDF',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T07:40:00Z',
    finishedAt: '2026-09-25T07:50:00Z',
    message: 'The reporting service did not respond within 10 minutes.',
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

@Component({
  selector: 'app-import-export-center-statuses',
  imports: [SlImportExportCenter],
  template: `
    <section
      slImportExportCenter
      timeZone="UTC"
      [jobs]="jobs"
      [now]="now"
      [views]="views"
    ></section>
  `,
})
export class ImportExportCenterStatusesExample {
  protected readonly jobs = JOBS;
  protected readonly now = NOW;
  protected readonly views = VIEWS;
}
