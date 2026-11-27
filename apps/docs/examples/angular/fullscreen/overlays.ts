import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlFullscreen, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { type SelectOption, SlSelect, SlSelectItem } from '@slotted/angular/select';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-overlays',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlFullscreen,
    SlFullscreenTrigger,
    SlHeading,
    SlInline,
    SlSelect,
    SlSelectItem,
    SlStack,
    SlText,
  ],
  template: `
    <div slFullscreen>
      <div slCard>
        <div slCardHeader>
          <div slInline align="center" justify="between">
            <h2 slHeading size="md">Open purchase orders</h2>
            <button slFullscreenTrigger></button>
          </div>
        </div>
        <div slCardBody>
          <div slStack [gap]="3">
            <sl-select aria-label="Period" value="90d" [items]="periods">
              @for (period of periods; track period.value) {
                <sl-select-item [value]="period.value">{{ period.label }}</sl-select-item>
              }
            </sl-select>
            <p slText>38 orders waiting for a delivery date.</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenOverlaysExample {
  protected readonly periods: SelectOption[] = [
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: 'ytd', label: 'Year to date' },
  ];
}
