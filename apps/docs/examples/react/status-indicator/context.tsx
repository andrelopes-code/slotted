import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Divider } from '@slotted/react/divider';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';
import { Heading, Text } from '@slotted/react/typography';

export default function StatusIndicatorContext() {
  return (
    <Card>
      <CardHeader>
        <Heading level={2} size="md">
          Platform services
        </Heading>
        <Text size="sm" tone="muted">
          Checked every minute from the Rotterdam hub.
        </Text>
      </CardHeader>
      <CardBody>
        <Stack gap={3}>
          <Inline gap={3} align="center" justify="between">
            <Text size="sm">checkout-api</Text>
            <StatusIndicator size="sm" status="success">
              Healthy
            </StatusIndicator>
          </Inline>
          <Divider />
          <Inline gap={3} align="center" justify="between">
            <Text size="sm">inventory-sync</Text>
            <StatusIndicator size="sm" status="warning">
              Degraded
            </StatusIndicator>
          </Inline>
          <Divider />
          <Inline gap={3} align="center" justify="between">
            <Text size="sm">carrier-gateway</Text>
            <StatusIndicator size="sm" status="danger">
              Failed
            </StatusIndicator>
          </Inline>
          <Divider />
          <Inline gap={3} align="center" justify="between">
            <Text size="sm">search-index</Text>
            <StatusIndicator pulse size="sm" status="info">
              Reindexing
            </StatusIndicator>
          </Inline>
          <Divider />
          <Inline gap={3} align="center" justify="between">
            <Text size="sm">reporting-etl</Text>
            <StatusIndicator size="sm" status="unknown">
              No data
            </StatusIndicator>
          </Inline>
        </Stack>
      </CardBody>
    </Card>
  );
}
