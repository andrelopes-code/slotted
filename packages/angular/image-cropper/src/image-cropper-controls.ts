import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlSlider } from '@slotted/angular/slider';
import type { ChangeRequest } from '@slotted/core/state';

import { SlImageCropperFlip, SlImageCropperRotate } from './image-cropper-actions';
import { injectImageCropperParts } from './image-cropper-context';

/** The zoom: a slider between its two buttons. */
@Component({
  selector: '[slImageCropperZoom]',
  standalone: true,
  imports: [SlGlyph, SlIcon, SlIconButton, SlSlider],
  template: `
    <button
      slIconButton
      size="sm"
      variant="ghost"
      [attr.aria-label]="cropper.t('zoomOut')"
      [disabled]="off() || cropper.zoom() < 1.005"
      [focusableWhenDisabled]="!cropper.disabled()"
      (click)="step(-1)"
    >
      <span slIcon><svg slGlyph name="minus"></svg></span>
    </button>

    <div
      slSlider
      size="sm"
      valueLabel="none"
      [attr.aria-label]="cropper.t('zoom')"
      [disabled]="off()"
      [format]="format"
      [max]="fixed() ? 2 : cropper.maxZoom()"
      [min]="1"
      [step]="0.01"
      [value]="held()"
      (valueChangeRequest)="follow($event)"
      (valueCommit)="cropper.controller()?.release({ reason: 'pointer' })"
    ></div>

    <button
      slIconButton
      size="sm"
      variant="ghost"
      [attr.aria-label]="cropper.t('zoomIn')"
      [disabled]="off() || cropper.zoom() > cropper.maxZoom() - 0.005"
      [focusableWhenDisabled]="!cropper.disabled()"
      (click)="step(1)"
    >
      <span slIcon><svg slGlyph name="plus"></svg></span>
    </button>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-part': 'zoom',
    'data-part-zoom': '',
  },
})
export class SlImageCropperZoom {
  protected readonly cropper = injectImageCropperParts();
  protected readonly format: Intl.NumberFormatOptions = {
    style: 'percent',
    maximumFractionDigits: 0,
  };

  protected readonly fixed = computed(() => this.cropper.maxZoom() < 1.005);
  protected readonly off = computed(() => this.cropper.disabled() || this.fixed());
  protected readonly held = computed(() =>
    Math.min(Math.max(this.cropper.zoom(), 1), this.cropper.maxZoom()),
  );

  constructor() {
    /* Before the rail reads it: a finger moves it by hundredths, and a key by a whole step. */
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const answer = (event: KeyboardEvent) => this.onKeyDown(event);
    element.addEventListener('keydown', answer, { capture: true });
    inject(DestroyRef).onDestroy(() =>
      element.removeEventListener('keydown', answer, { capture: true }),
    );
  }

  protected step(by: number) {
    this.cropper.zoomTo(this.cropper.zoom() + by * this.cropper.zoomStep());
  }

  protected follow(request: ChangeRequest<number | number[]>) {
    this.cropper.controller()?.zoomTo(Number(request.value), {
      reason: 'pointer',
      event: request.source,
      follow: request.reason === 'pointer',
    });
  }

  private onKeyDown(event: KeyboardEvent) {
    const by = keyDirection(event);
    if (by === 0 || this.off()) return;

    event.preventDefault();
    this.cropper.controller()?.zoomTo(this.cropper.zoom() + by * this.cropper.zoomStep(), {
      reason: 'keyboard',
      event,
    });
  }
}

/** The row under the stage. Empty: a turn, a mirror, and the zoom. */
@Component({
  selector: '[slImageCropperControls]',
  standalone: true,
  imports: [SlImageCropperFlip, SlImageCropperRotate, SlImageCropperZoom],
  template: `<ng-content
    ><button slImageCropperRotate direction="counterclockwise"></button
    ><button slImageCropperFlip></button>
    <div slImageCropperZoom></div
  ></ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'data-part': 'controls', 'data-part-controls': '' },
})
export class SlImageCropperControls {}

/** Up or down of an arrow on the slider's own input; 0 for any other key or place. */
function keyDirection(event: KeyboardEvent): number {
  const target = event.target as HTMLElement;
  if (target.getAttribute('type') !== 'range') return 0;

  const isRtl = getComputedStyle(target).direction === 'rtl';
  switch (event.key) {
    case 'ArrowUp':
      return 1;
    case 'ArrowDown':
      return -1;
    case 'ArrowRight':
      return isRtl ? -1 : 1;
    case 'ArrowLeft':
      return isRtl ? 1 : -1;
    default:
      return 0;
  }
}
