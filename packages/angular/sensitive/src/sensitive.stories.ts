import { Component } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { SlAmount } from '@slotted/angular/amount';
import { provideSlotted } from '@slotted/angular/i18n';
import { SlSwitch } from '@slotted/angular/switch';
import { SlText } from '@slotted/angular/typography';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

import { SlSensitive } from './sensitive';
import { provideSensitiveDefaults } from './sensitive-defaults';
import type { SensitiveReveal } from './sensitive-defaults';
import { injectSensitivePrivacy, provideSensitivePrivacy } from './sensitive-privacy';
import { ANGULAR_SENSITIVE_DOCS, ANGULAR_SENSITIVE_TOKENS } from './sensitive.docs';

interface SensitiveStoryArgs {
  reveal: SensitiveReveal;
  hideAfter: number | null;
}

/** A balance in reais named in Portuguese, for the scene that sets two locales side by side. */
@Component({
  selector: 'sb-sensitive-in-portuguese',
  imports: [SlAmount, SlSensitive],
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
  template: `<span slSensitive lang="pt-BR" label="saldo"
    ><data slAmount [value]="1480.5" currency="BRL"></data
  ></span>`,
})
class SensitiveInPortuguese {}

/** The switch of the privacy scene, reading and setting the mode its scene provides. */
@Component({
  selector: 'sb-sensitive-privacy-switch',
  imports: [SlSwitch],
  template: `<span
    slSwitch
    [checked]="privacy.hidden()"
    labelPlacement="start"
    (checkedChange)="privacy.setHidden($event)"
    >Hide balances</span
  >`,
})
class SensitivePrivacySwitch {
  protected readonly privacy = injectSensitivePrivacy();
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_SENSITIVE_DOCS.sensitive.scenes, {
    playground: Playground,
    balance: Balance,
    partial: Partial,
    table: Table,
    hold: Hold,
    timeout: Timeout,
    locale: Locale,
    accessibility: Accessibility,
    composition: Composition,
    privacy: Privacy,
  }) as never;

