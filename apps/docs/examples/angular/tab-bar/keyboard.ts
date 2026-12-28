import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';
import { SlTextarea } from '@slotted/angular/textarea';
import { SlText } from '@slotted/angular/typography';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'route', label: 'Route', glyph: 'trending-up' },
  { value: 'stops', label: 'Stops', glyph: 'inbox' },
  { value: 'report', label: 'Report', glyph: 'pencil' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

@Component({
  selector: 'app-tab-bar-keyboard',
  imports: [
    SlButton,
    SlField,
    SlFieldLabel,
    SlGlyph,
    SlIcon,
    SlPage,
    SlPageBody,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlText,
    SlTextField,
    SlTextFieldInput,
    SlTextarea,
  ],
  template: `
    <!-- A page shorter than the screen is a column of its height: the bar ends it at the bottom edge. -->
    <div style="display: flex; flex-direction: column; min-block-size: 100dvh">
      <div slPage ground="surface" landmark="none">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle>
                <h1 slPageHeaderHeading>Report a problem</h1>
              </div>
            </div>
          </div>
        </header>

        <div slPageBody>
          <div slStack [gap]="6">
            <p slText tone="muted">Stop 6 of 14, Harbor Freight in Tacoma, WA.</p>

            <div slField>
              <label slFieldLabel>Shipment</label>
              <div slTextField><input slTextFieldInput value="SH-88213" /></div>
            </div>
            <div slField>
              <label slFieldLabel>Contact at the dock</label>
              <div slTextField><input slTextFieldInput placeholder="Name or phone" /></div>
            </div>
            <div slField>
              <label slFieldLabel>What happened</label>
              <textarea
                slTextarea
                placeholder="Two pallets arrived with torn film"
                rows="6"
              ></textarea>
            </div>
            <button slButton>Send report</button>
          </div>
        </div>
      </div>

      <nav slTabBar aria-label="Driver" [(value)]="section">
        <ul slTabBarList>
          @for (item of destinations; track item.value) {
            <li slTabBarItem [value]="item.value">
              <a slTabBarLink [href]="'#' + item.value">
                <span slTabBarIcon>
                  <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
                </span>
                <span slTabBarLabel>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>
    </div>
  `,
})
export class TabBarKeyboard {
  readonly section = signal<string | null>('report');
  readonly destinations = DESTINATIONS;
}
