import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import {
  SlDrawer,
  SlDrawerBack,
  SlDrawerBody,
  SlDrawerFooter,
  SlDrawerHeader,
  SlDrawerTitle,
  SlDrawerTrigger,
} from '@slotted/angular/drawer';
import { SlInline } from '@slotted/angular/inline';
import { SlRadio, SlRadioGroup } from '@slotted/angular/radio-group';
import { SlStack } from '@slotted/angular/stack';

const CARRIERS = ['UPS Ground', 'FedEx Express Saver', 'USPS Priority Mail'];

@Component({
  selector: 'app-drawer-sheet-over-sheet',
  imports: [
    SlButton,
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlDrawer,
    SlDrawerBack,
    SlDrawerBody,
    SlDrawerFooter,
    SlDrawerHeader,
    SlDrawerTitle,
    SlDrawerTrigger,
    SlInline,
    SlRadio,
    SlRadioGroup,
    SlStack,
  ],
  template: `
    <button slButton tone="secondary" variant="outline" [slDrawerTrigger]="shipment">
      View shipment SH-4471
    </button>
    <sl-drawer #shipment="slDrawer" side="bottom">
      <header slDrawerHeader>
        <h2 slDrawerTitle>Shipment SH-4471</h2>
      </header>
      <div slDrawerBody>
        <div slStack [gap]="5">
          <div slDescriptionList>
            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Destination</dt>
              <dd slDescriptionListDescription>Reno, NV</dd>
            </div>
            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Carrier</dt>
              <dd slDescriptionListDescription>{{ carrier() }}</dd>
            </div>
          </div>
          <div slInline>
            <button
              slButton
              size="sm"
              tone="secondary"
              variant="outline"
              [slDrawerTrigger]="choice"
            >
              Change carrier
            </button>
            <sl-drawer
              #choice="slDrawer"
              side="bottom"
              [open]="choosing()"
              (openChange)="toggleChoosing($event)"
            >
              <header slDrawerHeader>
                <button slDrawerBack></button>
                <h2 slDrawerTitle>Carrier</h2>
              </header>
              <div slDrawerBody>
                <div
                  slRadioGroup
                  aria-label="Carrier"
                  [value]="draft()"
                  (valueChange)="draft.set($event.value ?? draft())"
                >
                  @for (name of carriers; track name) {
                    <div slRadio [value]="name">{{ name }}</div>
                  }
                </div>
              </div>
              <footer slDrawerFooter>
                <button slButton (click)="use()">Use carrier</button>
              </footer>
            </sl-drawer>
          </div>
        </div>
      </div>
    </sl-drawer>
  `,
})
export class DrawerSheetOverSheet {
  readonly carriers = CARRIERS;
  readonly carrier = signal('UPS Ground');
  readonly choosing = signal(false);
  readonly draft = signal(this.carrier());

  toggleChoosing(next: boolean): void {
    if (next) this.draft.set(this.carrier());
    this.choosing.set(next);
  }

  use(): void {
    this.carrier.set(this.draft());
    this.choosing.set(false);
  }
}
