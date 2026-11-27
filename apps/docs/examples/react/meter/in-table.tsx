import { Meter } from '@slotted/react/meter';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableColumnHeader,
  TableContent,
  TableHead,
  TableRow,
  TableRowHeader,
} from '@slotted/react/table';

const WAREHOUSES = [
  { name: 'Reno', used: 68 },
  { name: 'Columbus', used: 91 },
  { name: 'Savannah', used: 45 },
  { name: 'Memphis', used: 23 },
] as const;

export default function MeterInTable() {
  return (
    <Table columns={3}>
      <TableContent>
        <TableCaption>Warehouse capacity in use</TableCaption>
        <TableHead>
          <TableRow>
            <TableColumnHeader>Warehouse</TableColumnHeader>
            <TableColumnHeader numeric>Used</TableColumnHeader>
            <TableColumnHeader>Proportion</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {WAREHOUSES.map(({ name, used }) => (
            <TableRow key={name}>
              <TableRowHeader>{name}</TableRowHeader>
              <TableCell numeric>{used}%</TableCell>
              <TableCell>
                <Meter decorative value={used} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  );
}
