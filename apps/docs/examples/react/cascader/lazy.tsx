import { Cascader } from '@slotted/react/cascader';
import { useRef, useState } from 'react';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
  lazy?: boolean;
}

const regions: readonly Place[] = [
  { id: 'eu', name: 'Europe', lazy: true },
  { id: 'na', name: 'North America', lazy: true },
  { id: 'ap', name: 'Asia Pacific', lazy: true },
];

const warehouses: Record<string, readonly Place[]> = {
  eu: [
    { id: 'eu-rtm', name: 'Rotterdam' },
    { id: 'eu-ham', name: 'Hamburg' },
  ],
  na: [
    { id: 'na-chi', name: 'Chicago' },
    { id: 'na-dal', name: 'Dallas' },
  ],
  ap: [{ id: 'ap-sin', name: 'Singapore' }],
};

const getKey = (place: Place) => place.id;
const getLabel = (place: Place) => place.name;
const hasChildren = (place: Place) => place.lazy === true;

export default function CascaderLazyExample() {
  const [loaded, setLoaded] = useState<Record<string, readonly Place[]>>({});
  const [loading, setLoading] = useState<readonly string[]>([]);
  const [failed, setFailed] = useState<readonly string[]>([]);
  const refused = useRef(false);

  function load(key: string, signal: AbortSignal) {
    setFailed((keys) => keys.filter((failedKey) => failedKey !== key));
    setLoading((keys) => [...keys, key]);

    const timer = window.setTimeout(() => {
      setLoading((keys) => keys.filter((loadingKey) => loadingKey !== key));

      if (key === 'na' && !refused.current) {
        refused.current = true;
        setFailed((keys) => [...keys, key]);

        return;
      }

      setLoaded((current) => ({ ...current, [key]: warehouses[key] ?? [] }));
    }, 1200);

    signal.addEventListener('abort', () => {
      window.clearTimeout(timer);
      setLoading((keys) => keys.filter((loadingKey) => loadingKey !== key));
    });
  }

  function handleRetry(key: string) {
    load(key, new AbortController().signal);
  }

  return (
    <Cascader
      aria-label="Warehouse"
      getChildren={(place) => place.children ?? loaded[place.id]}
      getKey={getKey}
      getLabel={getLabel}
      hasChildren={hasChildren}
      isNodeFailed={(place) => failed.includes(place.id)}
      isNodeLoading={(place) => loading.includes(place.id)}
      nodes={regions}
      onLoadChildren={({ key, signal }) => load(key, signal)}
      onRetry={handleRetry}
    />
  );
}
