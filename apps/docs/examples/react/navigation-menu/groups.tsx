import { ButtonLink } from '@slotted/react/button';
import { Card, CardBody } from '@slotted/react/card';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuFooter,
  NavigationMenuGroup,
  NavigationMenuGroupLabel,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinks,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@slotted/react/navigation-menu';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function NavigationMenuGroups() {
  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="Orders" defaultValue="orders">
        <NavigationMenuList>
          <NavigationMenuItem value="orders">
            <NavigationMenuTrigger>Orders</NavigationMenuTrigger>
            <NavigationMenuContent columns={3}>
              <NavigationMenuGroup>
                <NavigationMenuGroupLabel>By warehouse</NavigationMenuGroupLabel>
                <NavigationMenuLinks>
                  <li>
                    <NavigationMenuLink href="#rotterdam">Rotterdam</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#antwerp">Antwerp</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#hamburg">Hamburg</NavigationMenuLink>
                  </li>
                </NavigationMenuLinks>
              </NavigationMenuGroup>
              <NavigationMenuGroup>
                <NavigationMenuGroupLabel>By carrier</NavigationMenuGroupLabel>
                <NavigationMenuLinks>
                  <li>
                    <NavigationMenuLink href="#maersk">Maersk</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#dhl">DHL Freight</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#schenker">DB Schenker</NavigationMenuLink>
                  </li>
                </NavigationMenuLinks>
              </NavigationMenuGroup>
              <NavigationMenuGroup>
                <NavigationMenuGroupLabel>By status</NavigationMenuGroupLabel>
                <NavigationMenuLinks>
                  <li>
                    <NavigationMenuLink href="#open">Open</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#late">Late</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="#delivered">Delivered</NavigationMenuLink>
                  </li>
                </NavigationMenuLinks>
              </NavigationMenuGroup>
              <NavigationMenuFooter>
                <Text size="xs" tone="muted">
                  New: late orders by carrier.
                </Text>
                <ButtonLink href="#orders" size="sm">
                  See all orders
                </ButtonLink>
              </NavigationMenuFooter>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="suppliers">
            <NavigationMenuLink href="#suppliers">Suppliers</NavigationMenuLink>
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
