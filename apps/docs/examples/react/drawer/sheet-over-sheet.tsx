import { useState } from 'react';

import { Button } from '@slotted/react/button';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import {
  Drawer,
  DrawerBack,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from '@slotted/react/drawer';
import { Inline } from '@slotted/react/inline';
import { Radio, RadioGroup } from '@slotted/react/radio-group';
import { Stack } from '@slotted/react/stack';

const CARRIERS = ['UPS Ground', 'FedEx Express Saver', 'USPS Priority Mail'];

export default function DrawerSheetOverSheet() {
  const [carrier, setCarrier] = useState('UPS Ground');
  const [choosing, setChoosing] = useState(false);
  const [draft, setDraft] = useState(carrier);

  const handleChoosingChange = (next: boolean) => {
    if (next) setDraft(carrier);
    setChoosing(next);
  };

  const handleUse = () => {
    setCarrier(draft);
    setChoosing(false);
  };

  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={(props) => (
          <Button {...props} tone="secondary" variant="outline">
            View shipment SH-4471
          </Button>
        )}
      />
      <DrawerPanel>
        <DrawerHeader>
          <DrawerTitle>Shipment SH-4471</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Stack gap={5}>
            <DescriptionList>
              <DescriptionListItem>
                <DescriptionListTerm>Destination</DescriptionListTerm>
                <DescriptionListDescription>Reno, NV</DescriptionListDescription>
              </DescriptionListItem>
              <DescriptionListItem>
                <DescriptionListTerm>Carrier</DescriptionListTerm>
                <DescriptionListDescription>{carrier}</DescriptionListDescription>
              </DescriptionListItem>
            </DescriptionList>
            <Inline>
              <Drawer open={choosing} onOpenChange={handleChoosingChange} side="bottom">
                <DrawerTrigger
                  render={(props) => (
                    <Button {...props} size="sm" tone="secondary" variant="outline">
                      Change carrier
                    </Button>
                  )}
                />
                <DrawerPanel>
                  <DrawerHeader>
                    <DrawerBack />
                    <DrawerTitle>Carrier</DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody>
                    <RadioGroup aria-label="Carrier" value={draft} onValueChange={setDraft}>
                      {CARRIERS.map((name) => (
                        <Radio key={name} value={name}>
                          {name}
                        </Radio>
                      ))}
                    </RadioGroup>
                  </DrawerBody>
                  <DrawerFooter>
                    <Button onClick={handleUse}>Use carrier</Button>
                  </DrawerFooter>
                </DrawerPanel>
              </Drawer>
            </Inline>
          </Stack>
        </DrawerBody>
      </DrawerPanel>
    </Drawer>
  );
}
