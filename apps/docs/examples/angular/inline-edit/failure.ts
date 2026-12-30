import { Component, signal } from '@angular/core';
import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

const TAKEN = ['Chai', 'Chang', 'Aniseed Syrup'];

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => clearTimeout(timer));
  });

@Component({
  selector: 'app-inline-edit-failure',
  imports: [SlInlineEdit, SlInlineEditEditor, SlStack, SlSwitch, SlTextField, SlTextFieldInput],
  template: `
    <div slStack [gap]="4">
      <sl-inline-edit label="Product name" value="Ikura" [commit]="saveName">
        <ng-template slInlineEditEditor let-field>
          <div slTextField [size]="field.size">
            <input
              slTextFieldInput
              [attr.aria-label]="field.label"
              [attr.aria-describedby]="field.describedBy"
              [invalid]="field.invalid"
              [readonly]="field.readOnly"
              [value]="field.value"
              (valueChange)="field.setValue($event)"
            />
          </div>
        </ng-template>
      </sl-inline-edit>
      <span slSwitch [(checked)]="offline"> Catalog offline </span>
    </div>
  `,
})
export class InlineEditFailure {
  protected readonly offline = signal(false);

  protected readonly saveName = async (name: string, { signal }: { signal: AbortSignal }) => {
    await wait(700, signal);
    if (this.offline()) throw new Error('Catalog service unavailable');
    if (TAKEN.includes(name.trim())) return `${name.trim()} is already in the catalog.`;
  };
}
