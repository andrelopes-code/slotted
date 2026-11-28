import { Component } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';

const NOW = 1790344800000;

const VIEWS = [{ value: 'all', label: 'All' }];

const JOBS: ImportExportJob[] = [
  {
    key: 'invoices-september',
    direction: 'export',
    title: 'Tax invoices, September',
    status: 'succeeded',
    format: 'CSV',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T09:38:00Z',
    finishedAt: '2026-09-25T09:40:00Z',
    result: {
      name: 'tax-invoices-september.zip',
      size: 312000000,
      href: '#tax-september',
      expiresAt: '2026-10-02T10:00:00Z',
    },
  },
  {
    key: 'invoices-august',
    direction: 'export',
    title: 'Tax invoices, August',
    status: 'succeeded',
    format: 'CSV',
    actor: 'Marina Duarte',
    createdAt: '2026-09-01T10:00:00Z',
    finishedAt: '2026-09-01T10:04:00Z',
    result: {
      name: 'tax-invoices-august.zip',
      size: 298000000,
      href: '#tax-august',
      expiresAt: '2026-09-08T10:00:00Z',
    },
  },
  {
    key: 'wholesale-prices',
    direction: 'import',
    title: 'Wholesale price list',
    status: 'succeeded',
    format: 'CSV',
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
      name: 'wholesale-prices.csv',
      size: 96000,
      denied:
        'Only the person who imported the file or an administrator can download the original.',
    },
  },
];

@Component({
  selector: 'app-import-export-center-files',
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
export class ImportExportCenterFilesExample {
  protected readonly jobs = JOBS;
  protected readonly now = NOW;
  protected readonly views = VIEWS;
}
