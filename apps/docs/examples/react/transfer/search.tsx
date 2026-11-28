import { Transfer } from '@slotted/react/transfer';
import type { TransferItem } from '@slotted/react/transfer';

const PRODUCTS: TransferItem[] = [
  { key: 'cast-iron', label: 'Cast iron skillet', description: 'Cookware' },
  { key: 'canvas-tote', label: 'Canvas tote bag', description: 'Bags' },
  { key: 'candle-set', label: 'Candle set', description: 'Home fragrance' },
  { key: 'ceramic-mug', label: 'Ceramic mug', description: 'Tableware' },
  { key: 'cutting-board', label: 'Walnut cutting board', description: 'Kitchen' },
  { key: 'carbon-pan', label: 'Carbon steel pan', description: 'Cookware' },
  { key: 'linen-apron', label: 'Linen apron', description: 'Textiles' },
  { key: 'enamel-pot', label: 'Enamel stock pot', description: 'Cookware' },
  { key: 'cotton-napkins', label: 'Cotton napkins', description: 'Textiles' },
];

/** A word of the label starts with the query. */
const startsAWord = (item: TransferItem, query: string) =>
  item.label
    .toLowerCase()
    .split(' ')
    .some((word) => word.startsWith(query.trim().toLowerCase()));

export default function TransferSearch() {
  return (
    <Transfer
      aria-label="Products in the spring sale"
      defaultSourceQuery="ca"
      defaultTargetKeys={['linen-apron']}
      filter={startsAWord}
      items={PRODUCTS}
    />
  );
}
