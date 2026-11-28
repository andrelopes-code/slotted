import { useState } from 'react';
import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';

const CUSTOMERS = ['Ridgeline Outfitters', 'Harbor & Pine', 'Meridian Home', 'Copper Kettle Co.'];
const PAGE_SIZE = 10;
const TOTAL = 40;

const orderAt = (index: number): TransferItem => ({
  key: `ORD-${1001 + index}`,
  label: `Order ${1001 + index}`,
  description: CUSTOMERS[index % CUSTOMERS.length] ?? '',
});

/** Stands in for the request that reads the next page of orders. */
const fetchOrders = (from: number) =>
  new Promise<TransferItem[]>((resolve) => {
    setTimeout(() => resolve(Array.from({ length: PAGE_SIZE }, (_, i) => orderAt(from + i))), 1200);
  });

export default function TransferLoading() {
  const [orders, setOrders] = useState<TransferItem[]>(() =>
    Array.from({ length: PAGE_SIZE }, (_, index) => orderAt(index)),
  );
  const [loading, setLoading] = useState(false);

  const handleLoadMore = async () => {
    if (loading) return;
    setLoading(true);
    const page = await fetchOrders(orders.length);
    setOrders((current) => [...current, ...page]);
    setLoading(false);
  };

  return (
    <Transfer
      aria-label="Orders to consolidate"
      hasMore={orders.length < TOTAL}
      items={orders}
      loading={loading}
      onLoadMore={handleLoadMore}
    />
  );
}
