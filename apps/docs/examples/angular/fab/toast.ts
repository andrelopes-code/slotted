import { Component, inject } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlToastRegion, SlToastService } from '@slotted/angular/toast';

const TASKS = [
  { title: 'Count the Reno shelf', note: 'Warehouse', due: 'Today' },
  { title: 'Call Meridian Packaging', note: 'Suppliers', due: 'Today' },
  { title: 'Approve March payroll', note: 'Finance', due: 'Friday' },
  { title: 'Photograph the spring line', note: 'Catalog', due: 'Monday' },
];

@Component({
  selector: 'app-fab-toast',
  imports: [
    SlContainer,
    SlFab,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlToastRegion,
  ],
  /* A queue for this example. The root service serves the whole application. */
  providers: [SlToastService],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Tasks</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Tasks" fill="inset" inset variant="ruled">
          @for (entry of tasks; track entry.title) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.title }}</span>
                  <span slListItemDescription>{{ entry.note }}</span>
                </div>
                <div slListItemEnd>{{ entry.due }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabButton (click)="finish()">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="check"></svg></span>
          </span>
          <span slFabLabel>Finish the first</span>
        </button>
      </div>

      <sl-toast-region attach="viewport" placement="bottom" />
    </div>
  `,
})
export class FabToast {
  private readonly toasts = inject(SlToastService);

  readonly tasks = TASKS;

  finish() {
    this.toasts.show({ title: 'Task finished', description: 'It is in the archive.' });
  }
}
