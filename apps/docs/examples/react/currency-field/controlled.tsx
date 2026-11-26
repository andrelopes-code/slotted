import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';

interface Charge {
  minorUnits: number | null;
  value: number | null;
}

export default function CurrencyFieldControlled() {
  const [charge, setCharge] = useState<Charge>({ minorUnits: 148050, value: 1480.5 });

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Amount to charge</FieldLabel>
        <CurrencyField
          allowEmpty
          currency="USD"
          min={0}
          onValueChange={(value, request) => setCharge({ minorUnits: request.minorUnits, value })}
          value={charge.value}
        />
      </Field>
      <Inline gap={3} justify="between">
        <span>
          {charge.minorUnits === null
            ? 'Nothing to charge'
            : `Gateway amount: ${charge.minorUnits}`}
        </span>
        <Button
          disabled={charge.value === null}
          onClick={() => setCharge({ minorUnits: null, value: null })}
          variant="outline"
        >
          Clear
        </Button>
      </Inline>
    </Stack>
  );
}
