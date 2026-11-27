import { Component } from '@angular/core';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-library-glyphs',
  imports: [SlGlyph, SlGrid, SlIcon, SlInline, SlText],
  template: `
    <div slGrid [columns]="3" [gap]="4">
      @for (name of glyphs; track name) {
        <div slInline align="center" [gap]="2">
          <span slIcon><svg slGlyph [name]="name"></svg></span>
          <span slText size="xs">{{ name }}</span>
        </div>
      }
    </div>
  `,
})
export class IconLibraryGlyphsExample {
  protected readonly glyphs: readonly GlyphName[] = [
    'search',
    'calendar',
    'bell',
    'download',
    'upload',
    'copy',
    'pencil',
    'trash',
    'lock',
    'inbox',
    'paperclip',
    'chevron-right',
  ];
}
