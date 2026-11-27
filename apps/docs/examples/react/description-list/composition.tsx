import { Badge } from '@slotted/react/badge';
import { Card, CardBody, CardHeader } from '@slotted/react/card';
import {
  DescriptionList,
  DescriptionListDefaultsProvider,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Link } from '@slotted/react/link';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function DescriptionListCompositionExample() {
  return (
    <Card>
      <CardHeader>
        <Heading level={2} size="md">
          Meridian Packaging
        </Heading>
        <Text size="sm" tone="muted">
          Supplier account
        </Text>
      </CardHeader>
      <CardBody>
        <DescriptionListDefaultsProvider termWidth="10rem" variant="ruled">
          <Stack gap={6}>
            <DescriptionList>
              <DescriptionListItem>
                <DescriptionListTerm>Status</DescriptionListTerm>
                <DescriptionListDescription>
                  <Badge tone="success" variant="soft">
                    Active
                  </Badge>
                </DescriptionListDescription>
              </DescriptionListItem>

              <DescriptionListItem>
                <DescriptionListTerm>Compliance review</DescriptionListTerm>
                <DescriptionListDescription>
                  <Badge tone="warning" variant="soft">
                    Due 30 April
                  </Badge>
                </DescriptionListDescription>
              </DescriptionListItem>

              <DescriptionListItem>
                <DescriptionListTerm>Portal</DescriptionListTerm>
                <DescriptionListDescription>
                  <Link href="#supplier-portal">meridian.example/portal</Link>
                </DescriptionListDescription>
              </DescriptionListItem>
            </DescriptionList>

            <DescriptionList variant="plain">
              <DescriptionListItem>
                <DescriptionListTerm>Payment terms</DescriptionListTerm>
                <DescriptionListDescription>Net 30</DescriptionListDescription>
              </DescriptionListItem>

              <DescriptionListItem>
                <DescriptionListTerm>Currency</DescriptionListTerm>
                <DescriptionListDescription>EUR</DescriptionListDescription>
              </DescriptionListItem>
            </DescriptionList>
          </Stack>
        </DescriptionListDefaultsProvider>
      </CardBody>
    </Card>
  );
}
