import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-type',
  imports: [SlGlyph, SlIcon, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <span slText size="xs">
        <span slIcon size="text"><svg slGlyph name="clock"></svg></span>
        Pickup window closes at 17:30
      </span>
      <span slText size="md">
        <span slIcon size="text"><svg slGlyph name="calendar"></svg></span>
        Next cycle count on 14 March
      </span>
      <span slText size="xl">
        <span slIcon size="text"><svg slGlyph name="trending-up"></svg></span>
        Revenue up 8.4% this week
      </span>
    </div>
  `,
})
export class IconTypeExample {}
