import { Markdown } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SOURCE = `Track the shipment on the [carrier portal](https://portal.harborline.example/tracking), or read the [return policy](https://northwind.example/returns) and the [dock schedule](/docks/schedule).`;

const isNorthwindInternal = (href: string) =>
  !/^https?:\/\//.test(href) || href.startsWith('https://northwind.example');

export default function MarkdownLinks() {
  return (
    <Stack gap={5}>
      <Text size="sm" tone="muted">
        Default
      </Text>
      <Markdown size="md" source={SOURCE} />

      <Text size="sm" tone="muted">
        external same-tab
      </Text>
      <Markdown external="same-tab" size="md" source={SOURCE} />

      <Text size="sm" tone="muted">
        isExternal
      </Text>
      <Markdown isExternal={(href) => !isNorthwindInternal(href)} size="md" source={SOURCE} />
    </Stack>
  );
}
