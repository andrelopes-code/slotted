import { Component, computed, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-transfer-controlled',
  imports: [SlStack, SlText, SlTransfer],
  template: `
    <div slStack [gap]="4">
      <div
        slTransfer
        aria-label="Recipients of the stock report"
        [items]="people"
        [(selectedKeys)]="selected"
        [(targetKeys)]="recipients"
      ></div>
      <p slText size="sm" tone="muted">
        Recipients: {{ summary() }}. {{ (selected() ?? []).length }} selected.
      </p>
    </div>
  `,
})
export class TransferControlled {
  protected readonly people: TransferItem[] = [
    { key: 'anna', label: 'Anna Stone', description: 'Warehouse operations' },
    { key: 'bruce', label: 'Bruce Lane', description: 'Finance' },
    { key: 'carla', label: 'Carla Day', description: 'Customer support' },
    { key: 'daniel', label: 'Daniel Okafor', description: 'Procurement' },
    { key: 'elise', label: 'Elise Pratt', description: 'Merchandising' },
    { key: 'fabian', label: 'Fabian Nash', description: 'Logistics' },
    { key: 'grace', label: 'Grace Park', description: 'Finance' },
    { key: 'hugh', label: 'Hugh Mason', description: 'Warehouse operations' },
  ];
  protected readonly recipients = signal<readonly string[] | undefined>(['anna', 'bruce']);
  protected readonly selected = signal<readonly string[] | undefined>([]);
  protected readonly summary = computed(() => {
    const keys = this.recipients() ?? [];
    const names = this.people.filter((person) => keys.includes(person.key)).map((p) => p.label);
    return names.length > 0 ? names.join(', ') : 'nobody';
  });
}
