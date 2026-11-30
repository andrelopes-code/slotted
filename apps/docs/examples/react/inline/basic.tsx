import { Avatar } from '@slotted/react/avatar';
import { Badge } from '@slotted/react/badge';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

export default function InlineBasic() {
  return (
    <Inline>
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
      />
      <Text weight="semibold">Maria Chen</Text>
      <Badge tone="success">Approver</Badge>
      <Badge tone="info">Finance</Badge>
    </Inline>
  );
}
