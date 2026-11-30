import { Component } from '@angular/core';
import { SlToggleButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';
import { SlToolbar, SlToolbarSeparator } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-key-owners',
  imports: [
    SlGlyph,
    SlIcon,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
    SlToggleButton,
    SlToolbar,
    SlToolbarSeparator,
  ],
  template: `
    <div slToolbar aria-label="Order filters" variant="outline">
      <div slTextField>
        <span slTextFieldStart>
          <span slIcon><svg slGlyph name="search"></svg></span>
        </span>
        <input
          slTextFieldInput
          aria-label="Search orders"
          placeholder="Search orders"
          type="search"
        />
      </div>
      <div slToolbarSeparator></div>
      <button slToggleButton defaultPressed>Open</button>
      <button slToggleButton>Backordered</button>
    </div>
  `,
})
export class ToolbarKeyOwners {}
