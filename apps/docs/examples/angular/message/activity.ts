import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlMessage,
  SlMessageActivity,
  SlMessageActivityStep,
  SlMessageActivityStepIcon,
  SlMessageBody,
} from '@slotted/angular/message';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-message-activity',
  imports: [
    SlGlyph,
    SlIcon,
    SlMessage,
    SlMessageActivity,
    SlMessageActivityStep,
    SlMessageActivityStepIcon,
    SlMessageBody,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <article slMessage status="streaming">
        <div slMessageBody>
          <div slMessageActivity>
            <div slMessageActivityStep status="complete">
              <span slIcon slMessageActivityStepIcon><svg slGlyph name="file-text"></svg></span>
              Read the payout log for 28 September
            </div>
            <div slMessageActivityStep status="complete">
              <span slIcon slMessageActivityStepIcon>
                <svg slGlyph name="file-spreadsheet"></svg>
              </span>
              Matched 126 payouts to the bank file
            </div>
            <div slMessageActivityStep status="current">
              <span slIcon slMessageActivityStepIcon><svg slGlyph name="search"></svg></span>
              Looking for the cause of error R03
            </div>
            <div slMessageActivityStep status="pending">
              <span slIcon slMessageActivityStepIcon><svg slGlyph name="pencil"></svg></span>
              Drafting the reply
            </div>
          </div>
        </div>
      </article>
      <article slMessage>
        <div slMessageBody>
          <div slMessageActivity variant="plain">
            <div slMessageActivityStep status="complete">Checked the carrier calendar</div>
            <div slMessageActivityStep>Comparing the three pickup windows</div>
          </div>
        </div>
      </article>
      <article slMessage>
        <div slMessageBody>
          <div slMessageActivity [shimmer]="false">
            <div slMessageActivityStep>Waiting for the bank to confirm the credit</div>
          </div>
        </div>
      </article>
    </div>
  `,
})
export class MessageActivityExample {}
