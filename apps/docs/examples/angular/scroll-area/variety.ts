import { Component } from '@angular/core';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-variety',
  imports: [SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">Unbroken paths</span>
        <div slScrollArea axis="both" maxBlockSize="6rem" [messages]="{ label: 'Export files' }">
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (path of paths; track path) {
                <span slText size="sm" wrap="nowrap">{{ path }}</span>
              }
            </div>
          </div>
        </div>
      </div>

      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">A long paragraph</span>
        <div slScrollArea maxBlockSize="4.5rem" [messages]="{ label: 'Return policy' }">
          <div slScrollAreaContent>
            <span slText size="sm">{{ policy }}</span>
          </div>
        </div>
      </div>

      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">Three short lines</span>
        <div slScrollArea maxBlockSize="6rem" [messages]="{ label: 'Dock slots' }">
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (slot of slots; track slot) {
                <span slText size="sm">{{ slot }}</span>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ScrollAreaVariety {
  protected readonly paths = [
    '/exports/2026/09/inventory-snapshot-rotterdam-hub-all-locations-with-lot-numbers.csv',
    '/exports/2026/09/inventory-snapshot-hamburg-hub-all-locations-with-lot-numbers.csv',
    '/exports/2026/09/inventory-snapshot-antwerp-hub-all-locations-with-lot-numbers.csv',
  ];

  protected readonly policy =
    'A return is accepted within 30 days of delivery when the product is unused and in its original packaging. The refund is issued to the original payment method within five business days after the warehouse inspects the parcel. Returns of refrigerated products are accepted only when the cold chain log shows no break.';

  protected readonly slots = ['Dock 2 · 08:00', 'Dock 3 · 09:30', 'Dock 5 · 11:00'];
}
