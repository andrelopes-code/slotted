import { Bubble, BubbleContent } from '@slotted/react/message';
import { Stack } from '@slotted/react/stack';

export default function MessagePaintingExample() {
  return (
    <Stack gap={3}>
      <Bubble variant="solid" tone="accent">
        <BubbleContent>Solid accent: order 4821 is ready to ship.</BubbleContent>
      </Bubble>
      <Bubble variant="soft" tone="secondary">
        <BubbleContent>Soft secondary: the carrier confirmed pickup at 14:00.</BubbleContent>
      </Bubble>
      <Bubble variant="outline" tone="info">
        <BubbleContent>Outline info: the customs form was attached to the shipment.</BubbleContent>
      </Bubble>
      <Bubble variant="plain" tone="success">
        <BubbleContent>Plain success: payout 7731 settled with the bank.</BubbleContent>
      </Bubble>
      <Bubble variant="soft" tone="warning">
        <BubbleContent>
          Soft warning: stock for SKU 2208 falls below its reorder point.
        </BubbleContent>
      </Bubble>
      <Bubble variant="solid" tone="danger">
        <BubbleContent>Solid danger: step 5 failed and the worker did not come back.</BubbleContent>
      </Bubble>
    </Stack>
  );
}
