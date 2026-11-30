import { Avatar } from '@slotted/react/avatar';
import { Inline } from '@slotted/react/inline';

export default function AvatarInteractive() {
  return (
    <Inline align="center" gap={4}>
      <Avatar
        name="Maria Chen"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <a {...props} href="#maria-chen" />}
        size="lg"
      />
      <Avatar
        name="Tomas Reyes"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Tomas%20Reyes&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <button {...props} type="button" />}
        size="lg"
      />
      <Avatar
        name="Priya Raman"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Priya%20Raman&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <a {...props} href="#priya-raman" />}
        size="xs"
      />
      <Avatar
        disabled
        name="Samuel Okafor"
        src="https://api.dicebear.com/11.x/lorelei/svg?seed=Samuel%20Okafor&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        render={(props) => <button {...props} disabled type="button" />}
        size="lg"
      />
    </Inline>
  );
}
