import { Card, CardBody } from '@slotted/react/card';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinks,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@slotted/react/navigation-menu';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function NavigationMenuStates() {
  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="States">
        <NavigationMenuList>
          <NavigationMenuItem value="dashboard">
            <NavigationMenuLink href="#dashboard" current>
              Dashboard
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem value="orders">
            <NavigationMenuTrigger>Orders</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLinks>
                <li>
                  <NavigationMenuLink href="#open-orders">Open orders</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#late-orders">Late orders</NavigationMenuLink>
                </li>
              </NavigationMenuLinks>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem disabled value="suppliers">
            <NavigationMenuTrigger>Suppliers</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLinks>
                <li>
                  <NavigationMenuLink href="#supplier-list">Supplier list</NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#purchase-orders">Purchase orders</NavigationMenuLink>
                </li>
              </NavigationMenuLinks>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="archive">
            <NavigationMenuLink href="#archive" disabled>
              Archive
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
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
