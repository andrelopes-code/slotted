import { Component } from '@angular/core';
import {
  SlNavigationMenu,
  SlNavigationMenuContent,
  SlNavigationMenuItem,
  SlNavigationMenuLink,
  SlNavigationMenuLinks,
  SlNavigationMenuList,
  SlNavigationMenuTrigger,
} from '@slotted/angular/navigation-menu';

@Component({
  selector: 'app-navigation-menu-vertical',
  imports: [
    SlNavigationMenu,
    SlNavigationMenuContent,
    SlNavigationMenuItem,
    SlNavigationMenuLink,
    SlNavigationMenuLinks,
    SlNavigationMenuList,
    SlNavigationMenuTrigger,
  ],
  template: `
    <nav slNavigationMenu aria-label="Sections" value="finance" orientation="vertical">
      <ul slNavigationMenuList>
        <li slNavigationMenuItem value="dashboard">
          <a slNavigationMenuLink href="#dashboard">Dashboard</a>
        </li>
        <li slNavigationMenuItem value="operations">
          <button slNavigationMenuTrigger>Operations</button>
          <div slNavigationMenuContent>
            <ul slNavigationMenuLinks>
              <li><a slNavigationMenuLink href="#receipts">Receipts</a></li>
              <li><a slNavigationMenuLink href="#pickups">Pickups</a></li>
              <li><a slNavigationMenuLink href="#stock-counts">Stock counts</a></li>
              <li><a slNavigationMenuLink href="#carriers">Carriers</a></li>
            </ul>
          </div>
        </li>
        <li slNavigationMenuItem value="finance">
          <button slNavigationMenuTrigger>Finance</button>
          <div slNavigationMenuContent>
            <ul slNavigationMenuLinks>
              <li><a slNavigationMenuLink href="#invoices">Invoices</a></li>
              <li><a slNavigationMenuLink href="#payments">Payments</a></li>
              <li><a slNavigationMenuLink href="#credit-notes">Credit notes</a></li>
              <li><a slNavigationMenuLink href="#reconciliation">Reconciliation</a></li>
            </ul>
          </div>
        </li>
      </ul>
    </nav>
  `,
})
export class NavigationMenuVertical {}
