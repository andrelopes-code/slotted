import { signal } from '@angular/core';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlNumberField, SlNumberFieldInput } from '@slotted/angular/number-field';
import { SlSelect, SlSelectItem } from '@slotted/angular/select';
import type { SelectSelection } from '@slotted/angular/select';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import {
  SlTable,
  SlTableBody,
  SlTableCell,
  SlTableColumnHeader,
  SlTableContent,
  SlTableHead,
  SlTableRow,
  SlTableRowHeader,
} from '@slotted/angular/table';
import { SlTextarea } from '@slotted/angular/textarea';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

import { SlInlineEdit } from './inline-edit';
import { ANGULAR_INLINE_EDIT_DOCS, ANGULAR_INLINE_EDIT_TOKENS } from './inline-edit.docs';
import { SlInlineEditEditor, SlInlineEditValue } from './inline-edit-parts';

const CARRIERS = [
  { value: 'kestrel', label: 'Kestrel Freight' },
  { value: 'bluewater', label: 'Bluewater Logistics' },
  { value: 'northline', label: 'Northline Express' },
];

const TAKEN = ['Chai', 'Chang', 'Aniseed Syrup'];

const DATA = {
  carriers: CARRIERS,
  carrier: 'kestrel' as SelectSelection,
  carrierName: (value: SelectSelection) =>
    CARRIERS.find((carrier) => carrier.value === value)?.label ?? '',
  pallets: 6 as number | null,
  instructions:
    'Deliver to the loading bay on Pier Road.\nCall the night manager 30 minutes before arrival.',
  lines: [
    { sku: 'PRD-0412', product: 'Chai', note: 'Seasonal blend' },
    { sku: 'PRD-0413', product: 'Chang', note: '' },
    { sku: 'PRD-0414', product: 'Aniseed Syrup', note: 'Glass bottles, fragile' },
  ],
};

/** A text field given the draft, as every text example writes it. */
const editor = (variant = '') => `<ng-template slInlineEditEditor let-field>
  <div slTextField ${variant} [size]="field.size">
    <input
      slTextFieldInput
      [attr.aria-label]="field.label"
      [attr.aria-describedby]="field.describedBy"
      [invalid]="field.invalid"
      [readonly]="field.readOnly"
      [value]="field.value"
      (valueChange)="field.setValue($event)"
    />
  </div>
</ng-template>`;

const wait = (ms: number, abort: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    abort.addEventListener('abort', () => clearTimeout(timer));
  });

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_INLINE_EDIT_DOCS['inline-edit'].scenes, {
    playground: Playground,
    details: Details,
    title: Title,
    multiline: Multiline,
    select: SelectChoice,
    failure: Failure,
    cell: Cell,
    states: States,
    rtl: Rtl,
  }) as never;

