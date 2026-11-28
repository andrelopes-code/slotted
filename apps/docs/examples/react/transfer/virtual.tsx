import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';

const NAMES = [
  'Shipping box',
  'Bubble mailer',
  'Packing tape',
  'Pallet wrap',
  'Barcode label',
  'Void fill',
  'Corner guard',
  'Carton sealer',
  'Pick tote',
  'Dunnage bag',
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', 'Bulk'];

const PRODUCTS: TransferItem[] = Array.from({ length: 2000 }, (_, index) => ({
  key: `SKU-${String(index + 1).padStart(4, '0')}`,
  label: `${NAMES[index % NAMES.length]}, ${SIZES[Math.floor(index / NAMES.length) % SIZES.length]}`,
  description: `SKU-${String(index + 1).padStart(4, '0')}`,
}));

export default function TransferVirtual() {
  return <Transfer aria-label="Packaging catalog" itemSize={34} items={PRODUCTS} virtual />;
}
