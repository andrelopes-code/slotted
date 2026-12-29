import { useImageCropperParts } from './image-cropper-context';
import type { ImageCropperPreviewProps } from './image-cropper.types';

/**
 * The crop as the application will draw it, moving with the stage. Any number
 * of them, at any size, inside the cropper: `--slotted-image-cropper-preview-size`
 * sets the width.
 */
export function ImageCropperPreview(props: ImageCropperPreviewProps) {
  const { url } = useImageCropperParts();

  return (
    <div aria-hidden="true" {...props} data-part="preview" data-part-preview="">
      <img alt="" data-part="picture" data-part-picture="" draggable={false} src={url} />
    </div>
  );
}
