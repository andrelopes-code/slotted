import { Component } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import {
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlText } from '@slotted/angular/typography';

const BRAND = {
  '--slotted-fab-action-background': 'var(--slotted-surface-inverse)',
  '--slotted-fab-action-color': 'var(--slotted-surface)',
  '--slotted-fab-background': 'var(--slotted-surface-inverse)',
  '--slotted-fab-color': 'var(--slotted-surface)',
  '--slotted-fab-glow-color': 'transparent',
  '--slotted-fab-offset': '20px',
  '--slotted-fab-radius': '14px',
  '--slotted-fab-size': '52px',
};

@Component({
  selector: 'app-fab-custom',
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
    SlText,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Atelier</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <p slText style="padding-block: var(--slotted-space-6)">
          The button takes the ink of the brand, a tighter corner and a wider margin.
        </p>
      </div>

      <div slFab [style]="brand">
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="pencil"></svg></span>
          </span>
          <span slFabLabel>Sketch</span>
        </button>

        <div slFabActions>
          <button slFabAction>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="file-image"></svg></span>
            </span>
            <span slFabLabel>From a photo</span>
          </button>
          <button slFabAction>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="file"></svg></span>
            </span>
            <span slFabLabel>Blank page</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class FabCustom {
  readonly brand = BRAND;
}
