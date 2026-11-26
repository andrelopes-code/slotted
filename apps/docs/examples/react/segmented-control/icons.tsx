import { Glyph } from '@slotted/react/icon';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlIcons() {
  return (
    <SegmentedControl aria-label="Shipment status" defaultValue="shipped">
      <Segment icon={<Glyph name="clock" />} value="pending">
        Pending
      </Segment>
      <Segment icon={<Glyph name="check" />} value="shipped">
        Shipped
      </Segment>
      <Segment icon={<Glyph name="circle-x" />} value="cancelled">
        Cancelled
      </Segment>
    </SegmentedControl>
  );
}
