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

export default function NavigationMenuSizes() {
  return (
    <Stack gap={4}>
      <NavigationMenu aria-label="Small" size="sm">
        <NavigationMenuList>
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
      <NavigationMenu aria-label="Medium" size="md">
        <NavigationMenuList>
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
      <NavigationMenu aria-label="Large" size="lg">
        <NavigationMenuList>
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
    </Stack>
  );
}
