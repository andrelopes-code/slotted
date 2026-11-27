import {
  DescriptionList,
  DescriptionListAction,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Link } from '@slotted/react/link';

const ROWS = [
  { term: 'Contact name', value: 'Dana Whitfield', href: '#contact-name' },
  { term: 'Contact email', value: 'dana.whitfield@meridian.example', href: '#contact-email' },
  { term: 'Billing address', value: '120 Harbor Road, Rotterdam', href: '#billing-address' },
];

export default function DescriptionListActionsExample() {
  return (
    <DescriptionList variant="ruled">
      {ROWS.map(({ term, value, href }) => (
        <DescriptionListItem key={term}>
          <DescriptionListTerm>{term}</DescriptionListTerm>
          <DescriptionListDescription>{value}</DescriptionListDescription>
          <DescriptionListAction>
            <Link href={href}>Change</Link>
          </DescriptionListAction>
        </DescriptionListItem>
      ))}
    </DescriptionList>
  );
}
