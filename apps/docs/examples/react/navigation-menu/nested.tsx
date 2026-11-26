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

export default function NavigationMenuNested() {
  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="Catalog" defaultValue="catalog">
        <NavigationMenuList>
          <NavigationMenuItem value="catalog">
            <NavigationMenuTrigger>Catalog</NavigationMenuTrigger>
            <NavigationMenuContent columns={3}>
              <NavigationMenu defaultValue="hardware">
                <NavigationMenuList>
                  <NavigationMenuItem value="hardware">
                    <NavigationMenuTrigger>Hardware</NavigationMenuTrigger>
                    <NavigationMenuContent columns={2}>
                      <NavigationMenuLinks>
                        <li>
                          <NavigationMenuLink href="#hand-tools">Hand tools</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#power-tools">Power tools</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#measuring">Measuring</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#cutting">Cutting</NavigationMenuLink>
                        </li>
                      </NavigationMenuLinks>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem value="packaging">
                    <NavigationMenuTrigger>Packaging</NavigationMenuTrigger>
                    <NavigationMenuContent columns={2}>
                      <NavigationMenuLinks>
                        <li>
                          <NavigationMenuLink href="#boxes">Boxes</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#pallets">Pallets</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#stretch-film">Stretch film</NavigationMenuLink>
                        </li>
                      </NavigationMenuLinks>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem value="safety">
                    <NavigationMenuTrigger>Safety gear</NavigationMenuTrigger>
                    <NavigationMenuContent columns={2}>
                      <NavigationMenuLinks>
                        <li>
                          <NavigationMenuLink href="#gloves">Gloves</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#helmets">Helmets</NavigationMenuLink>
                        </li>
                        <li>
                          <NavigationMenuLink href="#hi-vis">Hi-vis clothing</NavigationMenuLink>
                        </li>
                      </NavigationMenuLinks>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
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
