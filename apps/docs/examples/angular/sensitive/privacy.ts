import { afterNextRender, Component } from '@angular/core';
import { SlAmount } from '@slotted/angular/amount';
import { SlInline } from '@slotted/angular/inline';
import {
  injectSensitivePrivacy,
  provideSensitivePrivacy,
  SlSensitive,
} from '@slotted/angular/sensitive';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlText } from '@slotted/angular/typography';

const KEY = 'northwind.privacy';

/* The application keeps the choice between visits; the provider only holds it. */
@Component({
  selector: 'app-sensitive-privacy',
  imports: [SlAmount, SlInline, SlSensitive, SlStack, SlSwitch, SlText],
  providers: [provideSensitivePrivacy()],
  template: `
    <div slStack [gap]="4">
      <span
        slSwitch
        [checked]="privacy.hidden()"
        labelPlacement="start"
        (checkedChange)="setHidden($event)"
      >
        Hide balances
      </span>
      <div slStack [gap]="2">
        <div slInline justify="between" align="baseline" [gap]="4">
          <p slText>Operating account</p>
          <span slSensitive label="operating account balance">
            <data slAmount [value]="48213.07" currency="USD"></data>
          </span>
        </div>
        <div slInline justify="between" align="baseline" [gap]="4">
          <p slText>Payroll account</p>
          <span slSensitive label="payroll account balance">
            <data slAmount [value]="112540" currency="USD"></data>
          </span>
        </div>
      </div>
    </div>
  `,
})
export class SensitivePrivacy {
  protected readonly privacy = injectSensitivePrivacy();

  constructor() {
    /* Read after the first render, so the server and the hydrating browser agree. */
    afterNextRender(() => this.privacy.setHidden(localStorage.getItem(KEY) !== 'false'));
  }

  protected setHidden(hidden: boolean) {
    this.privacy.setHidden(hidden);
    localStorage.setItem(KEY, String(hidden));
  }
}
