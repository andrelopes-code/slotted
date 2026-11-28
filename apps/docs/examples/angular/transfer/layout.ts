import { Component, computed, signal } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem, TransferSide } from '@slotted/angular/transfer';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-transfer-layout',
  imports: [SlStack, SlText, SlTransfer],
  template: `
    <div slStack [gap]="6">
      <div
        slTransfer
        aria-label="Warehouses in two columns"
        layout="columns"
        [defaultTargetKeys]="selected"
        [items]="warehouses"
        [rows]="4"
      ></div>
      <div
        slTransfer
        aria-label="Warehouses in two steps"
        layout="steps"
        [defaultTargetKeys]="selected"
        [items]="warehouses"
        [(pane)]="pane"
        [rows]="4"
      ></div>
      <p slText size="sm" tone="muted">Step shown: {{ shown() }}.</p>
    </div>
  `,
})
export class TransferLayout {
  protected readonly selected = ['seattle'];
  protected readonly warehouses: TransferItem[] = [
    { key: 'seattle', label: 'Seattle', description: 'Pacific Northwest' },
    { key: 'reno', label: 'Reno', description: 'Mountain West' },
    { key: 'dallas', label: 'Dallas', description: 'South Central' },
    { key: 'columbus', label: 'Columbus', description: 'Midwest' },
    { key: 'atlanta', label: 'Atlanta', description: 'Southeast' },
    { key: 'newark', label: 'Newark', description: 'Northeast' },
  ];
  protected readonly pane = signal<TransferSide | undefined>('source');
  protected readonly shown = computed(() => (this.pane() === 'target' ? 'Chosen' : 'Available'));
}
