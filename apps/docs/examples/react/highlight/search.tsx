import { useState } from 'react';

import { Field, FieldLabel } from '@slotted/react/field';
import { Highlight } from '@slotted/react/highlight';
import { List } from '@slotted/react/list';
import { ListItem, ListItemBody, ListItemContent, ListItemLabel } from '@slotted/react/list-item';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

const SUPPLIERS = [
  'Blueberry Foods',
  'Gooseberry Transport',
  'Cloudberry Logistics',
  'Northwind Freight',
  'Harbor Pine Trading',
  'Brightline Packaging',
];

export default function HighlightSearch() {
  const [query, setQuery] = useState('ber');

  return (
    <Stack gap={3}>
      <Field>
        <FieldLabel>Search suppliers</FieldLabel>
        <TextField clearable onValueChange={setQuery} value={query} />
      </Field>
      <List aria-label="Suppliers" variant="ruled">
        {SUPPLIERS.map((supplier) => (
          <ListItem key={supplier}>
            <ListItemContent>
              <ListItemBody>
                <ListItemLabel>
                  <Highlight query={query} text={supplier} />
                </ListItemLabel>
              </ListItemBody>
            </ListItemContent>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
