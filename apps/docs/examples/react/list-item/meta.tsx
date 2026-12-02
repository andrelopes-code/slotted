import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemEnd,
  ListItemLabel,
  ListItemMeta,
} from '@slotted/react/list-item';

const STATEMENTS = [
  {
    month: 'October 2026',
    amount: '$312.40',
    status: 'Partly paid · $312.40 left',
    tone: 'warning',
  },
  {
    month: 'September 2026',
    amount: '$3,729.13',
    status: 'The bank reports $88.56 more',
    tone: 'danger',
  },
  { month: 'August 2026', amount: '$1,813.64', status: 'Paid on 08/28', tone: 'secondary' },
] as const;

export default function ListItemMetaExample() {
  return (
    <List aria-label="Statements" variant="ruled">
      {STATEMENTS.map((statement) => (
        <ListItem endPlacement="beside" key={statement.month} tone={statement.tone}>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{statement.month}</ListItemLabel>
            </ListItemBody>
            <ListItemEnd>{statement.amount}</ListItemEnd>
            <ListItemMeta>{statement.status}</ListItemMeta>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
  );
}
