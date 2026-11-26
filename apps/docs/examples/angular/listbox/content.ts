import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlListbox,
  SlListboxDescription,
  SlListboxIcon,
  SlListboxLabel,
  SlListboxMeta,
  SlListboxOption,
} from '@slotted/angular/listbox';

@Component({
  selector: 'app-listbox-content',
  imports: [
    SlGlyph,
    SlIcon,
    SlListbox,
    SlListboxDescription,
    SlListboxIcon,
    SlListboxLabel,
    SlListboxMeta,
    SlListboxOption,
  ],
  template: `
    <div slListbox aria-label="Warehouse document" indicator="none" defaultValue="pick-lists">
      <div slListboxOption value="pick-lists">
        <span slListboxIcon
          ><span slIcon><svg slGlyph name="inbox"></svg></span
        ></span>
        <span slListboxLabel>Pick lists</span>
        <span slListboxDescription>Orders grouped by aisle</span>
        <span slListboxMeta>42</span>
      </div>
      <div slListboxOption value="packing-slips">
        <span slListboxIcon
          ><span slIcon><svg slGlyph name="file-text"></svg></span
        ></span>
        <span slListboxLabel>Packing slips</span>
        <span slListboxDescription>Printed at the pack station</span>
        <span slListboxMeta>118</span>
      </div>
      <div slListboxOption value="return-labels">
        <span slListboxIcon
          ><span slIcon><svg slGlyph name="rotate-ccw"></svg></span
        ></span>
        <span slListboxLabel>Return labels</span>
        <span slListboxDescription>Prepaid, valid for 30 days</span>
        <span slListboxMeta>9</span>
      </div>
      <div slListboxOption value="customs-forms">
        <span slListboxIcon
          ><span slIcon><svg slGlyph name="file-spreadsheet"></svg></span
        ></span>
        <span slListboxLabel>Customs forms</span>
        <span slListboxDescription>International parcels only</span>
        <span slListboxMeta>17</span>
      </div>
    </div>
  `,
})
export class ListboxContent {}
