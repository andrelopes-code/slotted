import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  provideSideNavigationDefaults,
  SlSideNavigation,
  SlSideNavigationGroup,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-side-navigation-defaults',
  imports: [
    SlGlyph,
    SlIcon,
    SlSideNavigation,
    SlSideNavigationGroup,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationTrigger,
    SlStack,
    SlText,
  ],
  providers: [
    provideSideNavigationDefaults({ multiple: false, guides: false, truncate: 'middle' }),
  ],
  template: `<div slStack [gap]="4">
    <p slText size="sm" tone="muted">Inherited from the provider</p>
    <nav slSideNavigation [expanded]="['orders']" aria-label="Inherited">
      <ul slSideNavigationList>
        <li slSideNavigationItem value="orders">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="inbox"></svg></span></span
            ><span slSideNavigationLabel>Orders</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="late">
              <a slSideNavigationLink href="#late"><span slSideNavigationLabel>Late</span></a>
            </li>
            <li slSideNavigationItem value="shipped">
              <a slSideNavigationLink href="#shipped"><span slSideNavigationLabel>Shipped</span></a>
            </li>
          </ul>
        </li>
        <li slSideNavigationItem value="inventory">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="file-archive"></svg></span></span
            ><span slSideNavigationLabel>Inventory</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="stock-levels">
              <a slSideNavigationLink href="#stock-levels"
                ><span slSideNavigationLabel>Stock levels</span></a
              >
            </li>
            <li slSideNavigationItem value="transfers">
              <a slSideNavigationLink href="#transfers"
                ><span slSideNavigationLabel>Transfers</span></a
              >
            </li>
          </ul>
        </li>
        <li slSideNavigationItem value="monthly">
          <a slSideNavigationLink href="#monthly"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="file-text"></svg></span></span
            ><span slSideNavigationLabel
              >Monthly report · September 2026 · Tacoma warehouse</span
            ></a
          >
        </li>
      </ul>
    </nav>
    <p slText size="sm" tone="muted">Guides stated on the column</p>
    <nav slSideNavigation [guides]="true" [expanded]="['orders']" aria-label="Stated">
      <ul slSideNavigationList>
        <li slSideNavigationItem value="orders">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="inbox"></svg></span></span
            ><span slSideNavigationLabel>Orders</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="late">
              <a slSideNavigationLink href="#late"><span slSideNavigationLabel>Late</span></a>
            </li>
            <li slSideNavigationItem value="shipped">
              <a slSideNavigationLink href="#shipped"><span slSideNavigationLabel>Shipped</span></a>
            </li>
          </ul>
        </li>
        <li slSideNavigationItem value="inventory">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="file-archive"></svg></span></span
            ><span slSideNavigationLabel>Inventory</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="stock-levels">
              <a slSideNavigationLink href="#stock-levels"
                ><span slSideNavigationLabel>Stock levels</span></a
              >
            </li>
            <li slSideNavigationItem value="transfers">
              <a slSideNavigationLink href="#transfers"
                ><span slSideNavigationLabel>Transfers</span></a
              >
            </li>
          </ul>
        </li>
        <li slSideNavigationItem value="monthly">
          <a slSideNavigationLink href="#monthly"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="file-text"></svg></span></span
            ><span slSideNavigationLabel
              >Monthly report · September 2026 · Tacoma warehouse</span
            ></a
          >
        </li>
      </ul>
    </nav>
  </div>`,
})
export class SideNavigationDefaults {}
