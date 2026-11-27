import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlFieldGroup, SlFieldGroupError, SlFieldGroupLegend } from '@slotted/angular/field-group';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-field-group-validation',
  imports: [
    SlButton,
    SlCheckbox,
    SlFieldGroup,
    SlFieldGroupError,
    SlFieldGroupLegend,
    SlInline,
    SlStack,
  ],
  template: `
    <form novalidate (submit)="submit($event)">
      <div slStack [gap]="4">
        <fieldset slFieldGroup required [invalid]="error() !== '' ? true : undefined">
          <legend slFieldGroupLegend>Alert channels</legend>
          <span slFieldGroupError live="assertive" reserve>{{ error() }}</span>
          <div slStack [gap]="2">
            <div slCheckbox name="channel" value="email">Email</div>
            <div slCheckbox name="channel" value="text">Text message</div>
          </div>
        </fieldset>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Save alerts</button>
          @if (saved()) {
            <span role="status">Saved.</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class FieldGroupValidation {
  readonly error = signal('');
  readonly saved = signal(false);

  submit(event: SubmitEvent): void {
    event.preventDefault();
    const channels = new FormData(event.target as HTMLFormElement).getAll('channel');
    this.error.set(channels.length === 0 ? 'Select at least one channel.' : '');
    this.saved.set(channels.length > 0);
  }
}
