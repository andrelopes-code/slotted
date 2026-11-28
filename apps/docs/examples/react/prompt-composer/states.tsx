import { Field, FieldError, FieldLabel } from '@slotted/react/field';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';

export default function PromptComposerStatesExample() {
  return (
    <Stack gap={5}>
      <Field invalid required>
        <FieldLabel>Customer message</FieldLabel>
        <PromptComposer defaultValue="Where is my refund?">
          <PromptComposerInput />
          <PromptComposerFooter>
            <PromptComposerSubmit />
          </PromptComposerFooter>
        </PromptComposer>
        <FieldError>Add the order number before sending.</FieldError>
      </Field>

      <Field>
        <FieldLabel>Archived thread</FieldLabel>
        <PromptComposer defaultValue="Order 48213 was refunded on 4 March." readOnly>
          <PromptComposerInput />
          <PromptComposerFooter>
            <PromptComposerSubmit />
          </PromptComposerFooter>
        </PromptComposer>
      </Field>

      <Field>
        <FieldLabel>Closed thread</FieldLabel>
        <PromptComposer disabled>
          <PromptComposerInput />
          <PromptComposerFooter>
            <PromptComposerSubmit />
          </PromptComposerFooter>
        </PromptComposer>
      </Field>
    </Stack>
  );
}
