import { Component, signal } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import {
  SlBubble,
  SlBubbleContent,
  SlMessage,
  SlMessageActions,
  SlMessageBody,
  SlMessageFooter,
  SlMessageVersions,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-footer',
  imports: [
    SlBubble,
    SlBubbleContent,
    SlGlyph,
    SlIconButton,
    SlMessage,
    SlMessageActions,
    SlMessageBody,
    SlMessageFooter,
    SlMessageVersions,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <article
        slMessage
        actionsVisibility="always"
        [versionCount]="drafts.length"
        [(version)]="version"
      >
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>{{ drafts[version()] }}</div>
          </div>
          <div slMessageFooter>
            <div slMessageVersions></div>
            <div slMessageActions>
              <button slIconButton aria-label="Copy reply" variant="ghost" size="sm">
                <svg slGlyph name="copy"></svg>
              </button>
              <button slIconButton aria-label="Regenerate reply" variant="ghost" size="sm">
                <svg slGlyph name="rotate-cw"></svg>
              </button>
            </div>
          </div>
        </div>
      </article>
      <article slMessage actionsVisibility="hover">
        <div slMessageBody>
          <div slBubble>
            <div slBubbleContent>Hover the message or tab into it to reveal its actions.</div>
          </div>
          <div slMessageFooter>
            <div slMessageActions>
              <button slIconButton aria-label="Copy reply" variant="ghost" size="sm">
                <svg slGlyph name="copy"></svg>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  `,
})
export class MessageFooterExample {
  protected readonly drafts = [
    'The payout failed because the destination account does not exist at the bank.',
    'The bank returned the payout with error R03: no account matches the IBAN on file.',
    'Payout 7731 was returned. The IBAN on file does not match any account at the bank.',
  ];
  protected readonly version = signal(0);
}
