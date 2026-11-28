import { Component } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';

const NOW = 1790344800000;

const VIEWS = [{ value: 'all', label: 'All' }];

const JOBS: ImportExportJob[] = [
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
    direction: 'export',
    status: 'running',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T13:50:00Z',
    key: 'warehouse-scans',
    title: 'Warehouse scans',
    format: 'CSV',
    progress: {
      unit: 'bytes',
      value: 2500000,
      max: 10000000,
    },
  },
  {
    direction: 'import',
    status: 'running',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T13:50:00Z',
    key: 'price-list',
    title: 'Price list',
    format: 'XLSX',
    progress: {
      unit: 'percent',
      value: 62,
      max: 100,
    },
  },
  {
    direction: 'import',
    status: 'running',
    actor: 'Marina Duarte',
    createdAt: '2026-09-25T13:50:00Z',
    key: 'carrier-rates',
    title: 'Carrier rates',
    format: 'JSON',
    progress: {},
    stage: 'Preparing the file',
  },
];

@Component({
  selector: 'app-import-export-center-progress',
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
export class ImportExportCenterProgressExample {
  protected readonly jobs = JOBS;
  protected readonly now = NOW;
  protected readonly views = VIEWS;
}
