import { Component, signal } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';
import { SlStack } from '@slotted/angular/stack';

const NOW = 1790344800000;

const JOBS: ImportExportJob[] = [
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
];

@Component({
  selector: 'app-import-export-center-states',
  imports: [SlImportExportCenter, SlStack],
  template: `
    <div slStack [gap]="6">
      <section slImportExportCenter loading timeZone="UTC" [jobs]="[]" [now]="now"></section>

      <section
        slImportExportCenter
        defaultView="export"
        timeZone="UTC"
        [jobs]="[]"
        [now]="now"
      ></section>

      <section
        slImportExportCenter
        timeZone="UTC"
        [jobs]="failed() ? [] : jobs"
        [now]="now"
        [status]="failed() ? 'error' : 'ready'"
        (reloadRequest)="failed.set(false)"
      ></section>
    </div>
  `,
})
export class ImportExportCenterStatesExample {
  protected readonly failed = signal(true);
  protected readonly jobs = JOBS;
  protected readonly now = NOW;
}
