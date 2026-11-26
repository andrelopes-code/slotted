import { Component, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';
import { SlText } from '@slotted/angular/typography';

const NAMES: Record<string, string> = {
  'ana.pereira@northwind.example': 'Ana Pereira',
  'wei.zhang@northwind.example': 'Wei Zhang',
  'marcus.okafor@northwind.example': 'Marcus Okafor',
};

@Component({
  selector: 'app-tags-input-controlled',
  imports: [SlStack, SlTagsInput, SlText],
  template: `
    <div slStack [gap]="3">
      <sl-tags-input aria-label="To" type="email" [formatLabel]="nameFor" [(value)]="to" />
      <p slText size="sm" tone="muted">Sent to: {{ to().join(', ') }}</p>
    </div>
  `,
})
export class TagsInputControlled {
  protected readonly to = signal<readonly string[]>([
    'ana.pereira@northwind.example',
    'marcus.okafor@northwind.example',
  ]);

  protected readonly nameFor = (address: string): string => NAMES[address] ?? address;
}
