import { Button } from '@slotted/react/button';
import { Grid } from '@slotted/react/grid';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const INVOICES = [
  { id: 'INV-20418', total: '$1,240.00' },
  { id: 'INV-20419', total: '$860.50' },
] as const;

export default function VisuallyHiddenBasic() {
  return (
    <Stack gap={3}>
      <Grid align="center" columns={3} gap={3} justify="start">
        {INVOICES.map((invoice) => [
          <Text key={`${invoice.id}-id`} weight="semibold">
            {invoice.id}
          </Text>,
          <Text align="end" key={`${invoice.id}-total`} numeric="tabular">
            {invoice.total}
          </Text>,
          <Button key={`${invoice.id}-delete`} size="sm" tone="danger" variant="outline">
            Delete
            <VisuallyHidden> invoice {invoice.id}</VisuallyHidden>
          </Button>,
        ])}
      </Grid>
      <Text size="sm" tone="muted">
        Visible: Delete, twice. Read aloud: Delete invoice INV-20418, Delete invoice INV-20419.
      </Text>
    </Stack>
  );
}
