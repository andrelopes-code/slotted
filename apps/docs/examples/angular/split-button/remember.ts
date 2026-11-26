import { Component, computed, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlMenu, SlMenuItem, SlMenuRadioGroup } from '@slotted/angular/menu';
import {
  SlSplitButton,
  SlSplitButtonChoices,
  SlSplitButtonMenuTrigger,
  SlSplitButtonPrimary,
} from '@slotted/angular/split-button';
import { SlText } from '@slotted/angular/typography';

const METHODS = [
  { value: 'transfer', choice: 'Bank transfer', action: 'Pay by bank transfer' },
  { value: 'card', choice: 'Corporate card', action: 'Pay by corporate card' },
  { value: 'cash', choice: 'Petty cash', action: 'Pay from petty cash' },
];

@Component({
  selector: 'app-split-button-remember',
  imports: [
    SlInline,
    SlMenu,
    SlMenuRadioGroup,
    SlMenuItem,
    SlSplitButton,
    SlSplitButtonChoices,
    SlSplitButtonMenuTrigger,
    SlSplitButtonPrimary,
    SlText,
  ],
  template: `
    <div slInline align="center" wrap="wrap" [gap]="3">
      <div slSplitButton remember [value]="method()" (valueChange)="method.set($event.value)">
        <button slSplitButtonPrimary (click)="pay()">{{ current()?.action }}</button>
        <button
          slSplitButtonMenuTrigger
          aria-label="More payment methods"
          [slMenuTriggerFor]="more"
        ></button>
        <sl-menu #more>
          <sl-menu-radio-group slSplitButtonChoices aria-label="Payment method">
            @for (option of methods; track option.value) {
              <button slMenuRadioItem [value]="option.value">{{ option.choice }}</button>
            }
          </sl-menu-radio-group>
        </sl-menu>
      </div>
      <span slText size="sm" tone="muted">{{ last() }}</span>
    </div>
  `,
})
export class SplitButtonRemember {
  protected readonly methods = METHODS;
  protected readonly method = signal('transfer');
  protected readonly last = signal('Invoice 3318 is unpaid.');
  protected readonly current = computed(() =>
    METHODS.find((option) => option.value === this.method()),
  );

  protected pay(): void {
    this.last.set(`Invoice 3318 paid: ${this.current()?.choice}.`);
  }
}
