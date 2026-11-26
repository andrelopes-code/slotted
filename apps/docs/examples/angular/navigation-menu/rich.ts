import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlGlyph } from '@slotted/angular/icon';
import {
  SlNavigationMenu,
  SlNavigationMenuContent,
  SlNavigationMenuDescription,
  SlNavigationMenuIcon,
  SlNavigationMenuItem,
  SlNavigationMenuLabel,
  SlNavigationMenuLink,
  SlNavigationMenuLinks,
  SlNavigationMenuList,
  SlNavigationMenuTrigger,
} from '@slotted/angular/navigation-menu';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-navigation-menu-rich',
  imports: [
    SlCard,
    SlCardBody,
    SlGlyph,
    SlHeading,
    SlNavigationMenu,
    SlNavigationMenuContent,
    SlNavigationMenuDescription,
    SlNavigationMenuIcon,
    SlNavigationMenuItem,
    SlNavigationMenuLabel,
    SlNavigationMenuLink,
    SlNavigationMenuLinks,
    SlNavigationMenuList,
    SlNavigationMenuTrigger,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <nav slNavigationMenu aria-label="Warehouse" value="operations" arrow>
        <ul slNavigationMenuList>
          <li slNavigationMenuItem value="operations">
            <button slNavigationMenuTrigger>Operations</button>
            <div slNavigationMenuContent columns="2">
              <ul slNavigationMenuLinks>
                <li>
                  <a slNavigationMenuLink href="#receipts"
                    ><span slNavigationMenuIcon><svg slGlyph name="inbox"></svg></span
                    ><span slNavigationMenuLabel>Receipts</span
                    ><span slNavigationMenuDescription
                      >Goods in by purchase order and carrier.</span
                    ></a
                  >
                </li>
                <li>
                  <a slNavigationMenuLink href="#pickups"
                    ><span slNavigationMenuIcon><svg slGlyph name="calendar"></svg></span
                    ><span slNavigationMenuLabel>Pickups</span
                    ><span slNavigationMenuDescription
                      >Loading windows and scheduled departures.</span
                    ></a
                  >
                </li>
                <li>
                  <a slNavigationMenuLink href="#stock-counts"
                    ><span slNavigationMenuIcon><svg slGlyph name="file-spreadsheet"></svg></span
                    ><span slNavigationMenuLabel>Stock counts</span
                    ><span slNavigationMenuDescription
                      >Cycle counts and variances by location.</span
                    ></a
                  >
                </li>
                <li>
                  <a slNavigationMenuLink href="#forecast"
                    ><span slNavigationMenuIcon><svg slGlyph name="trending-up"></svg></span
                    ><span slNavigationMenuLabel>Forecast</span
                    ><span slNavigationMenuDescription
                      >Demand by warehouse for the next 12 weeks.</span
                    ></a
                  >
                </li>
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
export class NavigationMenuRich {}
