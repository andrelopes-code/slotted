import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlInline } from '@slotted/angular/inline';
import { SlSlider } from '@slotted/angular/slider';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-slider-form',
  imports: [SlButton, SlField, SlFieldLabel, SlInline, SlSlider, SlStack, SlText],
  template: `
    <form (submit)="submit($event)" (reset)="submitted.set(null)">
      <div slStack [gap]="5">
        <div slField>
          <label slFieldLabel>Reorder point</label>
          <div slSlider name="reorderPoint" [defaultValue]="120" [max]="500" [step]="10"></div>
        </div>
        <div slField>
          <label slFieldLabel>Order value band</label>
          <div
            slSlider
            name="orderValue"
            [defaultValue]="[240, 780]"
            [max]="1000"
            [step]="10"
            [thumbLabels]="thumbLabels"
          ></div>
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Save</button>
          <button slButton type="reset" tone="secondary" variant="outline">Reset</button>
        </div>
        @if (submitted(); as entries) {
          <span slText size="sm" tone="muted">Submitted {{ entries }}</span>
        }
      </div>
    </form>
  `,
})
export class SliderForm {
  protected readonly thumbLabels = ['Minimum order value', 'Maximum order value'];
  protected readonly submitted = signal<string | null>(null);

  protected submit(event: SubmitEvent) {
    event.preventDefault();
    const entries = [...new FormData(event.target as HTMLFormElement).entries()];
    this.submitted.set(entries.map(([name, value]) => `${name} ${String(value)}`).join(', '));
  }
}
