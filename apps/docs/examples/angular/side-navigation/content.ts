import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlSideNavigation,
  SlSideNavigationCount,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
} from '@slotted/angular/side-navigation';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-side-navigation-content',
  imports: [
    SlGlyph,
    SlGrid,
    SlIcon,
    SlSideNavigation,
    SlSideNavigationCount,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlStack,
    SlText,
  ],
  template: `<div slGrid [columns]="3" [gap]="4">
    <div slStack [gap]="2">
      <p slText size="sm" tone="muted">truncate="end"</p>
      <nav slSideNavigation truncate="end" aria-label="Cut at end" value="september">
        <ul slSideNavigationList>
          <li slSideNavigationItem value="config">
            <a slSideNavigationLink href="#config"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="pencil"></svg></span></span
              ><span slSideNavigationLabel
                >Organization and integrations settings for the Tacoma warehouse</span
              ><span slSideNavigationCount>120</span></a
            >
          </li>
          <li slSideNavigationItem value="september">
            <a slSideNavigationLink href="#september"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Monthly report · September 2026</span></a
            >
          </li>
          <li slSideNavigationItem value="october">
            <a slSideNavigationLink href="#october"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Monthly report · October 2026</span
              ><span slSideNavigationCount>4</span></a
            >
          </li>
          <li slSideNavigationItem value="url">
            <a slSideNavigationLink href="#url"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="pin"></svg></span></span
              ><span slSideNavigationLabel>https://northwind.example/reports/2026/monthly</span></a
            >
          </li>
          <li slSideNavigationItem value="customers">
            <a slSideNavigationLink href="#customers"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="person"></svg></span></span
              ><span slSideNavigationLabel>العملاء</span></a
            >
          </li>
        </ul>
      </nav>
    </div>
    <div slStack [gap]="2">
      <p slText size="sm" tone="muted">truncate="middle"</p>
      <nav slSideNavigation truncate="middle" aria-label="Cut at middle" value="september">
        <ul slSideNavigationList>
          <li slSideNavigationItem value="config">
            <a slSideNavigationLink href="#config"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="pencil"></svg></span></span
              ><span slSideNavigationLabel
                >Organization and integrations settings for the Tacoma warehouse</span
              ><span slSideNavigationCount>120</span></a
            >
          </li>
          <li slSideNavigationItem value="september">
            <a slSideNavigationLink href="#september"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Monthly report · September 2026</span></a
            >
          </li>
          <li slSideNavigationItem value="october">
            <a slSideNavigationLink href="#october"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Monthly report · October 2026</span
              ><span slSideNavigationCount>4</span></a
            >
          </li>
          <li slSideNavigationItem value="url">
            <a slSideNavigationLink href="#url"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="pin"></svg></span></span
              ><span slSideNavigationLabel>https://northwind.example/reports/2026/monthly</span></a
            >
          </li>
          <li slSideNavigationItem value="customers">
            <a slSideNavigationLink href="#customers"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="person"></svg></span></span
              ><span slSideNavigationLabel>العملاء</span></a
            >
          </li>
        </ul>
      </nav>
    </div>
    <div slStack [gap]="2">
      <p slText size="sm" tone="muted">truncate="none"</p>
      <nav slSideNavigation truncate="none" aria-label="Cut at none" value="september">
        <ul slSideNavigationList>
          <li slSideNavigationItem value="config">
            <a slSideNavigationLink href="#config"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="pencil"></svg></span></span
              ><span slSideNavigationLabel
                >Organization and integrations settings for the Tacoma warehouse</span
              ><span slSideNavigationCount>120</span></a
            >
          </li>
          <li slSideNavigationItem value="september">
            <a slSideNavigationLink href="#september"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Monthly report · September 2026</span></a
            >
          </li>
          <li slSideNavigationItem value="october">
            <a slSideNavigationLink href="#october"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Monthly report · October 2026</span
              ><span slSideNavigationCount>4</span></a
            >
          </li>
          <li slSideNavigationItem value="url">
            <a slSideNavigationLink href="#url"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="pin"></svg></span></span
              ><span slSideNavigationLabel>https://northwind.example/reports/2026/monthly</span></a
            >
          </li>
          <li slSideNavigationItem value="customers">
            <a slSideNavigationLink href="#customers"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="person"></svg></span></span
              ><span slSideNavigationLabel>العملاء</span></a
            >
          </li>
        </ul>
      </nav>
    </div>
  </div>`,
})
export class SideNavigationContent {}
