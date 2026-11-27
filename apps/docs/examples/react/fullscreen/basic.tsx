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

const REGIONS = [
  { term: 'Northern Europe', value: '€2.41M' },
  { term: 'DACH', value: '€1.76M' },
  { term: 'Iberia', value: '€1.18M' },
  { term: 'Nordics', value: '€0.94M' },
];

export default function FullscreenBasicExample() {
  return (
    <Fullscreen>
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Revenue by region
            </Heading>
            <FullscreenTrigger />
          </Inline>
        </CardHeader>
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
    </Fullscreen>
  );
}
