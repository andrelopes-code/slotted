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
  selector: 'app-navigation-menu-nested',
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
      <nav slNavigationMenu aria-label="Catalog" value="catalog">
        <ul slNavigationMenuList>
          <li slNavigationMenuItem value="catalog">
            <button slNavigationMenuTrigger>Catalog</button>
            <div slNavigationMenuContent columns="3">
              <div slNavigationMenu value="hardware">
                <ul slNavigationMenuList>
                  <li slNavigationMenuItem value="hardware">
                    <button slNavigationMenuTrigger>Hardware</button>
                    <div slNavigationMenuContent columns="2">
                      <ul slNavigationMenuLinks>
                        <li><a slNavigationMenuLink href="#hand-tools">Hand tools</a></li>
                        <li><a slNavigationMenuLink href="#power-tools">Power tools</a></li>
                        <li><a slNavigationMenuLink href="#measuring">Measuring</a></li>
                        <li><a slNavigationMenuLink href="#cutting">Cutting</a></li>
                      </ul>
                    </div>
                  </li>
                  <li slNavigationMenuItem value="packaging">
                    <button slNavigationMenuTrigger>Packaging</button>
                    <div slNavigationMenuContent columns="2">
                      <ul slNavigationMenuLinks>
                        <li><a slNavigationMenuLink href="#boxes">Boxes</a></li>
                        <li><a slNavigationMenuLink href="#pallets">Pallets</a></li>
                        <li><a slNavigationMenuLink href="#stretch-film">Stretch film</a></li>
                      </ul>
                    </div>
                  </li>
                  <li slNavigationMenuItem value="safety">
                    <button slNavigationMenuTrigger>Safety gear</button>
                    <div slNavigationMenuContent columns="2">
                      <ul slNavigationMenuLinks>
                        <li><a slNavigationMenuLink href="#gloves">Gloves</a></li>
                        <li><a slNavigationMenuLink href="#helmets">Helmets</a></li>
                        <li><a slNavigationMenuLink href="#hi-vis">Hi-vis clothing</a></li>
                      </ul>
                    </div>
                  </li>
                </ul>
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
export class NavigationMenuNested {}
