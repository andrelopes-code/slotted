import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import {
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
import type { FabDirection } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const ATTACHMENTS: { label: string; glyph: GlyphName }[] = [
  { label: 'Photo', glyph: 'file-image' },
  { label: 'Voice', glyph: 'mic' },
  { label: 'File', glyph: 'paperclip' },
];

@Component({
  selector: 'app-fab-directions',
  imports: [
    SlContainer,
    SlFab,
    SlFabAction,
    SlFabActions,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlSegment,
    SlSegmentedControl,
    SlStack,
    SlText,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Delivery note</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <div slStack style="padding-block: var(--slotted-space-6)" [gap]="4">
          <div
            slSegmentedControl
            aria-label="Where the actions open"
            [value]="direction()"
            (valueChange)="direction.set($any($event.value))"
          >
            <label slSegment value="start">In a row</label>
            <label slSegment value="up">In a column</label>
          </div>
          <p slText>Two pallets left the Reno dock at 9:40. One carton has a torn corner.</p>
          <p slText size="sm" tone="muted">{{ added() }}</p>
        </div>
      </div>

      <div slFab>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>Attach</span>
        </button>

        <div slFabActions [direction]="direction()">
          @for (kind of attachments; track kind.label) {
            <button slFabAction (click)="added.set(kind.label + ' attached.')">
              <span slFabIcon>
                <span slIcon><svg slGlyph [name]="kind.glyph"></svg></span>
              </span>
              <span slFabLabel>{{ kind.label }}</span>
            </button>
          }
        </div>
      </div>
    </div>
  `,
})
export class FabDirections {
  readonly attachments = ATTACHMENTS;
  readonly direction = signal<FabDirection>('start');
  readonly added = signal('Nothing attached yet.');
}
