import { Component } from '@angular/core';
import { SlDateTimeField } from '@slotted/angular/datetime-field';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

@Component({
  selector: 'app-datetime-field-locale',
  imports: [SlDateTimeField, SlField, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Brazil, pt-BR</label>
        <div slDateTimeField [defaultValue]="slot" locale="pt-BR"></div>
      </div>
      <div slField>
        <label slFieldLabel>United States, en-US</label>
        <div slDateTimeField [defaultValue]="slot" locale="en-US"></div>
      </div>
      <div slField>
        <label slFieldLabel>France, fr-FR</label>
        <div slDateTimeField [defaultValue]="slot" locale="fr-FR"></div>
      </div>
      <div slField>
        <label slFieldLabel>Japan, ja-JP</label>
        <div slDateTimeField [defaultValue]="slot" locale="ja-JP"></div>
      </div>
    </div>
  `,
})
export class DateTimeFieldLocale {
  protected readonly slot = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30));
}
