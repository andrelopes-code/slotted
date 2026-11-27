import { Component, signal } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-description-list-reveal',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div
        slDescriptionList
        layout="stack"
        [messages]="{ collapse: 'Collapse the note', reveal: 'Read the full note' }"
      >
        <div slDescriptionListItem>
          <dt slDescriptionListTerm>Handling note</dt>
          <dd slDescriptionListDescription [clamp]="2">{{ handling }}</dd>
        </div>

        <div slDescriptionListItem>
          <dt slDescriptionListTerm>Receiving note</dt>
          <dd
            slDescriptionListDescription
            [clamp]="2"
            [revealed]="open()"
            (revealedChange)="open.set($event.value)"
          >
            {{ receiving }}
          </dd>
        </div>
      </div>

      <p slText size="sm" tone="muted">
        {{
          open() ? 'The receiving note is expanded.' : 'The receiving note is clamped to two lines.'
        }}
      </p>
    </div>
  `,
})
export class DescriptionListRevealExample {
  protected readonly open = signal(false);

  protected readonly handling =
    'Pallets arrive shrink-wrapped and stacked two high. Keep them upright, move them with the forks at the long side, and scan every pallet label at the dock before the carrier leaves. Report any torn wrap or crushed corner on the delivery note before signing.';

  protected readonly receiving =
    'Count the cartons against the advance shipping notice at the dock door. A shortfall above two cartons holds the whole delivery in the quarantine bay until the supplier confirms the correction in writing, and the inbound team posts the variance to the purchasing channel.';
}
