import { Component } from '@angular/core';
import { SlCard } from '@slotted/angular/card';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-gutter',
  imports: [SlCard, SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (gutter of gutters; track gutter) {
        <div slStack [gap]="1">
          <span slText size="sm" weight="semibold">{{ gutter }}</span>
          <div slCard>
            <div slScrollArea [gutter]="gutter" maxBlockSize="6rem">
              <div slScrollAreaContent>
                <div slStack [gap]="1">
                  <span slText align="center" size="sm">Order 48213</span>
                  <span slText align="center" size="sm" tone="muted">Ships Friday</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ScrollAreaGutterExample {
  protected readonly gutters = ['auto', 'stable', 'both-edges'] as const;
}
