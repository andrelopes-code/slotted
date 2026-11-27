import { Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

export default function IconArtworkExample() {
  return (
    <Inline align="center" gap={3}>
      <Icon size="lg" tone="accent">
        <svg
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 7l9-4 9 4-9 4-9-4z" />
          <path d="M3 7v10l9 4 9-4V7" />
          <path d="M12 11v10" />
        </svg>
      </Icon>
      <Text>Pallet 7 of 12 loaded</Text>
    </Inline>
  );
}
