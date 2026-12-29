import { Component, signal, viewChild } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton } from '@slotted/angular/button';
import {
  SlDialog,
  SlDialogBody,
  SlDialogClose,
  SlDialogFooter,
  SlDialogHeader,
  SlDialogTitle,
} from '@slotted/angular/dialog';
import { SlImageCropper } from '@slotted/angular/image-cropper';
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-image-cropper-upload',
  imports: [
    SlAvatar,
    SlButton,
    SlDialog,
    SlDialogBody,
    SlDialogClose,
    SlDialogFooter,
    SlDialogHeader,
    SlDialogTitle,
    SlImageCropper,
    SlInline,
  ],
  template: `
    <div slInline align="center" [gap]="4">
      <span slAvatar name="Northwind Harbor" size="xl" [src]="avatar()"></span>
      <button slButton tone="secondary" variant="outline" (click)="input.click()">
        Change photo
      </button>
      <input
        #input
        accept="image/*"
        aria-label="Photo"
        hidden
        type="file"
        (change)="choose(input)"
      />

      <sl-dialog [(open)]="open">
        <header slDialogHeader>
          <h2 slDialogTitle>Crop photo</h2>
          <button slDialogClose></button>
        </header>
        <div slDialogBody>
          @if (photo(); as file) {
            <div slImageCropper shape="circle" [src]="file"></div>
          }
        </div>
        <footer slDialogFooter>
          <button slButton tone="secondary" variant="ghost" (click)="open.set(false)">
            Cancel
          </button>
          <button slButton (click)="save()">Save photo</button>
        </footer>
      </sl-dialog>
    </div>
  `,
})
export class ImageCropperUpload {
  readonly photo = signal<File | null>(null);
  readonly open = signal(false);
  readonly avatar = signal<string | undefined>(undefined);
  readonly cropper = viewChild(SlImageCropper);

  choose(input: HTMLInputElement) {
    const chosen = input.files?.[0];
    input.value = '';
    if (!chosen) return;

    this.photo.set(chosen);
    this.open.set(true);
  }

  async save() {
    const file = await this.cropper()?.toBlob({ maxWidth: 512, type: 'image/jpeg' });
    if (file) this.avatar.set(URL.createObjectURL(file));
    this.open.set(false);
  }
}
