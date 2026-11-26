import { Card, CardBody } from '@slotted/react/card';
import { Glyph } from '@slotted/react/icon';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuDescription,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLabel,
  NavigationMenuLink,
  NavigationMenuLinks,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@slotted/react/navigation-menu';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function NavigationMenuRich() {
  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="Warehouse" defaultValue="operations" arrow>
        <NavigationMenuList>
          <NavigationMenuItem value="operations">
            <NavigationMenuTrigger>Operations</NavigationMenuTrigger>
            <NavigationMenuContent columns={2}>
              <NavigationMenuLinks>
                <li>
                  <NavigationMenuLink href="#receipts">
                    <NavigationMenuIcon>
                      <Glyph name="inbox" />
                    </NavigationMenuIcon>
                    <NavigationMenuLabel>Receipts</NavigationMenuLabel>
                    <NavigationMenuDescription>
                      Goods in by purchase order and carrier.
                    </NavigationMenuDescription>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#pickups">
                    <NavigationMenuIcon>
                      <Glyph name="calendar" />
                    </NavigationMenuIcon>
                    <NavigationMenuLabel>Pickups</NavigationMenuLabel>
                    <NavigationMenuDescription>
                      Loading windows and scheduled departures.
                    </NavigationMenuDescription>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#stock-counts">
                    <NavigationMenuIcon>
                      <Glyph name="file-spreadsheet" />
                    </NavigationMenuIcon>
                    <NavigationMenuLabel>Stock counts</NavigationMenuLabel>
                    <NavigationMenuDescription>
                      Cycle counts and variances by location.
                    </NavigationMenuDescription>
                  </NavigationMenuLink>
                </li>
                <li>
                  <NavigationMenuLink href="#forecast">
                    <NavigationMenuIcon>
                      <Glyph name="trending-up" />
                    </NavigationMenuIcon>
                    <NavigationMenuLabel>Forecast</NavigationMenuLabel>
                    <NavigationMenuDescription>
                      Demand by warehouse for the next 12 weeks.
                    </NavigationMenuDescription>
                  </NavigationMenuLink>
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
