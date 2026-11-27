import { Component } from '@angular/core';
import { SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-icon-artwork',
  imports: [SlIcon, SlInline, SlText],
  template: `
    <div slInline align="center" [gap]="3">
      <span slIcon size="lg" tone="accent">
        <svg
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 7l9-4 9 4-9 4-9-4z" />
          <path d="M3 7v10l9 4 9-4V7" />
          <path d="M12 11v10" />
        </svg>
      </span>
      <span slText>Pallet 7 of 12 loaded</span>
    </div>
  `,
})
export class IconArtworkExample {}
