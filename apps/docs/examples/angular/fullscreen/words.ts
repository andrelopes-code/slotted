import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlFullscreen, SlFullscreenIcon, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-words',
  imports: [
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlFullscreen,
    SlFullscreenIcon,
    SlFullscreenTrigger,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlInline,
    SlText,
  ],
  template: `
    <div slFullscreen #fs="slFullscreen" [messages]="messages">
      <div slCard>
        <div slCardHeader>
          <div slInline align="center" justify="between">
            <h2 slHeading size="md">Quarterly inventory review</h2>
            <button slFullscreenTrigger variant="outline">
              <span slFullscreenIcon slIcon>
                <svg slGlyph [name]="fs.fullscreen() ? 'x' : 'presentation'"></svg>
              </span>
            </button>
          </div>
        </div>
        <div slCardBody>
          <p slText>Stock value fell 3.2% against the second quarter.</p>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenWordsExample {
  protected readonly messages = {
    enter: 'Present',
    entered: 'Presenting. Press Escape to exit.',
    exit: 'End presentation',
    exited: 'Presentation ended.',
  };
}
