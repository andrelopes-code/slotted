import { Component } from '@angular/core';
import { SlMeter } from '@slotted/angular/meter';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTooltip,
  SlTooltipArrow,
  SlTooltipContent,
  SlTooltipLayer,
  SlTooltipTrigger,
} from '@slotted/angular/tooltip';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-tooltip-follow-pointer',
  imports: [
    SlMeter,
    SlStack,
    SlText,
    SlTooltip,
    SlTooltipArrow,
    SlTooltipContent,
    SlTooltipLayer,
    SlTooltipTrigger,
  ],
  template: `
    <div slStack [gap]="4">
      @for (dock of docks; track dock.label) {
        <div slStack [gap]="1">
          <span slText size="sm">{{ dock.label }}</span>
          <ng-container slTooltip followPointer="x">
            <div
              slMeter
              slTooltipTrigger
              tabindex="0"
              [attr.aria-label]="dock.label"
              [value]="dock.value"
            ></div>
            <ng-template slTooltipLayer>
              <div slTooltipContent>{{ dock.booked }}</div>
              <div slTooltipArrow></div>
            </ng-template>
          </ng-container>
        </div>
      }
    </div>
  `,
})
export class TooltipFollowPointer {
  protected readonly docks = [
    { label: 'Dock 1, Rotterdam', value: 82, booked: '41 of 50 slots booked' },
    { label: 'Dock 2, Rotterdam', value: 46, booked: '23 of 50 slots booked' },
    { label: 'Dock 3, Antwerp', value: 94, booked: '47 of 50 slots booked' },
  ];
}
