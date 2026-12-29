import { Avatar } from '@slotted/react/avatar';
import { Button } from '@slotted/react/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@slotted/react/dialog';
import { ImageCropper, type ImageCropperHandle } from '@slotted/react/image-cropper';
import { Inline } from '@slotted/react/inline';
import { type ChangeEvent, useRef, useState } from 'react';

export default function ImageCropperUpload() {
  const input = useRef<HTMLInputElement>(null);
  const cropper = useRef<ImageCropperHandle>(null);
  const [photo, setPhoto] = useState<File>();
  const [open, setOpen] = useState(false);
  const [avatar, setAvatar] = useState<string>();

  const handleChoose = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!chosen) return;

    setPhoto(chosen);
    setOpen(true);
  };

  const save = async () => {
    const file = await cropper.current?.toBlob({ maxWidth: 512, type: 'image/jpeg' });
    if (file) setAvatar(URL.createObjectURL(file));
    setOpen(false);
  };

  return (
    <Inline align="center" gap={4}>
      <Avatar name="Northwind Harbor" size="xl" src={avatar} />
      <Button onClick={() => input.current?.click()} tone="secondary" variant="outline">
        Change photo
      </Button>
      <input
        accept="image/*"
        aria-label="Photo"
        hidden
        onChange={handleChoose}
        ref={input}
        type="file"
      />

      <Dialog onOpenChange={setOpen} open={open}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crop photo</DialogTitle>
            <DialogClose />
          </DialogHeader>
          <DialogBody>
            {photo && <ImageCropper handle={cropper} shape="circle" src={photo} />}
          </DialogBody>
          <DialogFooter>
            <Button onClick={() => setOpen(false)} tone="secondary" variant="ghost">
              Cancel
            </Button>
            <Button onClick={() => void save()}>Save photo</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Inline>
  );
}
