import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuLinks,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@slotted/react/navigation-menu';

export default function NavigationMenuVertical() {
  return (
    <NavigationMenu aria-label="Sections" defaultValue="finance" orientation="vertical">
      <NavigationMenuList>
        <NavigationMenuItem value="dashboard">
          <NavigationMenuLink href="#dashboard">Dashboard</NavigationMenuLink>
        </NavigationMenuItem>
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
      </NavigationMenuList>
    </NavigationMenu>
  );
}
