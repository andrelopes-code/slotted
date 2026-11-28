import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-transfer-form',
  imports: [SlButton, SlInline, SlStack, SlText, SlTransfer],
  template: `
    <form (submit)="handleSubmit($event)">
      <div slStack [gap]="4">
        <div
          slTransfer
          aria-label="Approvers of purchase orders"
          name="approvers"
          [defaultTargetKeys]="['bruce']"
          [items]="approvers"
        ></div>
        <div slInline [gap]="3" align="center">
          <button slButton type="submit">Save</button>
          @if (posted(); as keys) {
            <span slText size="sm" tone="muted">Posted {{ keys }}</span>
          }
        </div>
      </div>
    </form>
  `,
})
export class TransferForm {
  protected readonly posted = signal<string | null>(null);
  protected readonly approvers: TransferItem[] = [
    { key: 'anna', label: 'Anna Stone', description: 'Warehouse operations' },
    { key: 'bruce', label: 'Bruce Lane', description: 'Finance' },
    { key: 'carla', label: 'Carla Day', description: 'Customer support' },
    { key: 'daniel', label: 'Daniel Okafor', description: 'Procurement' },
    { key: 'elise', label: 'Elise Pratt', description: 'Merchandising' },
    { key: 'fabian', label: 'Fabian Nash', description: 'Logistics' },
  ];

  protected handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const keys = new FormData(event.target as HTMLFormElement).getAll('approvers');
    this.posted.set(keys.length > 0 ? keys.join(', ') : 'nothing');
  }
}
