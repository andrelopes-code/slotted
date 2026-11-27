import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-numbers',
  imports: [SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Normal figures</span>
        <span slText align="end" numeric="normal">$1,111.11</span>
        <span slText align="end" numeric="normal">$8,080.80</span>
        <span slText align="end" numeric="normal">$12.00</span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Tabular figures</span>
        <span slText align="end" numeric="tabular">$1,111.11</span>
        <span slText align="end" numeric="tabular">$8,080.80</span>
        <span slText align="end" numeric="tabular">$12.00</span>
      </div>
    </div>
  `,
})
export class TypographyNumbers {}
