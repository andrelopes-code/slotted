import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { createToaster, ToastRegion } from '@slotted/react/toast';

const SHIPMENTS = ['SH-2201', 'SH-2202', 'SH-2203'];
/* A queue for this example. The shared `toast` serves the whole application. */
const toaster = createToaster();

export default function ToastPhone() {
  return (
    <>
      <ToastRegion toaster={toaster} placement="bottom" />
      <Stack gap={3}>
        <Field>
          <FieldLabel>Delivery note</FieldLabel>
          <TextField defaultValue="Leave at dock 4 before noon" />
        </Field>
        <Inline gap={2}>
          <Button
            onClick={() =>
              toaster.show({
                title: 'Note saved',
                description: 'The driver sees it on the next stop.',
                tone: 'success',
              })
            }
          >
            Save the note
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              SHIPMENTS.forEach((shipment) =>
                toaster.show({ title: `${shipment} received`, tone: 'success', duration: 0 }),
              )
            }
          >
            Receive three shipments
          </Button>
        </Inline>
      </Stack>
    </>
  );
}
