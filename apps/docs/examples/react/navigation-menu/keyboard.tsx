import { useRef } from 'react';

import { Button } from '@slotted/react/button';
import { Card, CardBody } from '@slotted/react/card';
import { Inline } from '@slotted/react/inline';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinks,
  NavigationMenuList,
  NavigationMenuTrigger,
  type NavigationMenuHandle,
} from '@slotted/react/navigation-menu';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function NavigationMenuKeyboard() {
  const menu = useRef<NavigationMenuHandle>(null);

  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="Main" ref={menu}>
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
      <Inline gap={2}>
        <Button onClick={() => menu.current?.focus('operations')} size="sm" variant="outline">
          Focus Operations
        </Button>
        <Button onClick={() => menu.current?.open('finance')} size="sm" variant="outline">
          Open Finance
        </Button>
      </Inline>
      <Card>
        <CardBody>
          <Stack gap={2}>
            <Heading level={3} size="md">
              Today at the Rotterdam warehouse
            </Heading>
            <Text size="sm" tone="muted">
              14 receipts waiting for putaway.
            </Text>
            <Text size="sm" tone="muted">
              32 pickups scheduled before 6 pm.
            </Text>
            <Text size="sm" tone="muted">
              3 stock counts open.
            </Text>
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}