const meta: Meta<SensitiveStoryArgs> = {
  title: 'Components/Sensitive',
  component: SlSensitive,
  decorators: [
    moduleMetadata({
      imports: [SensitiveInPortuguese, SensitivePrivacySwitch, SlAmount, SlSensitive, SlText],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Sensitive',
        description: 'A value covered by a mosaic until the reader reveals it.',
        framework: 'Angular',
        ...ANGULAR_SENSITIVE_DOCS.sensitive,
        tokens: ANGULAR_SENSITIVE_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<SensitiveStoryArgs>;

/** One demonstration: its name, what to look at, and a two-column list of label and value. */
const scene = (label: string, note: string, rows: string) => `
  <section class="slotted-demo-scene">
    <header class="slotted-demo-scene__header">
      <span class="slotted-demo-scene__label">${label}</span>
      <span class="slotted-demo-scene__note">${note}</span>
    </header>
    <div class="slotted-demo-stage" data-align="start" data-layout="block">
      <div class="slotted-demo-rows">${rows}</div>
    </div>
  </section>`;

export const Playground: Story = {
  args: { reveal: 'toggle', hideAfter: null },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) => ({
    props: args,
    template: `
      <div class="slotted-demo-stage" data-layout="prose">
        <p slText>Payroll account balance: <span slSensitive label="balance" [reveal]="reveal" [hideAfter]="hideAfter">$48,213.07</span></p>
      </div>`,
  }),
};

export const Balance: Story = {
  parameters: scenario('balance'),
  render: () => ({
    template: scene(
      'Balances',
      'The mosaic is as tall as the figure it covers.',
      `<span slText>Operating account</span><span><span slSensitive label="operating account balance"><data slAmount [value]="48213.07" currency="USD"></data></span></span><span slText>Payroll account</span><span><span slSensitive label="payroll account balance"><data slAmount [value]="112540" currency="USD"></data></span></span>`,
    ),
  }),
};

export const Partial: Story = {
  parameters: scenario('partial'),
  render: () => ({
    template: scene(
      'Part of a value',
      'Only the identifying part is covered.',
      `<span slText>Corporate card</span><span><span slSensitive label="card number">4242 4242 4242</span> 4242</span><span slText>Live secret key</span><span>sk_live_<span slSensitive label="live secret key">51HxQ2eLkd83JsPq0Z</span></span>`,
    ),
  }),
};

export const Table: Story = {
  parameters: scenario('table'),
  render: () => ({
    template: scene(
      'Supplier IBANs',
      'Three rows, three patterns.',
      `<span slText>Exotic Liquids</span><span><span slSensitive label="IBAN of Exotic Liquids">GB33 BUKB 2020 1555 5555 55</span></span><span slText>Tokyo Traders</span><span><span slSensitive label="IBAN of Tokyo Traders">DE89 3704 0044 0532 0130 00</span></span><span slText>Pavlova, Ltd.</span><span><span slSensitive label="IBAN of Pavlova, Ltd.">FR14 2004 1010 0505 0001 3M02 606</span></span>`,
    ),
  }),
};

export const Hold: Story = {
  parameters: scenario('hold'),
  render: () => ({
    template: scene(
      'Shown while held',
      'Press and hold the mosaic, or hold Space on it.',
      `<span slText>Warehouse alarm code</span><span><span slSensitive label="alarm code" reveal="hold">4471-09</span></span>`,
    ),
  }),
};

export const Timeout: Story = {
  parameters: scenario('timeout'),
  render: () => ({
    template: scene(
      'Hidden after five seconds',
      'Reveal the PIN and wait.',
      `<span slText>Gate PIN, Reno dock 4</span><span><span slSensitive label="gate PIN" [hideAfter]="5000">902114</span></span>`,
    ),
  }),
};

export const Locale: Story = {
  parameters: scenario('locale'),
  render: () => ({
    template: scene(
      'Two locales',
      'The pt-BR mask is named Mostrar saldo.',
      `<span slText>en-US</span><span><span slSensitive label="balance"><data slAmount [value]="1480.5" currency="USD"></data></span></span><span slText>pt-BR</span><sb-sensitive-in-portuguese></sb-sensitive-in-portuguese>`,
    ),
  }),
};

export const Accessibility: Story = {
  parameters: scenario('accessibility'),
  render: () => ({
    template: scene(
      'A control and a bare mosaic',
      'The first is a toggle button named Show balance; the second announces nothing.',
      `<span slText>With its control</span><span><span slSensitive label="balance">$48,213.07</span></span><span slText>reveal="none"</span><span><span slSensitive label="balance" reveal="none">$48,213.07</span></span>`,
    ),
  }),
};

export const Composition: Story = {
  decorators: [moduleMetadata({ providers: [provideSensitiveDefaults({ hideAfter: 10_000 })] })],
  parameters: scenario('composition'),
  render: () => ({
    template: scene(
      'The vault',
      'Every secret hides after ten seconds; the recovery code reveals only while held.',
      `<span slText>SFTP password</span><span><span slSensitive label="SFTP password">Kx7!pq2Lw</span></span><span slText>Recovery code</span><span><span slSensitive label="recovery code" reveal="hold">8F2K-QM4T-77ZD</span></span>`,
    ),
  }),
};

export const Privacy: Story = {
  decorators: [moduleMetadata({ providers: [provideSensitivePrivacy()] })],
  parameters: scenario('privacy'),
  render: () => ({
    template: scene(
      'One switch',
      'The switch hides and shows both balances.',
      `<span slText>Privacy</span><sb-sensitive-privacy-switch></sb-sensitive-privacy-switch><span slText>Operating account</span><span><span slSensitive label="operating account balance"><data slAmount [value]="48213.07" currency="USD"></data></span></span><span slText>Payroll account</span><span><span slSensitive label="payroll account balance"><data slAmount [value]="112540" currency="USD"></data></span></span>`,
    ),
  }),
};
