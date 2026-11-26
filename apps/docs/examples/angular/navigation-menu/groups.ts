import { Component } from '@angular/core';
import { SlButtonLink } from '@slotted/angular/button';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import {
  SlNavigationMenu,
  SlNavigationMenuContent,
  SlNavigationMenuFooter,
  SlNavigationMenuGroup,
  SlNavigationMenuGroupLabel,
  SlNavigationMenuItem,
  SlNavigationMenuLink,
  SlNavigationMenuLinks,
  SlNavigationMenuList,
  SlNavigationMenuTrigger,
} from '@slotted/angular/navigation-menu';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-navigation-menu-groups',
  imports: [
    SlButtonLink,
    SlCard,
    SlCardBody,
    SlHeading,
    SlNavigationMenu,
    SlNavigationMenuContent,
    SlNavigationMenuFooter,
    SlNavigationMenuGroup,
    SlNavigationMenuGroupLabel,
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
      <nav slNavigationMenu aria-label="Orders" value="orders">
        <ul slNavigationMenuList>
          <li slNavigationMenuItem value="orders">
            <button slNavigationMenuTrigger>Orders</button>
            <div slNavigationMenuContent columns="3">
              <div slNavigationMenuGroup>
                <div slNavigationMenuGroupLabel>By warehouse</div>
                <ul slNavigationMenuLinks>
                  <li><a slNavigationMenuLink href="#rotterdam">Rotterdam</a></li>
                  <li><a slNavigationMenuLink href="#antwerp">Antwerp</a></li>
                  <li><a slNavigationMenuLink href="#hamburg">Hamburg</a></li>
                </ul>
              </div>
              <div slNavigationMenuGroup>
                <div slNavigationMenuGroupLabel>By carrier</div>
                <ul slNavigationMenuLinks>
                  <li><a slNavigationMenuLink href="#maersk">Maersk</a></li>
                  <li><a slNavigationMenuLink href="#dhl">DHL Freight</a></li>
                  <li><a slNavigationMenuLink href="#schenker">DB Schenker</a></li>
                </ul>
              </div>
              <div slNavigationMenuGroup>
                <div slNavigationMenuGroupLabel>By status</div>
                <ul slNavigationMenuLinks>
                  <li><a slNavigationMenuLink href="#open">Open</a></li>
                  <li><a slNavigationMenuLink href="#late">Late</a></li>
                  <li><a slNavigationMenuLink href="#delivered">Delivered</a></li>
                </ul>
              </div>
              <div slNavigationMenuFooter>
                <span slText size="xs" tone="muted">New: late orders by carrier.</span
                ><a slButtonLink href="#orders" size="sm">See all orders</a>
              </div>
            </div>
          </li>
          <li slNavigationMenuItem value="suppliers">
            <a slNavigationMenuLink href="#suppliers">Suppliers</a>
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
export class NavigationMenuGroups {}
