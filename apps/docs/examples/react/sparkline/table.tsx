import { Sparkline } from '@slotted/react/sparkline';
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

const PERCENT = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, style: 'percent' });

const LINES = [
  {
    name: 'Reno',
    fillRate: [0.929, 0.934, 0.931, 0.938, 0.942, 0.936, 0.945, 0.951],
  },
  {
    name: 'Columbus',
    fillRate: [0.962, 0.958, 0.955, 0.951, 0.953, 0.947, 0.944, 0.941],
  },
  {
    name: 'Savannah',
    fillRate: [0.918, 0.921, 0.915, 0.924, 0.919, 0.922, 0.926, 0.923],
  },
] as const;

export default function SparklineTable() {
  return (
    <Table columns={3}>
      <TableContent>
        <TableCaption>Fill rate by warehouse, last 8 weeks</TableCaption>
        <TableHead>
          <TableRow>
            <TableColumnHeader>Warehouse</TableColumnHeader>
            <TableColumnHeader numeric>Fill rate</TableColumnHeader>
            <TableColumnHeader>Trend</TableColumnHeader>
          </TableRow>
        </TableHead>
        <TableBody>
          {LINES.map((line) => (
            <TableRow key={line.name} value={line.name}>
              <TableRowHeader text="nowrap">{line.name}</TableRowHeader>
              <TableCell numeric>{PERCENT.format(line.fillRate.at(-1) ?? 0)}</TableCell>
              <TableCell>
                <Sparkline data={line.fillRate} label={`${line.name} fill rate`} size="sm" />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </TableContent>
    </Table>
  );
}
