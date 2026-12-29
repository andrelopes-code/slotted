import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
  numberAttribute,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { injectWritten, SlWrittenAttributes } from '@slotted/angular/host';
import { injectMessages } from '@slotted/angular/i18n';
import { imageCropperMessages } from '@slotted/core/i18n';
import type { ImageCropperMessages, PartialMessages } from '@slotted/core/i18n';
import { cropZoom, highestZoom, isUndersized, sameCrop } from '@slotted/core/image-cropper';
import type { CropRules, CropStageHandle } from '@slotted/core/image-cropper';

import { createCropActions } from './crop-actions';
import { injectCropPicture } from './crop-picture';
import { injectCropValue } from './crop-value';
import { IMAGE_CROPPER_PARTS } from './image-cropper-context';
import type { ImageCropperParts } from './image-cropper-context';
import { SlImageCropperControls } from './image-cropper-controls';
import { injectImageCropperDefaults } from './image-cropper-defaults';
import { SlImageCropperStage } from './image-cropper-stage';
import type {
  CropAxis,
  CropFit,
  CropImageOptions,
  CropShape,
  ImageCrop,
  ImageCropperGrid,
  ImageCropperHandle,
  ImageCropperValueRequest,
} from './image-cropper.types';

/**
 * Cuts a picture: the picture moves, zooms and turns under a frame that stands
 * still, and `toBlob` gives the file. Empty, the cropper draws the stage and
 * one row of controls; with content, the consumer arranges the parts.
 */
@Component({
  selector: '[slImageCropper]',
  standalone: true,
  exportAs: 'slImageCropper',
  imports: [SlImageCropperControls, SlImageCropperStage],
  template: `<ng-content
    ><div slImageCropperStage></div>
    <div slImageCropperControls></div
  ></ng-content>`,
  styleUrl: '../../../styles/src/image-cropper/image-cropper.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  hostDirectives: [SlWrittenAttributes],
  providers: [{ provide: IMAGE_CROPPER_PARTS, useFactory: () => inject(SlImageCropper).parts }],
  host: {
    'data-ui': 'image-cropper',
    'data-ui-image-cropper': '',
    'data-part': 'root',
    'data-part-root': '',
    role: 'group',
    '[attr.aria-busy]': "parts.status() === 'loading' ? 'true' : null",
    '[attr.aria-label]': "ariaLabel() ?? t('label')",
    '[attr.data-disabled]': "disabled() ? '' : null",
    '[attr.data-error]': "parts.status() === 'error' ? '' : null",
    '[attr.data-fit]': 'fit()',
    '[attr.data-loading]': "parts.status() === 'loading' ? '' : null",
    '[attr.data-shape]': 'shape()',
    '[attr.data-undersized]': "parts.undersized() ? '' : null",
  },
})
export class SlImageCropper implements ImageCropperHandle {
  /** The address of the picture, or the `File` the person chose. */
  readonly src = input.required<string | Blob>();
  /**
   * The crop, in pixels of the picture. Two-way: a crop saved before opens the
   * picture with it, and every move writes it. `null` is no crop yet.
   */
  readonly value = model<ImageCrop | null>(null);

  /** Width over height. Absent, the person decides, and the crop has handles. */
  readonly aspectRatio = input(undefined, { transform: optionalNumber });
  /** `circle` shows the crop as an avatar will be drawn, and is square unless `aspectRatio` says otherwise. */
  readonly shape = input<CropShape>('rect');
  /** `contain` lets the whole picture stand inside the crop, with ground around it. */
  readonly fit = input<CropFit>('cover');
  /** The smallest crop accepted, in pixels of the picture. The zoom stops there. */
  readonly minWidth = input(1, { transform: numberAttribute });
  readonly minHeight = input(1, { transform: numberAttribute });
  /** 1 is the largest crop. */
  readonly maxZoom = input(undefined, { transform: optionalNumber });
  /** How far one press of a zoom button or of a key goes. */
  readonly zoomStep = input(undefined, { transform: optionalNumber });
  readonly grid = input<ImageCropperGrid | undefined>(undefined);
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Needed to export a picture of another origin, whose server must allow it. */
  readonly crossOrigin = input<'anonymous' | 'use-credentials' | undefined>(undefined);
  /** Words laid over the catalog of the language in force. */
  readonly messages = input<PartialMessages<ImageCropperMessages> | undefined>(undefined);
  /** The group's name, over the catalog's. */
  readonly ariaLabel = injectWritten('aria-label');

