import type { FilterBarField, FilterBarFieldStatus } from '@slotted/react/filter-bar';
import { FilterBar } from '@slotted/react/filter-bar';
import { useEffect, useState } from 'react';

const CARRIERS = [
  { label: 'DHL Express', value: 'dhl' },
  { label: 'FedEx Ground', value: 'fedex' },
  { label: 'UPS Standard', value: 'ups' },
  { label: 'USPS Priority', value: 'usps' },
];

export default function FilterBarSheetStatusExample() {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<FilterBarFieldStatus>('loading');

  /* The first request fails after a moment; Try again succeeds. */
  useEffect(() => {
    if (status !== 'loading') return;

    const timer = setTimeout(() => setStatus(attempt === 0 ? 'error' : 'ready'), 1200);

    return () => clearTimeout(timer);
  }, [attempt, status]);

  function handleRetry() {
    setAttempt((count) => count + 1);
    setStatus('loading');
  }

  const fields: FilterBarField[] = [
    {
      key: 'carrier',
      kind: 'set',
      label: 'Carrier',
      onRetry: handleRetry,
      options: status === 'ready' ? CARRIERS : [],
      status,
    },
  ];

  return <FilterBar fields={fields} presentation="sheet" />;
}
