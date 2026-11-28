import { Stack } from '@slotted/react/stack';
import { ImportExportCenter } from '@slotted/react/import-export-center';
import type { ImportExportJob } from '@slotted/react/import-export-center';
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

export default function ImportExportCenterStatesExample() {
  const [failed, setFailed] = useState(true);

  return (
    <Stack gap={6}>
      <ImportExportCenter jobs={[]} loading now={NOW} timeZone="UTC" />

      <ImportExportCenter defaultView="export" jobs={[]} now={NOW} timeZone="UTC" />

      <ImportExportCenter
        jobs={failed ? [] : JOBS}
        now={NOW}
        onReload={() => {
          setFailed(false);
        }}
        status={failed ? 'error' : 'ready'}
        timeZone="UTC"
      />
    </Stack>
  );
}
