import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';

@Component({
  selector: 'app-description-list-empty',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
  ],
  template: `
    <div slDescriptionList variant="ruled">
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Account manager</dt>
        <dd slDescriptionListDescription>Dana Whitfield</dd>
      </div>

      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Secondary contact</dt>
        <dd slDescriptionListDescription empty></dd>
      </div>

      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Purchase order</dt>
        <dd slDescriptionListDescription empty placeholder="Not issued yet"></dd>
      </div>
    </div>
  `,
})
export class DescriptionListEmptyExample {}
