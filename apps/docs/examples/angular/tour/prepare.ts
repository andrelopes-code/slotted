import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTour, type TourStep } from '@slotted/angular/tour';
import { SlText } from '@slotted/angular/typography';

const COLUMNS = ['Order number', 'Carrier', 'Ship date'];

@Component({
  selector: 'app-tour-prepare',
  imports: [SlButton, SlCard, SlCardBody, SlInline, SlStack, SlText, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slInline [gap]="3">
        <button slButton id="tour-prepare-columns" tone="secondary" variant="outline">
          Columns
        </button>
        <button slButton (click)="open.set(true)">Start tour</button>
      </div>
      @if (menuOpen()) {
        <div id="tour-prepare-menu">
          <div slCard>
            <div slCardBody>
              <div slStack [gap]="2">
                @for (column of columns; track column) {
                  <span slText size="sm">{{ column }}</span>
                }
              </div>
            </div>
          </div>
        </div>
      }
      <sl-tour
        [steps]="steps"
        [targetTimeout]="500"
        [open]="open()"
        (openChange)="handleOpenChange($event)"
      />
    </div>
  `,
})
export class TourPrepare {
  protected readonly columns = COLUMNS;
  protected readonly open = signal(false);
  protected readonly menuOpen = signal(false);

  protected readonly steps: TourStep[] = [
    {
      id: 'columns',
      target: '#tour-prepare-columns',
      title: 'Columns',
      description: 'Choose which columns the order table shows.',
    },
    {
      id: 'menu',
      target: '#tour-prepare-menu',
      title: 'Pick the columns',
      description: 'The list opened for this step.',
      content: 'Drag a column to change its position.',
      prepare: async () => {
        await new Promise<void>((resolve) => setTimeout(resolve, 600));
        this.menuOpen.set(true);
      },
    },
  ];

  protected handleOpenChange(next: boolean) {
    this.open.set(next);
    if (!next) this.menuOpen.set(false);
  }
}
