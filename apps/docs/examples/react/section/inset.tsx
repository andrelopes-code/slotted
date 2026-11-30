import {
  Section,
  SectionBleed,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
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
import { Text } from '@slotted/react/typography';

const SHIPMENTS = [
  { id: 'SH-7701', carrier: 'Northwind Freight', pallets: 12 },
  { id: 'SH-7702', carrier: 'Coastal Haulage', pallets: 8 },
  { id: 'SH-7703', carrier: 'Summit Express', pallets: 21 },
] as const;

export default function SectionInsetExample() {
  return (
    <Section ground="surface">
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>Outbound shipments</SectionHeading>
        </SectionTitle>
      </SectionHeader>
      <SectionBody>
        <Stack gap={5}>
          <Text size="sm">Three shipments leave the Reno dock before noon.</Text>
          <SectionBleed>
            <Table columns={3}>
              <TableContent>
                <TableHead>
                  <TableRow>
                    <TableColumnHeader>Shipment</TableColumnHeader>
                    <TableColumnHeader>Carrier</TableColumnHeader>
                    <TableColumnHeader numeric>Pallets</TableColumnHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {SHIPMENTS.map((shipment) => (
                    <TableRow key={shipment.id}>
                      <TableRowHeader>{shipment.id}</TableRowHeader>
                      <TableCell>{shipment.carrier}</TableCell>
                      <TableCell numeric>{shipment.pallets}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </TableContent>
            </Table>
          </SectionBleed>
        </Stack>
      </SectionBody>
    </Section>
  );
}
