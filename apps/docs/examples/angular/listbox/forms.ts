import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import {
  SlListbox,
  SlListboxIndicator,
  SlListboxLabel,
  SlListboxOption,
} from '@slotted/angular/listbox';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-listbox-forms',
  imports: [
    ReactiveFormsModule,
    SlButton,
    SlInline,
    SlListbox,
    SlListboxIndicator,
    SlListboxLabel,
    SlListboxOption,
    SlStack,
    SlText,
  ],
  template: `
    <form (ngSubmit)="submit()">
      <div slStack [gap]="4">
        <div
          slListbox
          aria-label="Sales regions"
          selectionMode="multiple"
          required
          [formControl]="regions"
        >
          @for (region of options; track region) {
            <div slListboxOption [value]="region">
              <span slListboxIndicator></span>
              <span slListboxLabel>{{ region }}</span>
            </div>
          }
        </div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Save</button>
          @if (submitted(); as names) {
            <span slText size="sm" tone="muted">Submitted {{ names }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class ListboxForms {
  protected readonly options = ['Northeast', 'Midwest', 'South', 'Mountain West', 'Pacific'];
  protected readonly regions = new FormControl<string[]>(['Midwest'], { nonNullable: true });
  protected readonly submitted = signal<string | null>(null);

  protected submit() {
    const names = this.regions.value;
    this.submitted.set(names.length > 0 ? names.join(', ') : 'nothing');
  }
}
