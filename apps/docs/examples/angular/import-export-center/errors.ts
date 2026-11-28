import { Component } from '@angular/core';
import { SlImportExportCenter } from '@slotted/angular/import-export-center';
import type { ImportExportJob } from '@slotted/angular/import-export-center';

const NOW = 1790344800000;

const EXPANDED = ['catalog-autumn'];

const JOBS: ImportExportJob[] = [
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
      total: 15000,
      processed: 13716,
      created: 9200,
      updated: 4516,
      failed: 1284,
    },
    errorCount: 1284,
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
      {
        row: 1027,
        column: 'Category',
        value: 'Hardware',
        message: 'Category does not exist',
      },
      {
        row: 2640,
        column: 'SKU',
        value: 'VN-00431',
        message: 'Duplicate SKU on row 2588',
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
];

@Component({
  selector: 'app-import-export-center-errors',
  imports: [SlImportExportCenter],
  template: `
    <section
      slImportExportCenter
      timeZone="UTC"
      [defaultExpanded]="expanded"
      [jobs]="jobs"
      [now]="now"
    ></section>
  `,
})
export class ImportExportCenterErrorsExample {
  protected readonly expanded = EXPANDED;
  protected readonly jobs = JOBS;
  protected readonly now = NOW;
}
