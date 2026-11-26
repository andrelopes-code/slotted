import { Component } from '@angular/core';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-locale',
  imports: [SlField, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Brazil, pt-BR</label>
        <div slTimeField locale="pt-BR" [defaultValue]="afternoon"></div>
      </div>
      <div slField>
        <label slFieldLabel>United States, en-US</label>
        <div slTimeField locale="en-US" [defaultValue]="afternoon"></div>
      </div>
      <div slField>
        <label slFieldLabel>United States, en-US with hourCycle 24</label>
        <div slTimeField locale="en-US" [hourCycle]="24" [defaultValue]="afternoon"></div>
      </div>
      <div slField>
        <label slFieldLabel>Japan, ja-JP with hourCycle 12</label>
        <div slTimeField locale="ja-JP" [hourCycle]="12" [defaultValue]="justAfterMidnight"></div>
      </div>
      <div slField>
        <label slFieldLabel>Egypt, ar-EG</label>
        <div slTimeField locale="ar-EG" [defaultValue]="afternoon"></div>
      </div>
    </div>
  `,
})
export class TimeFieldLocale {
  protected readonly afternoon = { hour: 14, minute: 30, second: 0 };
  protected readonly justAfterMidnight = { hour: 0, minute: 30, second: 0 };
}
