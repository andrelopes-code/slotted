import { useState } from 'react';

import { Card, CardBody } from '@slotted/react/card';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinks,
  NavigationMenuList,
  NavigationMenuTrigger,
  type NavigationMenuValueRequest,
} from '@slotted/react/navigation-menu';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function NavigationMenuControlled() {
  const [value, setValue] = useState<string | null>(null);
  const [log, setLog] = useState<string[]>([]);

  function handleValueChange(next: string | null, request: NavigationMenuValueRequest) {
    setLog((entries) => [`${next ?? 'none'} · ${request.reason}`, ...entries].slice(0, 3));
    setValue(next);
  }

  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="Main" value={value} onValueChange={handleValueChange}>
        <NavigationMenuList>
          <NavigationMenuItem value="operations">
            <NavigationMenuTrigger>Operations</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLinks>
                <li>
                  <NavigationMenuLink href="#receipts">Receipts</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#pickups">Pickups</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#stock-counts">Stock counts</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#carriers">Carriers</NavigationMenuLink>
                </li>
              </NavigationMenuLinks>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="finance">
            <NavigationMenuTrigger>Finance</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLinks>
                <li>
                  <NavigationMenuLink href="#invoices">Invoices</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#payments">Payments</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#credit-notes">Credit notes</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#reconciliation">Reconciliation</NavigationMenuLink>
                </li>
              </NavigationMenuLinks>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="reports">
            <NavigationMenuLink href="#reports">Reports</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Card>
        <CardBody>
          <Stack gap={2}>
            <Heading level={3} size="md">
              Latest requests
            </Heading>
            <Text size="sm" tone="muted">
              {log.length === 0 ? 'Open a section.' : log.join(' — ')}
            </Text>
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}
