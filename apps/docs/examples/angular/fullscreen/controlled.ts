import { Component, signal } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlFullscreen, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-controlled',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlFullscreen,
    SlFullscreenTrigger,
    SlHeading,
    SlInline,
    SlStack,
    SlText,
  ],
  template: `
    <div
      slFullscreen
      [(fullscreen)]="presenting"
      (fullscreenChangeRequest)="reason.set($event.reason)"
    >
      <div slCard>
        <div slCardHeader>
          <div slInline align="center" justify="between">
            <h2 slHeading size="md">Cold storage</h2>
            <button slFullscreenTrigger></button>
          </div>
        </div>
        <div slCardBody>
          <div slStack [gap]="2">
            <p slText>Full screen: {{ presenting() ? 'on' : 'off' }}</p>
            <p slText>Last request: {{ reason() }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenControlledExample {
  protected readonly presenting = signal(false);
  protected readonly reason = signal('none yet');
}
