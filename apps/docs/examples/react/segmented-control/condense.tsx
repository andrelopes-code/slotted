import { Glyph } from '@slotted/react/icon';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlCondense() {
  return (
    <SegmentedControl aria-label="Records" condense="icons" defaultValue="orders">
      <Segment icon={<Glyph name="file-text" />} value="orders">
        Purchase orders
      </Segment>
      <Segment icon={<Glyph name="upload" />} value="shipments">
        Open shipments
      </Segment>
      <Segment icon={<Glyph name="file-spreadsheet" />} value="invoices">
        Unpaid invoices
      </Segment>
      <Segment icon={<Glyph name="rotate-ccw" />} value="returns">
        Return requests
      </Segment>
    </SegmentedControl>
  );
}
