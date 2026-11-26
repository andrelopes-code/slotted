import { Component, signal } from '@angular/core';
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
  selector: 'app-navigation-menu-controlled',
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
      <nav
        slNavigationMenu
        aria-label="Main"
        [(value)]="value"
        (valueChangeRequest)="handleRequest($event)"
      >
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
            <h3 slHeading size="md">Latest requests</h3>
            <p slText size="sm" tone="muted">
              {{ log().length === 0 ? 'Open a section.' : log().join(' — ') }}
            </p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class NavigationMenuControlled {
  protected readonly value = signal<string | null>(null);
  protected readonly log = signal<string[]>([]);

  protected handleRequest(request: { reason: string; value: string | null }) {
    this.log.update((entries) =>
      [`${request.value ?? 'none'} · ${request.reason}`, ...entries].slice(0, 3),
    );
  }
}
