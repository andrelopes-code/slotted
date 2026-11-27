import { Section, SectionBody } from '@slotted/react/section';
import { Text } from '@slotted/react/typography';

export default function SectionUnnamedExample() {
  return (
    <Section>
      <SectionBody>
        <Text>
          A section with no heading is a plain section element: it has no accessible name and is not
          listed among the page landmarks.
        </Text>
      </SectionBody>
    </Section>
  );
}
