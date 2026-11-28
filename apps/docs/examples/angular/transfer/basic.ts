import { Component } from '@angular/core';
import { SlTransfer } from '@slotted/angular/transfer';
import type { TransferItem } from '@slotted/angular/transfer';

@Component({
  selector: 'app-transfer-basic',
  imports: [SlTransfer],
  template: `
    <div
      slTransfer
      aria-label="Carriers for the Seattle store"
      [defaultTargetKeys]="selected"
      [items]="carriers"
    ></div>
  `,
})
export class TransferBasic {
  protected readonly selected = ['ups-ground', 'local-courier'];
  protected readonly carriers: TransferItem[] = [
    { key: 'ups-ground', label: 'UPS Ground', description: 'Domestic, 1 to 5 business days' },
    { key: 'fedex-express', label: 'FedEx Express', description: 'Domestic, next business day' },
    {
      key: 'usps-priority',
      label: 'USPS Priority Mail',
      description: 'Domestic, 1 to 3 business days',
    },
    {
      key: 'dhl-express',
      label: 'DHL Express',
      description: 'International, 2 to 4 business days',
    },
    { key: 'canada-post', label: 'Canada Post Xpresspost', description: 'Canada, 2 business days' },
    {
      key: 'royal-mail',
      label: 'Royal Mail International',
      description: 'United Kingdom, 3 to 5 business days',
    },
    { key: 'ontrac', label: 'OnTrac Ground', description: 'West Coast, 1 to 3 business days' },
    {
      key: 'local-courier',
      label: 'Northwind Local Courier',
      description: 'Same day within 25 miles',
    },
  ];
}
