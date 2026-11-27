import { Card, CardBody } from '@slotted/react/card';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Fullscreen, FullscreenContent, FullscreenTrigger } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Heading, Text } from '@slotted/react/typography';

const REGIONS = [
  { term: 'Northern Europe', value: '€2.41M' },
  { term: 'DACH', value: '€1.76M' },
  { term: 'Iberia', value: '€1.18M' },
  { term: 'Nordics', value: '€0.94M' },
];

export default function FullscreenContentExample() {
  return (
    <Fullscreen>
      <Inline align="center" justify="between">
        <Heading level={2} size="md">
          Q3 revenue by region
        </Heading>
        <FullscreenTrigger />
      </Inline>

      <FullscreenContent>
        <Card>
          <CardBody>
            <DescriptionList>
              {REGIONS.map(({ term, value }) => (
                <DescriptionListItem key={term}>
                  <DescriptionListTerm>{term}</DescriptionListTerm>
                  <DescriptionListDescription>{value}</DescriptionListDescription>
                </DescriptionListItem>
              ))}
            </DescriptionList>
          </CardBody>
        </Card>
      </FullscreenContent>

      <Text size="sm" tone="muted">
        Source: accounting close.
      </Text>
    </Fullscreen>
  );
}
