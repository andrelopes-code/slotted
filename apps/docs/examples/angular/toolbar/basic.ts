import { Component } from '@angular/core';
import { SlButton, SlButtonStart, SlIconButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';
import { SlToolbar, SlToolbarSeparator, SlToolbarSpacer } from '@slotted/angular/toolbar';

@Component({
  selector: 'app-toolbar-basic',
  imports: [
    SlButton,
    SlButtonStart,
    SlGlyph,
    SlIcon,
    SlIconButton,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
    SlToolbar,
    SlToolbarSeparator,
    SlToolbarSpacer,
  ],
  template: `
    <div slToolbar aria-label="Orders">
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
      <button slButton>
        <span slButtonStart><svg slGlyph name="funnel"></svg></span>
        Filter
      </button>
      <div slToolbarSpacer></div>
      <button slIconButton aria-label="Refresh orders">
        <svg slGlyph name="rotate-ccw"></svg>
      </button>
      <button slIconButton aria-label="Export orders">
        <svg slGlyph name="download"></svg>
      </button>
      <div slToolbarSeparator></div>
      <button slButton tone="accent" variant="solid">
        <span slButtonStart><svg slGlyph name="plus"></svg></span>
        New order
      </button>
    </div>
  `,
})
export class ToolbarBasic {}
