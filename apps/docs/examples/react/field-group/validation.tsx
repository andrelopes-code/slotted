import { useState, type SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Checkbox } from '@slotted/react/checkbox';
import {
  FieldGroup,
  FieldGroupContent,
  FieldGroupError,
  FieldGroupLegend,
} from '@slotted/react/field-group';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';

export default function FieldGroupValidation() {
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const channels = new FormData(event.currentTarget).getAll('channel');
    setError(channels.length === 0 ? 'Select at least one channel.' : '');
    setSaved(channels.length > 0);
  };

  return (
    <form noValidate onSubmit={submit}>
      <Stack gap={4}>
        <FieldGroup required invalid={error !== '' ? true : undefined}>
          <FieldGroupLegend>Alert channels</FieldGroupLegend>
          <FieldGroupError live="assertive" reserve>
            {error}
          </FieldGroupError>
          <FieldGroupContent>
            <Stack gap={2}>
              <Checkbox name="channel" value="email">
                Email
              </Checkbox>
              <Checkbox name="channel" value="text">
                Text message
              </Checkbox>
            </Stack>
          </FieldGroupContent>
        </FieldGroup>
        <Inline gap={3} align="center">
          <Button type="submit">Save alerts</Button>
          {saved ? <span role="status">Saved.</span> : null}
        </Inline>
      </Stack>
    </form>
  );
}
