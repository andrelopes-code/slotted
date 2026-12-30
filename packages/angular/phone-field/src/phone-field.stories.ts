import { Component, computed, signal } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';
import { phoneValidity } from '@slotted/core/phone';
import * as flags from 'country-flag-icons/string/3x2';

import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import type { TextFieldSize, TextFieldVariant } from '@slotted/angular/text-field';

import { SlPhoneField } from './phone-field';
import { ANGULAR_PHONE_FIELD_DOCS, ANGULAR_PHONE_FIELD_TOKENS } from './phone-field.docs';

const DATA = {
  flags,
  preferred: ['BR', 'PT', 'AO', 'MZ'],
  dach: ['DE', 'AT', 'CH'],
  sizes: ['sm', 'md', 'lg'],
};

/** A number checked against the numbering plan as it is typed. */
@Component({
  selector: 'sb-phone-field-validity',
  imports: [SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlPhoneField],
  template: `
    <div slField [invalid]="wrong() || undefined">
      <label slFieldLabel>Billing contact</label>
      <sl-phone-field [flags]="flags" [(value)]="phone" />
      <span slFieldDescription>Checked against the numbering plan: {{ validity() }}.</span>
      <span slFieldError live="polite" reserve>{{
        wrong() ? 'No carrier uses numbers that start like this.' : ''
      }}</span>
    </div>
  `,
})
class PhoneFieldValidity {
  protected readonly flags = flags;
  protected readonly phone = signal('+12005550123');
  protected readonly validity = computed(() => phoneValidity(this.phone()));
  protected readonly wrong = computed(
    () => this.validity() === 'possible' || this.validity() === 'invalid',
  );
}

interface PhoneFieldStoryArgs {
  size: TextFieldSize;
  variant: TextFieldVariant;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
}

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_PHONE_FIELD_DOCS.phoneField.scenes, {
    playground: Playground,
    brazil: Brazil,
    'united-states': UnitedStates,
    paste: Paste,
    validity: Validity,
    preferred: Preferred,
    flags: Flags,
    sizes: Sizes,
    states: States,
    rtl: Rtl,
  }) as never;

const meta: Meta<PhoneFieldStoryArgs> = {
  title: 'Components/PhoneField',
  component: SlPhoneField,
  decorators: [
    moduleMetadata({
      imports: [
        PhoneFieldValidity,
        SlField,
        SlFieldDescription,
        SlFieldError,
        SlFieldLabel,
        SlPhoneField,
        SlStack,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'PhoneField',
        description: 'A phone number with its country, kept in E.164.',
        framework: 'Angular',
        ...ANGULAR_PHONE_FIELD_DOCS.phoneField,
        tokens: ANGULAR_PHONE_FIELD_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj<PhoneFieldStoryArgs>;

const story = (template: string, props: Record<string, unknown> = {}) => ({
  props: { ...DATA, ...props },
  template,
});

export const Playground: Story = {
  args: { size: 'md', variant: 'outline', disabled: false, readOnly: false, invalid: false },
  parameters: { ...scenario('playground'), controls: { disable: false } },
  render: (args) =>
    story(
      `<sl-phone-field aria-label="Phone" defaultValue="+5511987654321" [flags]="flags"
        [size]="size" [variant]="variant" [disabled]="disabled" [readOnly]="readOnly" [invalid]="invalid" />`,
      { ...args },
    ),
};

export const Brazil: Story = {
  parameters: scenario('brazil'),
  render: () =>
    story(
      `<div slField>
        <label slFieldLabel>Driver phone</label>
        <sl-phone-field [flags]="flags" [(value)]="phone" />
        <span slFieldDescription>Saved as {{ phone() || 'nothing' }}.</span>
      </div>`,
      { phone: signal('+5511987654321') },
    ),
};

export const UnitedStates: Story = {
  parameters: scenario('united-states'),
  render: () =>
    story(`<div slField>
      <label slFieldLabel>Warehouse phone</label>
      <sl-phone-field defaultCountry="US" defaultValue="+12015550123" [flags]="flags" />
    </div>`),
};

export const Paste: Story = {
  parameters: scenario('paste'),
  render: () =>
    story(
      `<div slField>
        <label slFieldLabel>Supplier phone</label>
        <sl-phone-field defaultCountry="BR" [flags]="flags" [(value)]="phone" />
        <span slFieldDescription>Paste +44 20 7946 0958. Now {{ phone() || 'no number' }}.</span>
      </div>`,
      { phone: signal('') },
    ),
};

export const Validity: Story = {
  parameters: scenario('validity'),
  render: () => story('<sb-phone-field-validity />'),
};

export const Preferred: Story = {
  parameters: scenario('preferred'),
  render: () =>
    story(
      '<sl-phone-field aria-label="Customer phone" defaultCountry="PT" [flags]="flags" [preferredCountries]="preferred" />',
    ),
};

export const Flags: Story = {
  parameters: scenario('flags'),
  render: () =>
    story(
      '<sl-phone-field aria-label="Office phone" defaultCountry="DE" defaultValue="+49301234567" [countries]="dach" />',
    ),
};

export const Sizes: Story = {
  parameters: scenario('sizes'),
  render: () =>
    story(`<div slStack [gap]="3">
      @for (size of sizes; track size) {
        <sl-phone-field defaultValue="+5511987654321" [aria-label]="'Phone, ' + size" [flags]="flags" [size]="size" />
      }
    </div>`),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () =>
    story(`<div slStack [gap]="4">
      <div slField invalid>
        <label slFieldLabel>Emergency contact</label>
        <sl-phone-field defaultValue="+55119876" [flags]="flags" />
        <span slFieldError>Enter the full number, area code included.</span>
      </div>
      <div slField readOnly>
        <label slFieldLabel>Account owner</label>
        <sl-phone-field defaultValue="+5511987654321" [flags]="flags" />
      </div>
      <div slField disabled>
        <label slFieldLabel>Fax</label>
        <sl-phone-field defaultValue="+551134567890" [flags]="flags" />
      </div>
    </div>`),
};

export const Rtl: Story = {
  parameters: scenario('rtl'),
  render: () =>
    story(`<div dir="rtl">
      <sl-phone-field aria-label="Branch phone" defaultValue="+20223456789" locale="ar-EG" [flags]="flags" />
    </div>`),
};
