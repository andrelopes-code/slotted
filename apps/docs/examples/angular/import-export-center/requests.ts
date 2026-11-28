import { Component, signal } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';

const NOW = 1790344800000;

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
  selector: 'app-import-export-center-requests',
  imports: [SlImportExportCenter],
  template: `
    <section
      slImportExportCenter
      timeZone="UTC"
      [jobs]="jobs()"
      [now]="now"
      (cancelRequest)="cancel($event.key)"
      (removeRequest)="remove($event.keys)"
      (retryRequest)="retry($event.key)"
    ></section>
  `,
})
export class ImportExportCenterRequestsExample {
  protected readonly jobs = signal(JOBS);
  protected readonly now = NOW;

  protected cancel(key: string) {
    this.jobs.update((current) =>
      patchJob(current, key, {
        finishedAt: '2026-09-25T14:00:00Z',
        progress: undefined,
        stage: 'Stopped by Marina Duarte',
        status: 'canceled',
      }),
    );
  }

  protected remove(keys: readonly string[]) {
    this.jobs.update((current) => current.filter((job) => !keys.includes(job.key)));
  }

  protected retry(key: string) {
    this.jobs.update((current) =>
      patchJob(current, key, {
        finishedAt: undefined,
        message: undefined,
        stage: 'Waiting for a worker',
        status: 'queued',
      }),
    );
  }
}

function patchJob(jobs: ImportExportJob[], key: string, patch: Partial<ImportExportJob>) {
  return jobs.map((job) => (job.key === key ? { ...job, ...patch } : job));
}