  /** Before the crop moves, with the reason, and `cancel()` to refuse it. */
  readonly valueChangeRequest = output<ImageCropperValueRequest>();
  /** Once when a gesture ends or a control did its work. */
  readonly valueCommit = output<ImageCrop>();
  /** The browser could not open the picture. */
  readonly openError = output<void>();

  private readonly defaults = injectImageCropperDefaults();
  private readonly ownMessages = computed(() => this.messages() ?? this.defaults.messages);
  /** The family's words in the language in force, with this cropper's `messages` laid over them. */
  readonly t = injectMessages(imageCropperMessages, this.ownMessages);

  private readonly controller = signal<CropStageHandle | null>(null);
  private readonly image = signal<HTMLImageElement | null>(null);
  private readonly ratio = computed(
    () => this.aspectRatio() ?? (this.shape() === 'circle' ? 1 : null),
  );
  private readonly highest = computed(() => this.maxZoom() ?? this.defaults.maxZoom);
  private readonly rules = computed<CropRules>(() => ({
    aspectRatio: this.ratio(),
    fit: this.fit(),
    maxZoom: this.highest(),
    minWidth: this.minWidth(),
    minHeight: this.minHeight(),
  }));
  private readonly picture = injectCropPicture(this.src, () => this.openError.emit());
  private readonly crop = injectCropValue({
    src: this.src,
    value: this.value,
    size: this.picture.size,
    rules: this.rules,
    onRequest: (request) => this.valueChangeRequest.emit(request),
  });
  private readonly actions = createCropActions({
    controller: this.controller,
    crop: this.crop.crop,
    image: this.image,
    initial: this.crop.initial,
    src: this.src,
    t: this.t,
  });

  /** What the parts of this cropper read. */
  readonly parts: ImageCropperParts = {
    ...this.actions,
    ...this.picture,
    value: this.crop.crop,
    zoom: computed(() => this.measured((crop, size) => cropZoom(crop, size, this.fit())) ?? 1),
    maxZoom: computed(
      () => this.measured((crop, size) => highestZoom(crop, size, this.rules())) ?? this.highest(),
    ),
    undersized: computed(
      () => this.measured((crop, size) => isUndersized(crop, size, this.rules())) ?? false,
    ),
    changed: computed(() => !sameCrop(this.crop.crop(), this.crop.initial())),
    disabled: computed(() => this.disabled() || this.crop.crop() === null),
    zoomStep: computed(() => this.zoomStep() ?? this.defaults.zoomStep),
    grid: computed(() => this.grid() ?? this.defaults.grid),
    resizable: computed(() => this.ratio() === null && !this.disabled()),
    crossOrigin: this.crossOrigin,
    rules: this.rules,
    t: this.t,
    controller: this.controller,
    image: this.image,
    request: this.crop.request,
    commit: (crop) => this.valueCommit.emit(crop),
  };

  /** Cuts the picture and gives the file. Rejects when the picture is not open, or cannot be read back. */
  toBlob(options?: CropImageOptions): Promise<Blob> {
    return this.actions.toBlob(options);
  }

  /** 1 is the largest crop. */
  zoomTo(zoom: number) {
    this.actions.zoomTo(zoom);
  }

  /** Turns the picture a quarter, clockwise unless told otherwise. */
  rotate(direction?: 'clockwise' | 'counterclockwise') {
    this.actions.rotate(direction);
  }

  /** Turns the picture to an angle, in clockwise degrees. */
  rotateTo(degrees: number) {
    this.actions.rotateTo(degrees);
  }

  flip(axis: CropAxis) {
    this.actions.flip(axis);
  }

  /** Back to the crop the picture opened with. */
  reset() {
    this.actions.reset();
  }

  /** Runs a measure of the crop once the picture is open. */
  private measured<T>(
    measure: (crop: ImageCrop, size: { width: number; height: number }) => T,
  ): T | null {
    const [crop, size] = [this.crop.crop(), this.picture.size()];

    return crop === null || size === null ? null : measure(crop, size);
  }
}

function optionalNumber(value: unknown): number | undefined {
  return value === undefined || value === null ? undefined : numberAttribute(value);
}
