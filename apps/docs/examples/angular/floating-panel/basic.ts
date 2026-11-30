import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlFloatingPanel,
  SlFloatingPanelBody,
  SlFloatingPanelClose,
  SlFloatingPanelHandle,
  SlFloatingPanelTitle,
} from '@slotted/angular/floating-panel';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-floating-panel-basic',
  imports: [
    SlButton,
    SlFloatingPanel,
    SlFloatingPanelBody,
    SlFloatingPanelClose,
    SlFloatingPanelHandle,
    SlFloatingPanelTitle,
    SlInline,
    SlStack,
    SlText,
  ],
  template: `
    <button slButton type="button" (click)="open.set(true)">Open shipping estimate</button>

    <section slFloatingPanel [open]="open()" (openChange)="open.set($event)">
      <div slFloatingPanelHandle>
        <h2 slFloatingPanelTitle>Shipping estimate</h2>
        <button slFloatingPanelClose></button>
      </div>
      <div slFloatingPanelBody>
        <div slStack [gap]="3">
          <div slInline justify="between">
            <p slText size="sm" tone="muted">Order 48213</p>
            <p slText size="sm">14 cases</p>
          </div>
          <div slInline justify="between">
            <p slText size="sm" tone="muted">Freight</p>
            <p slText size="sm">$86.40</p>
          </div>
          <div slInline justify="between">
            <p slText size="sm" weight="semibold">Total</p>
            <p slText size="sm" weight="semibold">$1,326.40</p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class FloatingPanelBasic {
  protected readonly open = signal(false);
}
