import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  numberAttribute,
  ViewEncapsulation,
} from '@angular/core';
import type { AfterViewInit } from '@angular/core';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlTooltip,
  SlTooltipContent,
  SlTooltipLayer,
  SlTooltipTrigger,
} from '@slotted/angular/tooltip';
import { createBackToTop, observeFabPress } from '@slotted/core/fab';
import type { BackToTopHandle } from '@slotted/core/fab';

import { SlFab } from './fab';
import { FAB_HINT, injectFabHint } from './fab-hint';

/**
 * Takes the reader to the top of what they scrolled. It comes once they are
 * far from it, and its outline says how much was read. Alone in an `slFab` it
 * stands in the corner; beside an `slFabButton` it stands over it. An `slIcon`
 * written in it takes the place of the arrow.
 */
@Component({
  selector: 'button[slFabBackToTop]',
  standalone: true,
  exportAs: 'slFabBackToTop',
  imports: [SlGlyph, SlIcon, SlTooltipContent, SlTooltipLayer],
  hostDirectives: [SlWrittenAttributes, SlTooltip, SlTooltipTrigger],
  providers: [FAB_HINT],
  template: `
    <svg aria-hidden="true" data-part="ring" data-part-ring="" focusable="false">
      <rect />
      <rect data-line="" pathLength="100" />
    </svg>
    <span aria-hidden="true" data-part="icon" data-part-icon=""
      ><ng-content
        ><span slIcon><svg slGlyph name="arrow-up"></svg></span></ng-content
    ></span>
    <ng-template slTooltipLayer>
      <div slTooltipContent>{{ words() }}</div>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-part': 'back-to-top',
    'data-part-back-to-top': '',
    type: 'button',
    '[attr.aria-label]': "ariaLabel() ?? fab.t('backToTop')",
  },
})
export class SlFabBackToTop implements AfterViewInit {
  /** The button's name, over the catalog's. */
  readonly ariaLabel = injectWritten('aria-label');
  /** How far down the reader is before the button comes, in pixels. */
  readonly threshold = input(120, { transform: numberAttribute });

  protected readonly fab = inject(SlFab);
  protected readonly words = injectFabHint();
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private handle: BackToTopHandle | null = null;

  constructor() {
    afterNextRender(() => this.destroyRef.onDestroy(observeFabPress(this.native)));

    afterRenderEffect((onCleanup) => {
      const handle = createBackToTop({
        button: this.native,
        scroller: this.fab.scrollerNode(),
        threshold: this.threshold(),
      });
      this.handle = handle;

      onCleanup(handle.destroy);
    });
  }

  /** After the view, so a `(click)` the application writes runs first and may refuse the move. */
  ngAfterViewInit() {
    const go = (event: MouseEvent) => {
      if (!event.defaultPrevented) this.handle?.go();
    };
    this.native.addEventListener('click', go);
    this.destroyRef.onDestroy(() => this.native.removeEventListener('click', go));
  }
}
