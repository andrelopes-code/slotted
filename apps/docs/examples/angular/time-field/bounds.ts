import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeField } from '@slotted/angular/time-field';

@Component({
  selector: 'app-time-field-bounds',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlStack, SlTimeField],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Store pickup</label>
        <div slTimeField [defaultValue]="morning" [max]="closes" [min]="opens"></div>
        <span slFieldDescription>Open from 9:00 AM to 6:00 PM.</span>
      </div>
      <div slField>
        <label slFieldLabel>Store pickup, after closing</label>
        <div slTimeField [defaultValue]="evening" [max]="closes" [min]="opens"></div>
      </div>
      <div slField>
        <label slFieldLabel>Dock appointment</label>
        <div slTimeField [defaultValue]="lunch" [isTimeUnavailable]="isLunch"></div>
        <span slFieldDescription>The dock is closed from 12:00 PM to 12:59 PM.</span>
      </div>
    </div>
  `,
})
export class TimeFieldBounds {
  protected readonly opens = { hour: 9, minute: 0, second: 0 };
  protected readonly closes = { hour: 18, minute: 0, second: 0 };
  protected readonly morning = { hour: 10, minute: 0, second: 0 };
  protected readonly evening = { hour: 20, minute: 0, second: 0 };
  protected readonly lunch = { hour: 12, minute: 30, second: 0 };

  protected readonly isLunch = (time: { hour: number }) => time.hour === 12;
}
