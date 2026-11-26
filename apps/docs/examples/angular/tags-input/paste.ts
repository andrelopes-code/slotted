import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

const addressesIn = (text: string): string[] => text.match(/[^\s@,"<>]+@[^\s,">]+/g) ?? [];

const DELIMITERS = [',', ';'];

@Component({
  selector: 'app-tags-input-paste',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input
        aria-label="Cc"
        placeholder="Separate with a comma or a semicolon"
        type="email"
        [delimiters]="delimiters"
      />
      <sl-tags-input
        aria-label="To"
        placeholder="Paste from a mail client"
        type="email"
        [split]="addressesIn"
      />
    </div>
  `,
})
export class TagsInputPaste {
  protected readonly addressesIn = addressesIn;

  protected readonly delimiters = DELIMITERS;
}
