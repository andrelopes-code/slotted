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
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-navigation-menu-sizes',
  imports: [
    SlNavigationMenu,
    SlNavigationMenuContent,
    SlNavigationMenuItem,
    SlNavigationMenuLink,
    SlNavigationMenuLinks,
    SlNavigationMenuList,
    SlNavigationMenuTrigger,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <nav slNavigationMenu aria-label="Small" size="sm">
        <ul slNavigationMenuList>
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
          <li slNavigationMenuItem value="reports">
            <a slNavigationMenuLink href="#reports">Reports</a>
          </li>
        </ul>
      </nav>
      <nav slNavigationMenu aria-label="Medium" size="md">
        <ul slNavigationMenuList>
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
          <li slNavigationMenuItem value="reports">
            <a slNavigationMenuLink href="#reports">Reports</a>
          </li>
        </ul>
      </nav>
      <nav slNavigationMenu aria-label="Large" size="lg">
        <ul slNavigationMenuList>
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
          <li slNavigationMenuItem value="reports">
            <a slNavigationMenuLink href="#reports">Reports</a>
          </li>
        </ul>
      </nav>
    </div>
  `,
})
export class NavigationMenuSizes {}
