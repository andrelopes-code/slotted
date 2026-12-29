import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';

import { injectImageCropperParts } from './image-cropper-context';

/**
 * The crop as the application will draw it, moving with the stage. Any number
 * of them, at any size, inside the cropper: `--slotted-image-cropper-preview-size`
 * sets the width.
 */
@Component({
  selector: '[slImageCropperPreview]',
  standalone: true,
  template: `<img
    alt=""
    data-part="picture"
    data-part-picture=""
    draggable="false"
    [attr.src]="cropper.url()"
  />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'aria-hidden': 'true', 'data-part': 'preview', 'data-part-preview': '' },
})
export class SlImageCropperPreview {
  protected readonly cropper = injectImageCropperParts();
}
