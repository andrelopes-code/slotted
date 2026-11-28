import { Field, FieldLabel } from '@slotted/react/field';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';

const draft = [
  'Order 48213 left the Reno warehouse on 3 March.',
  'The carrier scanned it in Sacramento on 4 March.',
  'It missed the delivery window on 5 March.',
  'A replacement ships today at no charge.',
  'Tracking updates arrive by email.',
  'Reply here if the address changed.',
].join('\n');

export default function PromptComposerGrowthExample() {
  return (
    <Field>
      <FieldLabel>Customer update</FieldLabel>
      <PromptComposer defaultValue={draft}>
        <PromptComposerInput maxRows={4} rows={2} />
        <PromptComposerFooter>
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>
    </Field>
  );
}
