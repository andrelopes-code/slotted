import { Button } from '@slotted/react/button';
import { ImportExportCenter } from '@slotted/react/import-export-center';
import type { ImportExportJob } from '@slotted/react/import-export-center';
import { Link } from '@slotted/react/link';
import { useState } from 'react';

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

export default function ImportExportCenterActionsExample() {
  const [jobs, setJobs] = useState(JOBS);

  function handleImport() {
    setJobs((current) => [
      {
        actor: 'Marina Duarte',
        createdAt: '2026-09-25T14:00:00Z',
        direction: 'import',
        format: 'CSV',
        key: 'import-' + String(current.length),
        stage: 'Waiting for a worker',
        status: 'queued',
        title: 'Price list import',
      },
      ...current,
    ]);
  }

  function handleExport() {
    setJobs((current) => [
      {
        actor: 'Marina Duarte',
        createdAt: '2026-09-25T14:00:00Z',
        direction: 'export',
        format: 'CSV',
        key: 'export-' + String(current.length),
        stage: 'Waiting for a worker',
        status: 'queued',
        title: 'Stock export',
      },
      ...current,
    ]);
  }

  return (
    <ImportExportCenter
      actions={
        <>
          <Button onClick={handleImport} size="sm">
            Import file
          </Button>

          <Button onClick={handleExport} size="sm">
            Export data
          </Button>
        </>
      }
      footer={<Link href="#all-jobs">See all jobs</Link>}
      jobs={jobs}
      now={NOW}
      renderJobActions={() => <Link href="#share">Share</Link>}
      timeZone="UTC"
    />
  );
}
