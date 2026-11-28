import { Component, signal } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';

const NOW = 1790344800000;

const FIRST: ImportExportJob[] = [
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
];

const NEXT: ImportExportJob[] = [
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
  {
    key: 'returns',
    direction: 'export',
    title: 'Returns by carrier',
    status: 'succeeded',
    format: 'CSV',
    actor: 'Marina Duarte',
    createdAt: '2026-09-24T15:10:00Z',
    finishedAt: '2026-09-24T15:11:00Z',
    result: {
      name: 'returns-by-carrier.csv',
      size: 212000,
      href: '#returns',
      expiresAt: '2026-10-01T15:11:00Z',
    },
  },
];

@Component({
  selector: 'app-import-export-center-growing',
  imports: [SlImportExportCenter],
  template: `
    <section
      slImportExportCenter
      growing="button"
      timeZone="UTC"
      [hasMore]="hasMore()"
      [jobs]="jobs()"
      [loading]="loading()"
      [now]="now"
      (loadMoreRequest)="loadMore()"
    ></section>
  `,
})
export class ImportExportCenterGrowingExample {
  protected readonly hasMore = signal(true);
  protected readonly jobs = signal(FIRST);
  protected readonly loading = signal(false);
  protected readonly now = NOW;

  protected loadMore() {
    this.loading.set(true);
    setTimeout(() => {
      this.jobs.update((current) => [...current, ...NEXT]);
      this.hasMore.set(false);
      this.loading.set(false);
    }, 1200);
  }
}
