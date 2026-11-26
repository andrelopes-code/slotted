import { useState } from 'react';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxMeta } from '@slotted/react/listbox';

interface Store {
  id: string;
  city: string;
  code: string;
}

const CITIES = ['Reno', 'Memphis', 'Columbus', 'Savannah', 'Tacoma', 'Tulsa', 'Boise', 'Omaha'];
const TOTAL = 120;
const PAGE = 20;

function stores(count: number): Store[] {
  return Array.from({ length: count }, (_, index) => ({
    id: `store-${1001 + index}`,
    city: CITIES[index % CITIES.length] ?? '',
    code: `NW-${1001 + index}`,
  }));
}

export default function ListboxCollection() {
  const [loaded, setLoaded] = useState(() => stores(PAGE));
  const [pending, setPending] = useState(false);

  const handleLoadMore = () => {
    setPending(true);
    setTimeout(() => {
      setLoaded(stores(Math.min(loaded.length + PAGE, TOTAL)));
      setPending(false);
    }, 600);
  };

  return (
    <Listbox
      aria-label="Stores"
      virtual
      itemSize={36}
      rows={6}
      items={loaded}
      getKey={(store) => store.id}
      getLabel={(store) => store.city}
      renderOption={(store) => (
        <>
          <ListboxIndicator />
          <ListboxLabel>{store.city}</ListboxLabel>
          <ListboxMeta>{store.code}</ListboxMeta>
        </>
      )}
      totalCount={TOTAL}
      hasMore={loaded.length < TOTAL}
      loading={pending}
      onLoadMore={handleLoadMore}
      loaderContent="Loading more stores…"
    />
  );
}
