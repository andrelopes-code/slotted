import { Container } from '@slotted/react/container';
import { Link } from '@slotted/react/link';
import { Prose } from '@slotted/react/prose';

export default function ProseComposition() {
  return (
    <Container size="measure">
      <Prose render={(props) => <article {...props} />}>
        <h2>Shipping times</h2>
        <p>
          Orders placed before 14:00 leave the warehouse the same day. Read the{' '}
          <Link href="#returns-policy">returns policy</Link> before you promise a refund.
        </p>
      </Prose>
    </Container>
  );
}
