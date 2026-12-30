import { Component, signal } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import type { ChangeRequest } from '@slotted/core/state';

@Component({
  selector: 'app-slider-controlled',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlSlider, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Discount cap</label>
        <div
          slSlider
          [format]="percent"
          [max]="50"
          [value]="cap()"
          (valueChangeRequest)="change($event)"
          (valueCommit)="saved.set(+$event)"
        ></div>
        <span slFieldDescription>A cap above 30% needs a manager.</span>
      </div>
      <span slText size="sm" tone="muted">Saved cap: {{ saved() }}%</span>
    </div>
  `,
})
export class SliderControlled {
  protected readonly percent = { style: 'unit', unit: 'percent' } as const;
  protected readonly cap = signal(10);
  protected readonly saved = signal(10);

  protected change(request: ChangeRequest<number | number[]>) {
    if (Number(request.value) > 30) {
      request.cancel();
      return;
    }
    this.cap.set(Number(request.value));
  }
}
