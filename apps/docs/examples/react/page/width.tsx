import { Card, CardBody } from '@slotted/react/card';
import { Page, PageBody } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WIDTHS = ['measure', 'content', 'wide', 'full', 'bleed'] as const;

export default function PageWidthExample() {
  return (
    <Stack gap={6}>
      {WIDTHS.map((width) => (
        <Page key={width} landmark="none" width={width}>
          <PageBody>
            <Card>
              <CardBody>
                <Text>{width}</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
      ))}
    </Stack>
  );
}
