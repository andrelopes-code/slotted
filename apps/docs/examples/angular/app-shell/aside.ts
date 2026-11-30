import { Component, signal } from '@angular/core';
import {
  SlAppShell,
  SlAppShellAside,
  SlAppShellAsideBody,
  SlAppShellAsideFooter,
  SlAppShellAsideHeader,
  SlAppShellAsideToggle,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavBody,
  SlAppShellNavToggle,
} from '@slotted/angular/app-shell';
import { SlButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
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
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-app-shell-aside',
  imports: [
    SlAppShell,
    SlAppShellAside,
    SlAppShellAsideBody,
    SlAppShellAsideFooter,
    SlAppShellAsideHeader,
    SlAppShellAsideToggle,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavBody,
    SlAppShellNavToggle,
    SlButton,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlInline,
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
  ],
  template: `<div
    slAppShell
    [asideOpen]="selected() !== undefined"
    (asideOpenChange)="changeAside($event)"
  >
    <header slAppShellBanner>
      <div slAppShellBrand><button slAppShellNavToggle></button><span>Northwind</span></div>
    </header>
    <nav slAppShellNav>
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
    </nav>
    <main slAppShellMain>
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <div slStack [gap]="2">
            <h1 slHeading size="md">Shipments</h1>
            <div slInline [gap]="2">
              <button slButton (click)="selected.set('SH-3101')" tone="secondary" variant="outline">
                SH-3101</button
              ><button
                slButton
                (click)="selected.set('SH-3102')"
                tone="secondary"
                variant="outline"
              >
                SH-3102</button
              ><button
                slButton
                (click)="selected.set('SH-3103')"
                tone="secondary"
                variant="outline"
              >
                SH-3103
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
    <aside slAppShellAside>
      <div slAppShellAsideHeader>
        <span>{{ selected() }}</span
        ><button slAppShellAsideToggle></button>
      </div>
      <div slAppShellAsideBody>
        <p slText>{{ detail() }}</p>
      </div>
      <div slAppShellAsideFooter><button slButton>Reschedule pickup</button></div>
    </aside>
  </div>`,
})
export class AppShellAsideExample {
  protected readonly selected = signal<string | undefined>(undefined);
  protected readonly details: Record<string, string> = {
    'SH-3101': '12 pallets from Antwerp to Cologne, delivered.',
    'SH-3102': '18 pallets from Rotterdam to Lyon, due Thursday.',
    'SH-3103': '6 pallets from Hamburg to Prague, held at customs.',
  };

  protected detail(): string {
    const selected = this.selected();
    return selected === undefined ? '' : (this.details[selected] ?? '');
  }

  protected changeAside(open: boolean) {
    if (!open) this.selected.set(undefined);
  }
}
