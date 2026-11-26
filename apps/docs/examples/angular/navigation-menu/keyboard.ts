import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-navigation-menu-keyboard',
  imports: [
    SlButton,
    SlCard,
    SlCardBody,
    SlHeading,
    SlInline,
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
      <nav slNavigationMenu aria-label="Main" #menu="slNavigationMenu">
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
      <div slInline [gap]="2">
        <button
          slButton
          size="sm"
          variant="outline"
          type="button"
          (click)="menu.focus('operations')"
        >
          Focus Operations</button
        ><button slButton size="sm" variant="outline" type="button" (click)="menu.open('finance')">
          Open Finance
        </button>
      </div>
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
export class NavigationMenuKeyboard {}
