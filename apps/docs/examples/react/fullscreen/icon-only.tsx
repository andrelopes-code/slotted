import { Card, CardBody, CardHeader } from '@slotted/react/card';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Heading } from '@slotted/react/typography';

const DOCKS = [
  { term: 'Dock 1', value: 'Inbound, 06:00' },
  { term: 'Dock 2', value: 'Outbound, 08:30' },
  { term: 'Dock 3', value: 'Returns, 11:15' },
];

export default function FullscreenIconOnlyExample() {
  return (
    <Fullscreen>
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Dock schedule
            </Heading>
            <FullscreenTrigger iconOnly variant="outline" />
          </Inline>
        </CardHeader>
        <CardBody>
          <DescriptionList>
            {DOCKS.map(({ term, value }) => (
              <DescriptionListItem key={term}>
                <DescriptionListTerm>{term}</DescriptionListTerm>
                <DescriptionListDescription>{value}</DescriptionListDescription>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </CardBody>
      </Card>
    </Fullscreen>
  );
}
