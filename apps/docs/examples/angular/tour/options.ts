import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlTour, type TourStep } from '@slotted/angular/tour';

const OPTIONS = [
  { key: 'spotlight', label: 'Spotlight on the target' },
  { key: 'arrow', label: 'Arrow toward the target' },
  { key: 'modal', label: 'Page inert behind the card' },
  { key: 'autoFocus', label: 'Focus the card on open' },
  { key: 'closeOnEscape', label: 'Escape closes the tour' },
  { key: 'closeOnOutsidePress', label: 'A press outside closes it' },
  { key: 'keyboardNavigation', label: 'Arrow keys go on and back' },
] as const;

type OptionKey = (typeof OPTIONS)[number]['key'];

const INITIAL: Record<OptionKey, boolean> = {
  spotlight: true,
  arrow: true,
  modal: true,
  autoFocus: true,
  closeOnEscape: true,
  closeOnOutsidePress: false,
  keyboardNavigation: true,
};

const STEPS: TourStep[] = [
  {
    id: 'filters',
    target: '#tour-options-filters',
    title: 'Filters',
    description: 'Narrow the order list by status or carrier.',
  },
  {
    id: 'share',
    target: '#tour-options-share',
    title: 'Share',
    description: 'Send the current view to a colleague.',
  },
  {
    id: 'export',
    target: '#tour-options-export',
    title: 'Export',
    description: 'Download the filtered rows as a spreadsheet.',
  },
];

@Component({
  selector: 'app-tour-options',
  imports: [SlButton, SlInline, SlStack, SlSwitch, SlTour],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="3">
        @for (option of optionList; track option.key) {
          <span
            slSwitch
            labelPlacement="start"
            [checked]="options()[option.key]"
            (checkedChange)="set(option.key, $event.value)"
          >
            {{ option.label }}
          </span>
        }
      </div>
      <div slInline [gap]="3">
        <button slButton id="tour-options-filters" tone="secondary" variant="outline">
          Filters
        </button>
        <button slButton id="tour-options-share" tone="secondary" variant="outline">Share</button>
        <button slButton id="tour-options-export" tone="secondary" variant="outline">Export</button>
      </div>
      <div slInline [gap]="3">
        <button slButton (click)="open.set(true)">Start tour</button>
      </div>
      <sl-tour
        [arrow]="options().arrow"
        [autoFocus]="options().autoFocus"
        [closeOnEscape]="options().closeOnEscape"
        [closeOnOutsidePress]="options().closeOnOutsidePress"
        [keyboardNavigation]="options().keyboardNavigation"
        [modal]="options().modal"
        [spotlight]="options().spotlight"
        [steps]="steps"
        [(open)]="open"
      />
    </div>
  `,
})
export class TourOptions {
  protected readonly optionList = OPTIONS;
  protected readonly steps = STEPS;
  protected readonly open = signal(false);
  protected readonly options = signal(INITIAL);

  protected set(key: OptionKey, checked: boolean) {
    this.options.update((current) => ({ ...current, [key]: checked }));
  }
}
