import { Card, CardBody } from '@slotted/react/card';
import { Page, PageBody } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const INSETS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export default function PageInsetExample() {
  return (
    <Stack gap={4}>
      {INSETS.map((inset) => (
        <Page key={inset} inset={inset} landmark="none" width="content">
          <PageBody>
            <Card>
              <CardBody>
                <Text>Inset {inset}</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
      ))}
    </Stack>
  );
}
