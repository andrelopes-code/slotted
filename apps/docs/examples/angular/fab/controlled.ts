import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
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
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fab-controlled',
  imports: [
    SlButton,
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
    SlStack,
    SlText,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Warehouse</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <div
          slStack
          style="align-items: flex-start; padding-block: var(--slotted-space-6)"
          [gap]="4"
        >
          <p slText>
            {{ open() ? 'The actions are open.' : 'The actions are closed.' }} Last change:
            {{ reason() }}.
          </p>
          <button slButton type="button" variant="outline" (click)="open.set(true)">
            Receive stock
          </button>
        </div>
      </div>

      <div slFab openOnHover [(open)]="open" (openChangeRequest)="reason.set($event.reason)">
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>Receive</span>
        </button>

        <div slFabActions>
          <button slFabAction>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="search"></svg></span>
            </span>
            <span slFabLabel>Scan a code</span>
          </button>
          <button slFabAction disabled>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="file-text"></svg></span>
            </span>
            <span slFabLabel>From an invoice</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class FabControlled {
  readonly open = signal(false);
  readonly reason = signal('nothing yet');
}
