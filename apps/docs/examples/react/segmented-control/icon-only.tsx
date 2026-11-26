import { Glyph } from '@slotted/react/icon';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlIconOnly() {
  return (
    <SegmentedControl aria-label="Order date" defaultValue="newest" size="sm">
      <Segment aria-label="Newest first" icon={<Glyph name="arrow-down" />} value="newest" />
      <Segment aria-label="Oldest first" icon={<Glyph name="arrow-up" />} value="oldest" />
    </SegmentedControl>
  );
}
