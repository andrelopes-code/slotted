import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';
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
import { Text } from '@slotted/react/typography';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const ORDERS = [
  { id: 'SO-10421', total: '$1,240.00' },
  { id: 'SO-10422', total: '$860.50' },
  { id: 'SO-10423', total: '$3,410.25' },
] as const;

export default function VisuallyHiddenTableHeading() {
  return (
    <Stack gap={3}>
      <Table columns={3}>
        <TableContent>
          <TableCaption>Orders placed today</TableCaption>
          <TableHead>
            <TableRow>
              <TableColumnHeader>Order</TableColumnHeader>
              <TableColumnHeader numeric>Total</TableColumnHeader>
              <TableColumnHeader>
                <VisuallyHidden>Actions</VisuallyHidden>
              </TableColumnHeader>
            </TableRow>
          </TableHead>
          <TableBody>
            {ORDERS.map((order) => (
              <TableRow key={order.id} value={order.id}>
                <TableRowHeader>{order.id}</TableRowHeader>
                <TableCell numeric>{order.total}</TableCell>
                <TableCell>
                  <Button size="sm" tone="danger" variant="ghost">
                    Cancel
                    <VisuallyHidden> order {order.id}</VisuallyHidden>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </TableContent>
      </Table>
      <Text size="sm" tone="muted">
        Visible: no heading over the Cancel buttons. Read aloud: the column Actions, and Cancel
        order SO-10421 on the first button.
      </Text>
    </Stack>
  );
}
