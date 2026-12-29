import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  untracked,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlProgressCircle } from '@slotted/angular/progress-indicator';
import { createCropStage, cropBounds, cropPlace } from '@slotted/core/image-cropper';
import type { CropHandle } from '@slotted/core/image-cropper';

import { injectImageCropperParts } from './image-cropper-context';

/** The two that move from the keyboard come last, over the corners they meet. */
const POINTER_HANDLES: readonly CropHandle[] = ['n', 'w', 'nw', 'ne', 'sw', 'se'];

/**
 * Where the picture is worked on: the picture, the frame over it, and the
 * handles while the ratio is free. A drag, a pinch, the wheel and the keys are
 * answered here.
 */
@Component({
  selector: '[slImageCropperStage]',
  standalone: true,
  imports: [SlGlyph, SlIcon, SlProgressCircle],
  template: `
    @if (cropper.status() !== 'error') {
      <img
        #picture
        alt=""
        data-part="picture"
        data-part-picture=""
        draggable="false"
        [attr.crossorigin]="cropper.crossOrigin() ?? null"
        [attr.src]="cropper.url()"
        (error)="cropper.fail()"
        (load)="cropper.open(picture)"
      />

      <div data-part="viewport" data-part-viewport="">
        <!-- The frame is one thumb over two axes, as the area of the color picker is. -->
        <div
          data-part="frame"
          data-part-frame=""
          role="slider"
          aria-valuemax="100"
          aria-valuemin="0"
          [attr.aria-disabled]="cropper.disabled() ? 'true' : null"
          [attr.aria-label]="cropper.t('position')"
          [attr.aria-roledescription]="cropper.t('positionRole')"
          [attr.aria-valuenow]="place().x"
          [attr.aria-valuetext]="cropper.t('positionValue', place())"
          [attr.tabindex]="cropper.disabled() ? -1 : 0"
        >
          <span aria-hidden="true" data-part="grid" data-part-grid=""></span>
        </div>

        @if (cropper.resizable()) {
          @for (handle of handles; track handle) {
            <span
              aria-hidden="true"
              data-part="handle"
              data-part-handle=""
              [attr.data-handle]="handle"
            ></span>
          }

          @for (edge of edges(); track edge.handle) {
            <div
              data-part="handle"
              data-part-handle=""
              role="slider"
              tabindex="0"
              aria-valuemin="1"
              [attr.aria-label]="edge.label"
              [attr.aria-orientation]="edge.orientation"
              [attr.aria-valuemax]="edge.most"
              [attr.aria-valuenow]="edge.length"
              [attr.aria-valuetext]="cropper.t('pixels', { count: edge.length })"
              [attr.data-handle]="edge.handle"
            ></div>
          }

          @if (cropper.value(); as crop) {
            <span aria-hidden="true" data-part="size" data-part-size="">{{
              cropper.t('dimensions', { width: crop.width, height: crop.height })
            }}</span>
          }
        }
      </div>
    }

    @if (cropper.status() !== 'ready') {
      <div data-part="status" data-part-status="">
        @if (cropper.status() === 'loading') {
          <div
            slProgressCircle
            size="sm"
            [attr.aria-label]="cropper.t('loading')"
            [delay]="200"
          ></div>
        } @else {
          <span slIcon size="lg"><svg slGlyph name="image-off"></svg></span>
          <span role="alert">{{ cropper.t('error') }}</span>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-part': 'stage',
    'data-part-stage': '',
    '[attr.data-grid]': 'cropper.grid()',
    '[attr.data-resizable]': "cropper.resizable() ? '' : null",
  },
})
export class SlImageCropperStage {
  protected readonly cropper = injectImageCropperParts();
  protected readonly handles = POINTER_HANDLES;
  private readonly picture = viewChild<ElementRef<HTMLImageElement>>('picture');
  private readonly native: HTMLElement = inject(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);

  protected readonly place = computed(() => {
    const [crop, size] = [this.cropper.value(), this.cropper.size()];

    return crop === null || size === null ? { x: 50, y: 50 } : cropPlace(crop, size);
  });

  protected readonly edges = computed(() => {
    const { size, t, value } = this.cropper;
    const [crop, picture] = [value(), size()];
    const bounds = crop === null || picture === null ? null : cropBounds(picture, crop.rotation);

    return [
      {
        handle: 'e',
        label: t('cropWidth'),
        length: crop?.width ?? 0,
        most: Math.round(bounds?.width ?? 0),
        orientation: 'horizontal',
      },
      {
        handle: 's',
        label: t('cropHeight'),
        length: crop?.height ?? 0,
        most: Math.round(bounds?.height ?? 0),
        orientation: 'vertical',
      },
    ];
  });

  constructor() {
    afterNextRender(() => this.connect());

    /* A picture read, or refused, before the page was hydrated fired its event with nobody listening. */
    afterRenderEffect(() => {
      const picture = this.picture()?.nativeElement ?? null;
      this.cropper.image.set(picture);
      const url = this.cropper.url();
      /* An address set since the last check is not on the picture yet, which stands empty and complete. */
      if (url === null || picture?.getAttribute('src') !== url || !picture.complete) return;

      untracked(() => {
        if (picture.naturalWidth > 0) this.cropper.open(picture);
        else this.cropper.fail();
      });
    });

    afterRenderEffect(() => {
      const { controller, disabled, rules, size, status, value } = this.cropper;
      for (const read of [disabled, rules, size, status, value]) read();
      controller()?.update();
    });
  }

  private connect() {
    const root = this.native.closest<HTMLElement>('[data-ui="image-cropper"]');
    if (root === null) return;

    const { commit, controller, disabled, request, rules, size, value, zoomStep } = this.cropper;
    const handle = createCropStage({
      root,
      stage: this.native,
      getState: () => ({
        crop: value(),
        disabled: disabled(),
        rules: rules(),
        size: size(),
        zoomStep: zoomStep(),
      }),
      onRequest: request,
      onCommit: commit,
    });
    controller.set(handle);

    this.destroyRef.onDestroy(() => {
      controller.set(null);
      handle.destroy();
    });
  }
}
