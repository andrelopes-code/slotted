import { Component } from '@angular/core';
import { SlDateField } from '@slotted/angular/date-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate } from '@slotted/core/date';

@Component({
  selector: 'app-date-field-locale',
  imports: [SlDateField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Shipped from Sao Paulo</label>
        <div slDateField [defaultValue]="shipped" locale="pt-BR"></div>
      </div>
      <div slField>
        <label slFieldLabel>Shipped from Chicago</label>
        <div slDateField [defaultValue]="shipped" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>Shipped from Hamburg</label>
        <div slDateField [defaultValue]="shipped" locale="de-DE"></div>
      </div>
      <div slField>
        <label slFieldLabel>Shipped from Osaka</label>
        <div slDateField [defaultValue]="shipped" locale="ja-JP"></div>
      </div>
    </div>
  `,
})
export class DateFieldLocale {
  protected readonly shipped = plainDate(2026, 9, 9);
}
