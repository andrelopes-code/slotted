import { useState } from 'react';
import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuRadioItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonChoices,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';
import { Text } from '@slotted/react/typography';

const METHODS = [
  { value: 'transfer', choice: 'Bank transfer', action: 'Pay by bank transfer' },
  { value: 'card', choice: 'Corporate card', action: 'Pay by corporate card' },
  { value: 'cash', choice: 'Petty cash', action: 'Pay from petty cash' },
];

export default function SplitButtonRemember() {
  const [method, setMethod] = useState('transfer');
  const [last, setLast] = useState('Invoice 3318 is unpaid.');
  const current = METHODS.find((option) => option.value === method);

  return (
    <Inline align="center" gap={3} wrap="wrap">
      <SplitButton onValueChange={setMethod} remember value={method}>
        <SplitButtonPrimary onClick={() => setLast(`Invoice 3318 paid: ${current?.choice}.`)}>
          {current?.action}
        </SplitButtonPrimary>
        <SplitButtonMenu>
          <SplitButtonMenuTrigger aria-label="More payment methods" />
          <MenuContent>
            <SplitButtonChoices aria-label="Payment method">
              {METHODS.map((option) => (
                <MenuRadioItem key={option.value} value={option.value}>
                  {option.choice}
                </MenuRadioItem>
              ))}
            </SplitButtonChoices>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
      <Text size="sm" tone="muted">
        {last}
      </Text>
    </Inline>
  );
}
