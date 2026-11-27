import { Component } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import {
  provideFullscreenDefaults,
  SlFullscreen,
  SlFullscreenTrigger,
} from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-defaults',
  imports: [SlCard, SlCardBody, SlFullscreen, SlFullscreenTrigger, SlInline, SlStack, SlText],
  providers: [provideFullscreenDefaults({ mode: 'layout', size: 'sm', variant: 'outline' })],
  template: `
    <div slStack [gap]="3">
      <div slFullscreen>
        <div slCard>
          <div slCardBody>
            <div slInline align="center" justify="between">
              <p slText>Inbound dock</p>
              <button slFullscreenTrigger></button>
            </div>
          </div>
        </div>
      </div>

      <div slFullscreen>
        <div slCard>
          <div slCardBody>
            <div slInline align="center" justify="between">
              <p slText>Outbound dock</p>
              <button slFullscreenTrigger></button>
            </div>
          </div>
        </div>
      </div>

      <div slFullscreen>
        <div slCard>
          <div slCardBody>
            <div slInline align="center" justify="between">
              <p slText>Returns dock</p>
              <button slFullscreenTrigger size="lg" variant="ghost"></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenDefaultsExample {}
