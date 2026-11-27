import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName, IconTone } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-tones',
  imports: [SlGlyph, SlGrid, SlIcon, SlInline, SlText],
  template: `
    <div slGrid [columns]="2" [gap]="4">
      @for (entry of tones; track entry.tone) {
        <div slInline align="center" [gap]="2">
          <span slIcon [tone]="entry.tone"><svg slGlyph [name]="entry.glyph"></svg></span>
          <span slText size="sm">{{ entry.tone }}</span>
        </div>
      }
    </div>
  `,
})
export class IconTonesExample {
  protected readonly tones: readonly { glyph: GlyphName; tone: IconTone }[] = [
    { glyph: 'pin', tone: 'inherit' },
    { glyph: 'file', tone: 'default' },
    { glyph: 'clock', tone: 'muted' },
    { glyph: 'star', tone: 'accent' },
    { glyph: 'circle-info', tone: 'info' },
    { glyph: 'circle-check', tone: 'success' },
    { glyph: 'circle-alert', tone: 'warning' },
    { glyph: 'circle-x', tone: 'danger' },
  ];
}
