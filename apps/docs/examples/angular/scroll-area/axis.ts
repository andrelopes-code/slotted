import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-axis',
  imports: [SlInline, SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">block</span>
        <div slScrollArea axis="block" maxBlockSize="6rem" [messages]="{ label: 'Shipments' }">
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (line of shipments; track line) {
                <span slText size="sm">{{ line }}</span>
              }
            </div>
          </div>
        </div>
      </div>

      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">inline</span>
        <div slScrollArea axis="inline" [messages]="{ label: 'Hubs' }">
          <div slScrollAreaContent>
            <div slInline [gap]="5" wrap="nowrap">
              @for (hub of hubs; track hub) {
                <span slText size="sm" wrap="nowrap">{{ hub }}</span>
              }
            </div>
          </div>
        </div>
      </div>

      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">both</span>
        <div slScrollArea axis="both" maxBlockSize="6rem" [messages]="{ label: 'Tracking events' }">
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (line of events; track line) {
                <span slText size="sm" wrap="nowrap">{{ line }}</span>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ScrollAreaAxisExample {
  protected readonly shipments = [
    'SH-20418 · Rotterdam · In transit',
    'SH-20419 · Hamburg · Loading',
    'SH-20420 · Antwerp · Delivered',
    'SH-20421 · Lyon · In transit',
    'SH-20422 · Milan · Held at customs',
    'SH-20423 · Madrid · Loading',
  ];

  protected readonly hubs = [
    'Rotterdam hub',
    'Hamburg hub',
    'Antwerp hub',
    'Lyon hub',
    'Milan hub',
    'Madrid hub',
    'Lisbon hub',
    'Porto hub',
  ];

  protected readonly events = [
    'SH-20418 · 14:02 · https://tracking.northwind.example/shipments/SH-20418/events/departed',
    'SH-20419 · 14:03 · https://tracking.northwind.example/shipments/SH-20419/events/loaded',
    'SH-20420 · 14:05 · https://tracking.northwind.example/shipments/SH-20420/events/delivered',
    'SH-20421 · 14:06 · https://tracking.northwind.example/shipments/SH-20421/events/departed',
    'SH-20422 · 14:08 · https://tracking.northwind.example/shipments/SH-20422/events/held',
    'SH-20423 · 14:09 · https://tracking.northwind.example/shipments/SH-20423/events/loaded',
  ];
}
