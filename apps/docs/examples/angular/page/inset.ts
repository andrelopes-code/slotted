import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-inset',
  imports: [SlCard, SlCardBody, SlPage, SlPageBody, SlStack, SlText],
  template: `<div slStack [gap]="4">
    @for (inset of insets; track inset) {
      <div slPage landmark="none" width="content" [inset]="inset">
        <div slPageBody>
          <div slCard>
            <div slCardBody>
              <p slText>Inset {{ inset }}</p>
            </div>
          </div>
        </div>
      </div>
    }
  </div>`,
})
export class PageInsetExample {
  protected readonly insets = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
}
