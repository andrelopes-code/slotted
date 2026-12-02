import { Badge } from '@slotted/react/badge';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';

const ACCOUNTS = [
  { name: 'Northwind Traders', status: 'Overdue', amount: '$12,345.67' },
  { name: 'Alfreds Futterkiste', status: 'Paid', amount: '$812.40' },
  { name: 'Ernst Handel', status: undefined, amount: '$4,892.40' },
  { name: 'Island Trading', status: 'Financed', amount: '$3,729.13' },
] as const;

export default function ListSharedColumnsExample() {
  return (
    <List aria-label="Receivables" columns="shared" variant="ruled">
      {ACCOUNTS.map((account) => (
        <ListItem endPlacement="beside" key={account.name}>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{account.name}</ListItemLabel>
            </ListItemBody>
            <ListItemEnd>
              {account.status === undefined ? null : <Badge>{account.status}</Badge>}
              <span>{account.amount}</span>
            </ListItemEnd>
          </ListItemContent>
        </ListItem>
      ))}
    </List>
  );
}
