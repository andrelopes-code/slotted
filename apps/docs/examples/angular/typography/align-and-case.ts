import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-align-and-case',
  imports: [SlStack, SlText],
  template: `
    <div slStack [gap]="2">
      <span slText align="start">Shipped from Rotterdam</span>
      <span slText align="center">Customs cleared</span>
      <span slText align="end">Delivered to Hamburg</span>
      <span slText transform="uppercase">Paid in full</span>
      <span slText transform="capitalize">northwind logistics partner</span>
      <span slText transform="none">Net 30 terms</span>
    </div>
  `,
})
export class TypographyAlignAndCase {}
