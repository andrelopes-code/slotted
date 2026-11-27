import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  provideCodeBlockDefaults,
  SlCodeBlock,
  SlCodeBlockAction,
} from '@slotted/angular/code-block';
import { SlTab, SlTabList, SlTabPanel, SlTabs } from '@slotted/angular/tabs';

const TS = `export async function adjustStock(sku: string, quantity: number) {
  const response = await fetch('/v1/stock-adjustments', {
    method: 'POST',
    body: JSON.stringify({ sku, quantity }),
  });

  return response.json();
}`;

const SH = `curl --request POST \\
  --data '{"sku":"OAK-90","quantity":120}' \\
  https://api.northwind.example/v1/stock-adjustments`;

@Component({
  selector: 'app-code-block-composition',
  imports: [SlButton, SlCodeBlock, SlCodeBlockAction, SlTab, SlTabList, SlTabPanel, SlTabs],
  providers: [provideCodeBlockDefaults({ lineNumbers: true })],
  template: `
    <div slTabs defaultValue="ts">
      <div slTabList aria-label="Stock adjustment client">
        <div slTab value="ts">TypeScript</div>
        <div slTab value="sh">Shell</div>
      </div>
      <div slTabPanel value="ts">
        <div slCodeBlock [code]="ts" language="ts" title="adjust-stock.ts">
          <button slButton slCodeBlockAction size="sm" type="button" variant="ghost">
            Open in editor
          </button>
        </div>
      </div>
      <div slTabPanel value="sh">
        <div slCodeBlock [code]="sh" language="sh" title="adjust-stock.sh"></div>
      </div>
    </div>
  `,
})
export class CodeBlockComposition {
  protected readonly ts = TS;
  protected readonly sh = SH;
}
