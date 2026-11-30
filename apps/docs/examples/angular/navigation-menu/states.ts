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
} from '@slotted/angular/navigation-menu';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-navigation-menu-states',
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
  template: `
    <div slStack [gap]="4">
      <nav slNavigationMenu aria-label="States">
        <ul slNavigationMenuList>
          <li slNavigationMenuItem value="dashboard">
            <a slNavigationMenuLink href="#dashboard" current>Dashboard</a>
          </li>
          <li slNavigationMenuItem value="orders">
            <button slNavigationMenuTrigger>Orders</button>
            <div slNavigationMenuContent>
              <ul slNavigationMenuLinks>
                <li><a slNavigationMenuLink href="#open-orders">Open orders</a></li>
                <li><a slNavigationMenuLink href="#late-orders">Late orders</a></li>
              </ul>
            </div>
          </li>
          <li slNavigationMenuItem disabled value="suppliers">
            <button slNavigationMenuTrigger>Suppliers</button>
            <div slNavigationMenuContent>
              <ul slNavigationMenuLinks>
                <li><a slNavigationMenuLink href="#supplier-list">Supplier list</a></li>
                <li><a slNavigationMenuLink href="#purchase-orders">Purchase orders</a></li>
              </ul>
            </div>
          </li>
          <li slNavigationMenuItem value="archive">
            <a slNavigationMenuLink href="#archive" disabled>Archive</a>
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
export class NavigationMenuStates {}
