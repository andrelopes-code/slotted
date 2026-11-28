import { Upload } from '@slotted/react/upload';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const files: UploadFile[] = [
  claimFile('dock-photo-pallet-6.jpg', 4_100_000, 'image'),
  claimFile('dock-photo-pallet-7.jpg', 3_200_000, 'image'),
  claimFile('damaged-carton-label.jpg', 2_800_000, 'image'),
  claimFile('carrier-damage-report.pdf', 640_000, 'pdf'),
  claimFile('scan0001', 18_600_000, 'other'),
];

export default function UploadLayoutExample() {
  return (
    <Upload
      accept="image/*"
      defaultFiles={files}
      label="Photographs of the shipment"
      layout="grid"
      multiple
    />
  );
}

function claimFile(
  name: string,
  size: number,
  kind: FileKind,
  status: UploadFile['status'] = 'success',
  loaded = status === 'success' ? size : 0,
  reason?: UploadFile['reason'],
): UploadFile {
  return {
    key: `${name}:${size}`,
    name,
    size,
    type: '',
    kind,
    status,
    loaded,
    total: size,
    attempts: status === 'ready' ? 0 : 1,
    ...(reason === undefined ? {} : { reason }),
  };
}
