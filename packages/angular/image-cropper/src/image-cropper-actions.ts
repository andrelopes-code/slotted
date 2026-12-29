import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  forwardRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import type { AfterViewInit } from '@angular/core';
import {
  BUTTON_WAIT,
  provideButtonDefaults,
  resolveInertness,
  SlButton,
  SlIconButton,
} from '@slotted/angular/button';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

import { injectImageCropperParts } from './image-cropper-context';
import type { CropAxis } from './image-cropper.types';

/** The ring a button draws while it waits. */
const RING = `<span
    data-part="indicator"
    data-part-indicator=""
    data-ui="spinner"
    data-ui-spinner=""
    role="progressbar"
    [attr.aria-label]="t('loading')"
    ><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.875" />
      <circle cx="12" cy="12" r="8.875" pathLength="100" /></svg
  ></span>`;
/** The tools stand beside a picture: small, and without a box until the pointer is over them. */
const QUIET = provideButtonDefaults({ size: 'sm', variant: 'ghost' });

/** Turns the picture a quarter. */
@Component({
  selector: 'button[slImageCropperRotate]',
  standalone: true,
  exportAs: 'slImageCropperRotate',
  imports: [SlGlyph, SlIcon],
  template: `<span data-part="icon" data-part-icon=""
    ><ng-content
      ><span slIcon><svg slGlyph [name]="clockwise() ? 'rotate-cw' : 'rotate-ccw'"></svg></span
    ></ng-content>
    @if (waiting()) {
      ${RING}
    }
  </span>`,
  styleUrls: ['../../../styles/src/button/button.css', '../../../styles/src/spinner/spinner.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [SlWrittenAttributes],
  providers: [QUIET],
  host: {
    '[attr.data-part]': '"rotate"',
    '[attr.data-part-root]': 'null',
    '[attr.data-part-rotate]': "''",
    '[attr.aria-label]': 'writtenLabel() ?? ownLabel()',
    '[attr.data-disabled]': 'stateAttribute(isOff())',
  },
})
export class SlImageCropperRotate extends SlIconButton implements AfterViewInit {
  /** Clockwise by default. */
  readonly direction = input<'clockwise' | 'counterclockwise'>('clockwise');

  protected readonly cropper = injectImageCropperParts();
  protected readonly writtenLabel = injectWritten('aria-label');
  private readonly press = injectPress(() => this.cropper.rotate(this.direction()));

  protected readonly isOff = computed(() => this.disabled() || this.cropper.disabled());
  protected override readonly inert = resolveInertness({
    disabled: this.isOff,
    focusableWhenDisabled: this.focusableWhenDisabled,
    loading: this.loading,
  });
  protected readonly clockwise = computed(() => this.direction() === 'clockwise');
  protected readonly ownLabel = computed(() =>
    this.cropper.t(this.clockwise() ? 'rotateClockwise' : 'rotateCounterclockwise'),
  );

  override ngAfterViewInit() {
    super.ngAfterViewInit();
    this.press();
  }
}

/** Mirrors the picture. */
@Component({
  selector: 'button[slImageCropperFlip]',
  standalone: true,
  exportAs: 'slImageCropperFlip',
  imports: [SlGlyph, SlIcon],
  template: `<span data-part="icon" data-part-icon=""
    ><ng-content
      ><span slIcon><svg slGlyph name="flip-horizontal"></svg></span
    ></ng-content>
    @if (waiting()) {
      ${RING}
    }
  </span>`,
  styleUrls: ['../../../styles/src/button/button.css', '../../../styles/src/spinner/spinner.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [SlWrittenAttributes],
  providers: [QUIET],
  host: {
    '[attr.data-part]': '"flip"',
    '[attr.data-part-root]': 'null',
    '[attr.data-part-flip]': "''",
    '[attr.aria-label]': 'writtenLabel() ?? ownLabel()',
    '[attr.aria-pressed]': 'mirrored()',
    '[attr.data-axis]': 'axis()',
    '[attr.data-disabled]': 'stateAttribute(isOff())',
    '[attr.data-pressed]': 'stateAttribute(mirrored())',
  },
})
export class SlImageCropperFlip extends SlIconButton implements AfterViewInit {
  /** Horizontal by default. */
  readonly axis = input<CropAxis>('horizontal');

  protected readonly cropper = injectImageCropperParts();
  protected readonly writtenLabel = injectWritten('aria-label');
  private readonly press = injectPress(() => this.cropper.flip(this.axis()));

  protected readonly isOff = computed(() => this.disabled() || this.cropper.disabled());
  protected override readonly inert = resolveInertness({
    disabled: this.isOff,
    focusableWhenDisabled: this.focusableWhenDisabled,
    loading: this.loading,
  });
  private readonly isHorizontal = computed(() => this.axis() === 'horizontal');
  protected readonly ownLabel = computed(() =>
    this.cropper.t(this.isHorizontal() ? 'flipHorizontal' : 'flipVertical'),
  );
  protected readonly mirrored = computed(() => {
    const crop = this.cropper.value();

    return (this.isHorizontal() ? crop?.flipX : crop?.flipY) ?? false;
  });

  override ngAfterViewInit() {
    super.ngAfterViewInit();
    this.press();
  }
}

/** Back to the crop the picture opened with. */
@Component({
  selector: 'button[slImageCropperReset]',
  standalone: true,
  exportAs: 'slImageCropperReset',
  template: `<ng-content select="[slButtonStart]"></ng-content
    ><span data-part="label" data-part-label=""
      ><ng-content>{{ cropper.t('reset') }}</ng-content></span
    ><ng-content select="[slButtonEnd]"></ng-content>
    @if (waiting() && !hasVisualSlot()) {
      ${RING}
    }`,
  styleUrls: ['../../../styles/src/button/button.css', '../../../styles/src/spinner/spinner.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [QUIET, { provide: BUTTON_WAIT, useExisting: forwardRef(() => SlImageCropperReset) }],
  host: {
    '[attr.data-part]': '"reset"',
    '[attr.data-part-root]': 'null',
    '[attr.data-part-reset]': "''",
    '[attr.data-disabled]': 'stateAttribute(isOff())',
  },
})
export class SlImageCropperReset extends SlButton implements AfterViewInit {
  protected readonly cropper = injectImageCropperParts();
  private readonly press = injectPress(() => this.cropper.reset());

  protected readonly isOff = computed(
    () => this.disabled() || this.cropper.disabled() || !this.cropper.changed(),
  );
  /** With nothing to give back it stays in the tab order, so focus is not lost on the press that empties it. */
  protected override readonly inert = resolveInertness({
    disabled: this.isOff,
    focusableWhenDisabled: computed(() => this.focusableWhenDisabled() || !this.cropper.disabled()),
    loading: this.loading,
  });

  ngAfterViewInit() {
    this.press();
  }
}

/**
 * Answers the press of the button. Called after the view, so a `(click)` the
 * application writes runs first and may refuse the move.
 */
function injectPress(run: () => void): () => void {
  const element: HTMLElement = inject(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);

  return () => {
    const answer = (event: MouseEvent) => {
      if (!event.defaultPrevented) run();
    };
    element.addEventListener('click', answer);
    destroyRef.onDestroy(() => element.removeEventListener('click', answer));
  };
}
