import { ImportExportCenter } from '@slotted/react/import-export-center';
import type { ImportExportJob } from '@slotted/react/import-export-center';
import { useState } from 'react';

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

export default function ImportExportCenterRequestsExample() {
  const [jobs, setJobs] = useState(JOBS);

  function handleCancel(key: string) {
    setJobs((current) =>
      patchJob(current, key, {
        finishedAt: '2026-09-25T14:00:00Z',
        progress: undefined,
        stage: 'Stopped by Marina Duarte',
        status: 'canceled',
      }),
    );
  }

  function handleRetry(key: string) {
    setJobs((current) =>
      patchJob(current, key, {
        finishedAt: undefined,
        message: undefined,
        stage: 'Waiting for a worker',
        status: 'queued',
      }),
    );
  }

  function handleRemove(keys: readonly string[]) {
    setJobs((current) => current.filter((job) => !keys.includes(job.key)));
  }

  return (
    <ImportExportCenter
      jobs={jobs}
      now={NOW}
      onCancel={handleCancel}
      onRemove={({ keys }) => {
        handleRemove(keys);
      }}
      onRetry={handleRetry}
      timeZone="UTC"
    />
  );
}

function patchJob(jobs: ImportExportJob[], key: string, patch: Partial<ImportExportJob>) {
  return jobs.map((job) => (job.key === key ? { ...job, ...patch } : job));
}
