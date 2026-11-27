import { Component } from '@angular/core';
import {
  SlActionBar,
  SlActionBarAction,
  SlActionBarActions,
  SlActionBarStatus,
} from '@slotted/angular/action-bar';
import { SlButton } from '@slotted/angular/button';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-action-bar-sticky',
  imports: [
    SlActionBar,
    SlActionBarAction,
    SlActionBarActions,
    SlActionBarStatus,
    SlButton,
    SlScrollArea,
    SlScrollAreaContent,
    SlStack,
    SlText,
  ],
  template: `
    <div slScrollArea maxBlockSize="14rem" [messages]="{ label: 'Lines of order SO-20418' }">
      <div slScrollAreaContent>
        <div slStack [gap]="3">
          @for (line of lines; track line) {
            <span slText size="sm">{{ line }}</span>
          }
          <div slActionBar aria-label="Order SO-20418 actions" sticky variant="raised">
            <div slActionBarStatus>8 lines</div>
            <div slActionBarActions>
              <div slActionBarAction>
                <button slButton>Save changes</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ActionBarStickyExample {
  protected readonly lines = [
    'Waterproof shell jacket, 24 units',
    'Trail running shoes, 40 units',
    'Insulated bottle 750 ml, 120 units',
    'Merino base layer, 60 units',
    'Camp stove, 18 units',
    'Headlamp 400 lumens, 75 units',
    'Dry bag 20 L, 90 units',
    'Trekking poles, 32 units',
  ];
}
