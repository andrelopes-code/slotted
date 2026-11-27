import { useState } from 'react';

import { Checkbox } from '@slotted/react/checkbox';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemDescription,
  ListItemLabel,
  ListItemLink,
  ListItemSelect,
} from '@slotted/react/list-item';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const REPORTS = [
  { id: 'q3-freight', name: 'Q3 freight costs', detail: 'Finance, 18 pages' },
  { id: 'cycle-counts', name: 'Cycle count variances', detail: 'Operations, 6 pages' },
  { id: 'returns', name: 'Returns by reason', detail: 'Commerce, 11 pages' },
];

export default function ListItemSelectExample() {
  const [picked, setPicked] = useState<string[]>(['cycle-counts']);

  function handlePick(id: string, checked: boolean) {
    setPicked((current) => (checked ? [...current, id] : current.filter((entry) => entry !== id)));
  }

  return (
    <Stack gap={3}>
      <List aria-label="Reports" variant="ruled">
        {REPORTS.map((report) => (
          <ListItem key={report.id} selected={picked.includes(report.id)}>
            <ListItemSelect>
              <Checkbox
                checked={picked.includes(report.id)}
                onCheckedChange={(checked) => handlePick(report.id, checked)}
              >
                <VisuallyHidden>Select {report.name}</VisuallyHidden>
              </Checkbox>
            </ListItemSelect>
            <ListItemLink href={`#${report.id}`}>
              <ListItemBody>
                <ListItemLabel>{report.name}</ListItemLabel>
                <ListItemDescription>{report.detail}</ListItemDescription>
              </ListItemBody>
            </ListItemLink>
          </ListItem>
        ))}
      </List>
      <Text size="sm" tone="muted">
        {picked.length} of {REPORTS.length} reports selected
      </Text>
    </Stack>
  );
}
