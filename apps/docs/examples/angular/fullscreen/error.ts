import { Component, signal } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlFullscreen, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-error',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlFullscreen,
    SlFullscreenTrigger,
    SlHeading,
    SlInline,
    SlText,
  ],
  template: `
    <div slFullscreen (fullscreenError)="failure.set($event.kind)">
      <div slCard>
        <div slCardHeader>
          <div slInline align="center" justify="between">
            <h2 slHeading size="md">Warehouse floor plan</h2>
            <button slFullscreenTrigger></button>
          </div>
        </div>
        <div slCardBody>
          <p slText>Last error: {{ failure() ?? 'none' }}</p>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenErrorExample {
  protected readonly failure = signal<string | null>(null);
}
