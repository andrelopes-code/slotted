import { Component } from '@angular/core';
import { SlFullscreen, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-trigger',
  imports: [SlFullscreen, SlFullscreenTrigger, SlInline, SlStack, SlText],
  template: `
    <div slFullscreen>
      <div slStack [gap]="3">
        <p slText size="sm" tone="muted">Ghost, steps sm, md and lg</p>
        <div slInline align="center" [gap]="3">
          <button slFullscreenTrigger size="sm"></button>
          <button slFullscreenTrigger size="md"></button>
          <button slFullscreenTrigger size="lg"></button>
        </div>
        <p slText size="sm" tone="muted">Outline, steps sm, md and lg</p>
        <div slInline align="center" [gap]="3">
          <button slFullscreenTrigger size="sm" variant="outline"></button>
          <button slFullscreenTrigger size="md" variant="outline"></button>
          <button slFullscreenTrigger size="lg" variant="outline"></button>
        </div>
        <p slText size="sm" tone="muted">Disabled</p>
        <div slInline align="center" [gap]="3">
          <button slFullscreenTrigger disabled></button>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenTriggerExample {}
