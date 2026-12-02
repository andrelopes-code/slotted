import { IconButton } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';

const PAYMENTS = [
  { payee: 'Northwind Traders', amount: '$1,240.00', editable: true },
  { payee: 'Contoso Freight', amount: '$86.10', editable: false },
  { payee: 'Fabrikam Supplies', amount: '$412.75', editable: true },
] as const;

export default function ListActionsColumnExample() {
  return (
    <List actionsColumn="reserve" aria-label="Scheduled payments" variant="ruled">
      {PAYMENTS.map((payment) => (
        <ListItem endPlacement="beside" key={payment.payee}>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{payment.payee}</ListItemLabel>
            </ListItemBody>
            <ListItemEnd>{payment.amount}</ListItemEnd>
          </ListItemContent>
          {payment.editable ? (
            <ListItemActions>
              <IconButton aria-label={`Options for ${payment.payee}`} variant="ghost">
                <Icon>
                  <Glyph name="ellipsis" />
                </Icon>
              </IconButton>
            </ListItemActions>
          ) : null}
        </ListItem>
      ))}
    </List>
  );
}
