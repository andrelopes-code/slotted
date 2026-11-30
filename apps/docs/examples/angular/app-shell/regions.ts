import { Component } from '@angular/core';
import {
  SlAppShell,
  SlAppShellActions,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellCenter,
  SlAppShellFooter,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavBody,
  SlAppShellNavFooter,
  SlAppShellNavHeader,
  SlAppShellNavPinned,
  SlAppShellNavToggle,
} from '@slotted/angular/app-shell';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlSideNavigation,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
} from '@slotted/angular/side-navigation';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-app-shell-regions',
  imports: [
    SlAppShell,
    SlAppShellActions,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellCenter,
    SlAppShellFooter,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavBody,
    SlAppShellNavFooter,
    SlAppShellNavHeader,
    SlAppShellNavPinned,
    SlAppShellNavToggle,
    SlAvatar,
    SlButton,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlIconButton,
    SlPage,
    SlPageBody,
    SlSideNavigation,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlStack,
    SlText,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
  ],
  template: `<div slAppShell>
    <header slAppShellBanner>
      <div slAppShellBrand><button slAppShellNavToggle></button><span>Northwind</span></div>
      <div slAppShellCenter>
        <div slTextField>
          <span slTextFieldStart
            ><span slIcon><svg slGlyph name="search"></svg></span></span
          ><input
            slTextFieldInput
            aria-label="Search orders"
            placeholder="Search orders"
            type="search"
          />
        </div>
      </div>
      <div slAppShellActions>
        <button slIconButton aria-label="Notifications" tone="secondary" variant="ghost">
          <svg slGlyph name="bell"></svg></button
        ><span
          slAvatar
          name="Maria Chen"
          src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
        ></span>
      </div>
    </header>
    <nav slAppShellNav>
      <div slAppShellNavHeader>Rotterdam warehouse</div>
      <div slAppShellNavPinned><button slButton>New order</button></div>
      <div slAppShellNavBody>
        <div slSideNavigation value="orders">
          <ul slSideNavigationList>
            <li slSideNavigationItem value="orders">
              <a slSideNavigationLink href="#orders"
                ><span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="inbox"></svg></span></span
                ><span slSideNavigationLabel>Orders</span></a
              >
            </li>
            <li slSideNavigationItem value="shipments">
              <a slSideNavigationLink href="#shipments"
                ><span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="calendar"></svg></span></span
                ><span slSideNavigationLabel>Shipments</span></a
              >
            </li>
            <li slSideNavigationItem value="reports">
              <a slSideNavigationLink href="#reports"
                ><span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
                ><span slSideNavigationLabel>Reports</span></a
              >
            </li>
          </ul>
        </div>
      </div>
      <div slAppShellNavFooter><p slText size="sm" tone="muted">Maria Chen, shift lead</p></div>
    </nav>
    <main slAppShellMain>
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <div slStack [gap]="2">
            <h1 slHeading size="md">Orders</h1>
            <p slText tone="muted">128 open orders, 14 awaiting payment.</p>
          </div>
        </div>
      </div>
    </main>
    <footer slAppShellFooter>Northwind Traders, EU region</footer>
  </div>`,
})
export class AppShellRegionsExample {}
