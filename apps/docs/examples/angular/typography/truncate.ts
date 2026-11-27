import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-truncate',
  imports: [SlHeading, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <h2 slHeading size="md" [truncate]="true">
        Hanseatic Supply: pallet 48213 held at the Rotterdam terminal pending customs release
      </h2>
      <span slText [truncate]="true">
        Supplier note: the carrier rescheduled the pickup to Thursday morning because of a strike at
        the port.
      </span>
      <span slText [truncate]="2">
        Receiving note: forty cartons arrived with crushed corners, and the driver signed the
        delivery receipt with a damage remark after the dock supervisor photographed each pallet.
      </span>
    </div>
  `,
})
export class TypographyTruncate {}
