import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import {
  SlNavigationMenu,
  SlNavigationMenuContent,
  SlNavigationMenuItem,
  SlNavigationMenuLink,
  SlNavigationMenuLinks,
  SlNavigationMenuList,
  SlNavigationMenuTrigger,
  provideNavigationMenuDefaults,
} from '@slotted/angular/navigation-menu';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-navigation-menu-defaults',
  imports: [
    SlCard,
    SlCardBody,
    SlHeading,
    SlNavigationMenu,
    SlNavigationMenuContent,
    SlNavigationMenuItem,
    SlNavigationMenuLink,
    SlNavigationMenuLinks,
    SlNavigationMenuList,
    SlNavigationMenuTrigger,
    SlStack,
    SlText,
  ],
  providers: [provideNavigationMenuDefaults({ arrow: true, openDelay: 50, size: 'sm' })],
  template: `
    <div slStack [gap]="4">
      <nav slNavigationMenu aria-label="Main">
        <ul slNavigationMenuList>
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
          <li slNavigationMenuItem value="reports">
            <a slNavigationMenuLink href="#reports">Reports</a>
          </li>
        </ul>
      </nav>
      <div slCard>
        <div slCardBody>
          <div slStack [gap]="2">
            <h3 slHeading size="md">Today at the Rotterdam warehouse</h3>
            <p slText size="sm" tone="muted">14 receipts waiting for putaway.</p>
            <p slText size="sm" tone="muted">32 pickups scheduled before 6 pm.</p>
            <p slText size="sm" tone="muted">3 stock counts open.</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class NavigationMenuDefaults {}
