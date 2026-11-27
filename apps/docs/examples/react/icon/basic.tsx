import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

export default function IconBasicExample() {
  return (
    <Inline align="center" gap={2}>
      <Icon tone="success">
        <Glyph name="circle-check" />
      </Icon>
      <Text>Shipment NW-4821 delivered to Rotterdam</Text>
    </Inline>
  );
}
