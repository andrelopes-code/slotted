import { Component } from '@angular/core';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import { SlFullscreen, SlFullscreenTrigger } from '@slotted/angular/fullscreen';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-fullscreen-layout',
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
    <div slFullscreen mode="layout">
      <div slCard>
        <div slCardHeader>
          <div slInline align="center" justify="between">
            <h2 slHeading size="md">Supply agreement</h2>
            <button slFullscreenTrigger></button>
          </div>
        </div>
        <div slCardBody>
          <div slStack [gap]="3">
            <p slText>
              4.1 Delivery. Meridian Packaging delivers pallets to the Rotterdam warehouse every
              Tuesday and Friday before 14:00.
            </p>
            <p slText>
              4.2 Payment. Northwind settles each invoice 30 days after the delivery date.
            </p>
            <p slText>4.3 Returns. Damaged pallets are collected within 5 working days.</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FullscreenLayoutExample {}
