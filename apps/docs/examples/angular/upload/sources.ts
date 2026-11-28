import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-upload-sources',
  imports: [SlUpload, SlStack],
  template: `
    <div slStack [gap]="5">
      <div [maxFiles]="400" directory label="Scanned receiving folder" multiple slUpload></div>

      <div
        accept="image/*"
        capture="environment"
        label="Photograph the damaged pallet"
        slUpload
        variant="button"
      ></div>

      <div [allowDrop]="false" label="Picker and paste only" slUpload></div>

      <div [allowPaste]="false" label="Picker and drop only" slUpload></div>

      <div [clickToBrowse]="false" label="Only the trigger opens the picker" slUpload></div>
    </div>
  `,
})
export class UploadSourcesExample {}