const meta: Meta = {
  title: 'Components/Inline Edit',
  component: SlInlineEdit,
  decorators: [
    moduleMetadata({
      imports: [
        SlDescriptionList,
        SlDescriptionListDescription,
        SlDescriptionListItem,
        SlDescriptionListTerm,
        SlInlineEdit,
        SlInlineEditEditor,
        SlInlineEditValue,
        SlNumberField,
        SlNumberFieldInput,
        SlSelect,
        SlSelectItem,
        SlStack,
        SlSwitch,
        SlTable,
        SlTableBody,
        SlTableCell,
        SlTableColumnHeader,
        SlTableContent,
        SlTableHead,
        SlTableRow,
        SlTableRowHeader,
        SlTextarea,
        SlTextField,
        SlTextFieldInput,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Inline Edit',
        description: 'A value read and edited in the same box.',
        framework: 'Angular',
        ...ANGULAR_INLINE_EDIT_DOCS['inline-edit'],
        tokens: ANGULAR_INLINE_EDIT_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

const story = (template: string, props: Record<string, unknown> = {}) => ({
  props: { ...DATA, ...props },
  template,
});

export const Playground: Story = {
  parameters: scenario('playground'),
  render: () =>
    story(`<sl-inline-edit label="Customer" value="Harbor Street Grocers">
      ${editor()}
    </sl-inline-edit>`),
};

export const Details: Story = {
  parameters: scenario('details'),
  render: () =>
    story(`<div slDescriptionList>
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Customer</dt>
        <dd slDescriptionListDescription>
          <sl-inline-edit label="Customer" value="Harbor Street Grocers">${editor()}</sl-inline-edit>
        </dd>
      </div>
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>PO number</dt>
        <dd slDescriptionListDescription>
          <sl-inline-edit label="PO number" placeholder="Add a PO number">${editor()}</sl-inline-edit>
        </dd>
      </div>
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Pallets</dt>
        <dd slDescriptionListDescription>
          <sl-inline-edit #count label="Pallets" [value]="pallets">
            <ng-template slInlineEditEditor [slInlineEditEditorOf]="count" let-field>
              <div slNumberField [size]="field.size">
                <input
                  slNumberFieldInput
                  min="1"
                  [attr.aria-label]="field.label"
                  [attr.aria-describedby]="field.describedBy"
                  [invalid]="field.invalid"
                  [readonly]="field.readOnly"
                  [value]="field.value"
                  (valueChange)="field.setValue($event)"
                />
              </div>
            </ng-template>
          </sl-inline-edit>
        </dd>
      </div>
    </div>`),
};

export const Title: Story = {
  parameters: scenario('title'),
  render: () =>
    story(`<sl-inline-edit label="Plan name" size="lg" value="Q3 replenishment plan">
      ${editor()}
    </sl-inline-edit>`),
};

export const Multiline: Story = {
  parameters: scenario('multiline'),
  render: () =>
    story(`<sl-inline-edit label="Delivery instructions" multiline [value]="instructions">
      <ng-template slInlineEditEditor let-field>
        <textarea
          slTextarea
          rows="3"
          [attr.aria-label]="field.label"
          [attr.aria-describedby]="field.describedBy"
          [invalid]="field.invalid"
          [readonly]="field.readOnly"
          [size]="field.size"
          [value]="field.value"
          (valueChange)="field.setValue($event)"
        ></textarea>
      </ng-template>
    </sl-inline-edit>`),
};

export const SelectChoice: Story = {
  name: 'Select',
  parameters: scenario('select'),
  render: () =>
    story(`<sl-inline-edit #choice label="Carrier" [value]="carrier">
      <ng-template slInlineEditValue [slInlineEditValueOf]="choice" let-value>{{
        carrierName(value)
      }}</ng-template>
      <ng-template slInlineEditEditor [slInlineEditEditorOf]="choice" let-field>
        <sl-select
          [aria-label]="field.label"
          [invalid]="field.invalid"
          [readOnly]="field.readOnly"
          [items]="carriers"
          [size]="field.size"
          [value]="field.value"
          (valueChange)="field.setValue($event)"
        >
          @for (option of carriers; track option.value) {
            <sl-select-item [value]="option.value">{{ option.label }}</sl-select-item>
          }
        </sl-select>
      </ng-template>
    </sl-inline-edit>`),
};

export const Failure: Story = {
  parameters: scenario('failure'),
  render: () => {
    const offline = signal(false);
    const saveName = async (name: string, { signal: abort }: { signal: AbortSignal }) => {
      await wait(700, abort);
      if (offline()) throw new Error('Catalog service unavailable');
      if (TAKEN.includes(name.trim())) return `${name.trim()} is already in the catalog.`;
    };

    return story(
      `<div slStack [gap]="4">
        <sl-inline-edit label="Product name" value="Ikura" [commit]="saveName">${editor()}</sl-inline-edit>
        <span slSwitch [(checked)]="offline">
          Catalog offline
        </span>
      </div>`,
      { offline, saveName },
    );
  },
};

export const Cell: Story = {
  parameters: scenario('cell'),
  render: () =>
    story(`<div slTable [columns]="3">
      <div slTableContent aria-label="Receiving notes">
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>SKU</th>
            <th slTableColumnHeader>Product</th>
            <th slTableColumnHeader>Note</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (line of lines; track line.sku) {
            <tr slTableRow [value]="line.sku">
              <th slTableRowHeader text="nowrap">{{ line.sku }}</th>
              <td slTableCell>{{ line.product }}</td>
              <td slTableCell>
                <sl-inline-edit
                  placeholder="Add a note"
                  size="sm"
                  [label]="'Note for ' + line.sku"
                  [value]="line.note"
                >${editor('variant="plain"')}</sl-inline-edit>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>`),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () =>
    story(`<div slStack [gap]="4">
      <sl-inline-edit label="Contact">${editor()}</sl-inline-edit>
      <sl-inline-edit label="Dock" value="Dock 4" [editing]="true">${editor()}</sl-inline-edit>
      <sl-inline-edit disabled label="Status" value="Approved by finance" />
      <sl-inline-edit label="Order" readOnly value="SO-10482" />
    </div>`),
};

export const Rtl: Story = {
  parameters: scenario('rtl'),
  render: () =>
    story(`<div dir="rtl">
      <sl-inline-edit label="Branch" value="Dubai branch, Jebel Ali warehouse">
        ${editor()}
      </sl-inline-edit>
    </div>`),
};
