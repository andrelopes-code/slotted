import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabGroup, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const HELP: { label: string; glyph: GlyphName }[] = [
  { label: 'Guide', glyph: 'circle-question' },
  { label: 'Tour', glyph: 'play' },
  { label: 'Chat', glyph: 'mic' },
];

@Component({
  selector: 'app-fab-group',
  imports: [
    SlContainer,
    SlFab,
    SlFabButton,
    SlFabGroup,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlText,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Set up your store</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <div slStack style="padding-block: var(--slotted-space-6)" [gap]="4">
          <p slText>
            Add your products, connect a carrier and print the first label. It takes about ten
            minutes.
          </p>
          <p slText size="sm" tone="muted">{{ asked() }}</p>
        </div>
      </div>

      <div slFab shape="rounded" tone="surface">
        <div slFabGroup aria-label="Help">
          @for (item of help; track item.label) {
            <button slFabButton (click)="asked.set(item.label + ' opened.')">
              <span slFabIcon>
                <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
              </span>
              <span slFabLabel>{{ item.label }}</span>
            </button>
          }
        </div>
      </div>
    </div>
  `,
})
export class FabGroupExample {
  readonly help = HELP;
  readonly asked = signal('Pick one of the three to begin.');
}
