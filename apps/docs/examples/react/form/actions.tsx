import { Button } from '@slotted/react/button';
import { Form, FormActions } from '@slotted/react/form';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function FormActionsExample() {
  return (
    <Form>
      <Stack gap={5}>
        <Text size="sm" tone="muted">
          end, the default
        </Text>
        <FormActions align="end">
          <Button tone="secondary" type="button" variant="ghost">
            Cancel
          </Button>
          <Button type="button">Save changes</Button>
        </FormActions>
        <Text size="sm" tone="muted">
          start
        </Text>
        <FormActions align="start">
          <Button type="button">Save changes</Button>
          <Button tone="secondary" type="button" variant="ghost">
            Cancel
          </Button>
        </FormActions>
        <Text size="sm" tone="muted">
          between
        </Text>
        <FormActions align="between">
          <Button tone="danger" type="button" variant="ghost">
            Discard draft
          </Button>
          <Button type="button">Save draft</Button>
        </FormActions>
        <Text size="sm" tone="muted">
          stretch
        </Text>
        <FormActions align="stretch">
          <Button tone="secondary" type="button" variant="outline">
            Cancel
          </Button>
          <Button type="button">Save changes</Button>
        </FormActions>
      </Stack>
    </Form>
  );
}
