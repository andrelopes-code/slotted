import {
  Section,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import {
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableContent,
  TableHead,
  TableRow,
  TableRowHeader,
} from '@slotted/react/table';

const STOCK = [
  { sku: 'CR-012', product: 'Cordage, 12 mm', onHand: 400 },
  { sku: 'SH-204', product: 'Shackles, galvanized', onHand: 120 },
  { sku: 'PW-500', product: 'Pallet wrap, 500 mm', onHand: 48 },
] as const;

export default function SectionBleedExample() {
  return (
    <Section ground="surface">
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>Stock on hand</SectionHeading>
        </SectionTitle>
      </SectionHeader>
      <SectionBody bleed>
        <Table columns={3}>
          <TableContent>
            <TableHead>
              <TableRow>
                <TableColumnHeader>SKU</TableColumnHeader>
                <TableColumnHeader>Product</TableColumnHeader>
                <TableColumnHeader numeric>On hand</TableColumnHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {STOCK.map((item) => (
                <TableRow key={item.sku}>
                  <TableRowHeader>{item.sku}</TableRowHeader>
                  <TableCell>{item.product}</TableCell>
                  <TableCell numeric>{item.onHand}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </TableContent>
        </Table>
      </SectionBody>
    </Section>
  );
}
