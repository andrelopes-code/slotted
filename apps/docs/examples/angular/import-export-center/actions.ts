import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlImportExportCenter,
  SlImportExportCenterActions,
  SlImportExportCenterFooter,
  SlImportExportJobActions,
} from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';
import { SlLink } from '@slotted/angular/link';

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
  selector: 'app-import-export-center-actions',
  imports: [
    SlButton,
    SlImportExportCenter,
    SlImportExportCenterActions,
    SlImportExportCenterFooter,
    SlImportExportJobActions,
    SlLink,
  ],
  template: `
    <section slImportExportCenter timeZone="UTC" [jobs]="jobs()" [now]="now">
      <div slImportExportCenterActions>
        <button slButton size="sm" (click)="startImport()">Import file</button>

        <button slButton size="sm" (click)="startExport()">Export data</button>
      </div>

      <div slImportExportCenterFooter>
        <a slLink href="#all-jobs">See all jobs</a>
      </div>

      <ng-template slImportExportJobActions>
        <a slLink href="#share">Share</a>
      </ng-template>
    </section>
  `,
})
export class ImportExportCenterActionsExample {
  protected readonly jobs = signal(JOBS);
  protected readonly now = NOW;

  protected startExport() {
    this.jobs.update((jobs) => [
      {
        actor: 'Marina Duarte',
        createdAt: '2026-09-25T14:00:00Z',
        direction: 'export',
        format: 'CSV',
        key: 'export-' + String(jobs.length),
        stage: 'Waiting for a worker',
        status: 'queued',
        title: 'Stock export',
      },
      ...jobs,
    ]);
  }

  protected startImport() {
    this.jobs.update((jobs) => [
      {
        actor: 'Marina Duarte',
        createdAt: '2026-09-25T14:00:00Z',
        direction: 'import',
        format: 'CSV',
        key: 'import-' + String(jobs.length),
        stage: 'Waiting for a worker',
        status: 'queued',
        title: 'Price list import',
      },
      ...jobs,
    ]);
  }
}
