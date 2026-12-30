import inlineEditTokens from '@slotted/styles/inline-edit/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

const INLINE_EDIT_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-inline-edit-padding-inline':
    'How far the preview’s ground and the editor’s text reach past the value.',
  '--slotted-inline-edit-padding-inline-lg': 'The same inset at the lg step.',
  '--slotted-inline-edit-radius': 'The corner of the preview’s ground.',
  '--slotted-inline-edit-hover-background': 'The preview’s ground under the pointer.',
  '--slotted-inline-edit-active-background': 'The preview’s ground while it is pressed.',
  '--slotted-inline-edit-placeholder-color': 'The text of an empty value.',
  '--slotted-inline-edit-actions-surface': 'The ground of the save and cancel tray.',
  '--slotted-inline-edit-actions-border': 'The edge of the save and cancel tray.',
  '--slotted-inline-edit-actions-radius': 'The corner of the tray; the buttons follow it inward.',
  '--slotted-inline-edit-actions-shadow': 'The lift of the tray over the content under it.',
};

export const ANGULAR_INLINE_EDIT_TOKENS = (inlineEditTokens as readonly string[]).map((name) => ({
  name,
  purpose: INLINE_EDIT_TOKEN_PURPOSES[name] ?? 'A theme decision SlInlineEdit reads.',
}));

const imports: ReferenceImport = {
  source: "import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';",
  selector: 'sl-inline-edit',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'sl-inline-edit',
    required: true,
    purpose:
      'Holds the preview or the editor in one box. It carries data-ui="inline-edit", the size, and the editing, loading, invalid, disabled and read-only marks.',
  },
  {
    part: 'preview',
    element: 'button',
    required: true,
    purpose:
      'The value at rest, named "Edit <label>" and described by the value. Read-only, it is a div.',
  },
  {
    part: 'value',
    element: 'span',
    required: true,
    purpose: 'The value or the placeholder, on one line that ends in an ellipsis.',
  },
  {
    part: 'indicator',
    element: 'span',
    required: true,
    purpose:
      'The pencil, shown with the hover and the focus on a fine pointer and always on touch.',
  },
  {
    part: 'editor',
    element: 'div',
    required: true,
    purpose:
      'Holds the slInlineEditEditor template in the preview’s box while editing; aria-busy while a save runs.',
  },
  {
    part: 'actions',
    element: 'div',
    required: true,
    purpose:
      'The raised tray under the editor’s end; data-side="top" opens it over the editor near a clipping edge.',
  },
  {
    part: 'confirm',
    element: 'button',
    required: true,
    purpose: 'Saves the draft. It waits with its own ring while the save runs.',
  },
  {
    part: 'cancel',
    element: 'button',
    required: true,
    purpose: 'Drops the draft. It is unavailable while a save runs.',
  },
  {
    part: 'error',
    element: 'div',
    required: false,
    purpose: 'Why the save was refused, under the editor, on one line; role="alert".',
  },
];

const EDITOR =
  '<ng-template slInlineEditEditor let-field>\n    <div slTextField [size]="field.size">\n      <input\n        slTextFieldInput\n        [attr.aria-label]="field.label"\n        [attr.aria-describedby]="field.describedBy"\n        [invalid]="field.invalid"\n        [readonly]="field.readOnly"\n        [value]="field.value"\n        (valueChange)="field.setValue($event)"\n      />\n    </div>\n  </ng-template>';

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One value; press it, type, and press Enter.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-playground',
      language: 'angular',
      label: 'Playground',
      source: `<sl-inline-edit label="Customer" value="Harbor Street Grocers">\n  ${EDITOR}\n</sl-inline-edit>`,
    }),
  },
  {
    id: 'details',
    title: 'Values in a description list',
    note: 'Text, an empty value with its placeholder and a number; each value stands where plain text would.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-details',
      language: 'angular',
      label: 'Values in a description list',
      source:
        '<sl-inline-edit #pallets label="Pallets" [value]="initialPallets">\n  <ng-template slInlineEditEditor [slInlineEditEditorOf]="pallets" let-field>\n    <div slNumberField [size]="field.size">\n      <input\n        slNumberFieldInput\n        min="1"\n        [attr.aria-label]="field.label"\n        [invalid]="field.invalid"\n        [readonly]="field.readOnly"\n        [value]="field.value"\n        (valueChange)="field.setValue($event)"\n      />\n    </div>\n  </ng-template>\n</sl-inline-edit>',
    }),
  },
  {
    id: 'title',
    title: 'A title at the lg step',
    note: 'The size step follows the control the editor draws.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-title',
      language: 'angular',
      label: 'A title at the lg step',
      source: `<sl-inline-edit label="Plan name" size="lg" value="Q3 replenishment plan">\n  ${EDITOR}\n</sl-inline-edit>`,
    }),
  },
  {
    id: 'multiline',
    title: 'Several lines in a textarea',
    note: 'The preview wraps on the textarea’s geometry; Enter writes a line and Ctrl+Enter saves.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-multiline',
      language: 'angular',
      label: 'Several lines in a textarea',
      source:
        '<sl-inline-edit label="Delivery instructions" multiline [value]="instructions">\n  <ng-template slInlineEditEditor let-field>\n    <textarea\n      slTextarea\n      rows="3"\n      [attr.aria-label]="field.label"\n      [invalid]="field.invalid"\n      [readonly]="field.readOnly"\n      [size]="field.size"\n      [value]="field.value"\n      (valueChange)="field.setValue($event)"\n    ></textarea>\n  </ng-template>\n</sl-inline-edit>',
    }),
  },
  {
    id: 'select',
    title: 'A choice from a list',
    note: 'Choosing keeps the editor open; the save button or Enter saves the choice.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-select',
      language: 'angular',
      label: 'A choice from a list',
      source:
        '<sl-inline-edit #carrier label="Carrier" [value]="initial">\n  <ng-template slInlineEditValue [slInlineEditValueOf]="carrier" let-value>\n    {{ carrierName(value) }}\n  </ng-template>\n  <ng-template slInlineEditEditor [slInlineEditEditorOf]="carrier" let-field>\n    <sl-select\n      [aria-label]="field.label"\n      [invalid]="field.invalid"\n      [readOnly]="field.readOnly"\n      [items]="carriers"\n      [size]="field.size"\n      [value]="field.value"\n      (valueChange)="field.setValue($event)"\n    />\n  </ng-template>\n</sl-inline-edit>',
    }),
  },
  {
    id: 'failure',
    title: 'A save that is refused',
    note: 'commit returns a reason or rejects; the draft stays, the field is described by the reason.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-failure',
      language: 'angular',
      label: 'A save that is refused',
      source: `<sl-inline-edit label="Product name" value="Ikura" [commit]="saveName">\n  ${EDITOR}\n</sl-inline-edit>`,
    }),
  },
  {
    id: 'cell',
    title: 'Notes in table cells',
    note: 'The sm step with a plain field, flush with the column; the last row opens its tray upward.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-cell',
      language: 'angular',
      label: 'Notes in table cells',
      source: `<sl-inline-edit\n  placeholder="Add a note"\n  size="sm"\n  [label]="'Note for ' + line.sku"\n  [value]="line.note"\n>\n  ${EDITOR}\n</sl-inline-edit>`,
    }),
  },
  {
    id: 'states',
    title: 'Empty, open, disabled and read-only',
    note: 'Read-only draws the value without a button; disabled keeps the button and refuses it.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-states',
      language: 'angular',
      label: 'Empty, open, disabled and read-only',
      source: '<sl-inline-edit label="Order" readOnly value="SO-10482" />',
    }),
  },
  {
    id: 'rtl',
    title: 'Right to left',
    note: 'The pencil and the tray follow the inline direction.',
    snippet: defineSnippet({
      id: 'inline-edit-angular-rtl',
      language: 'angular',
      label: 'Right to left',
      source: `<div dir="rtl">\n  <sl-inline-edit label="Branch" value="Dubai branch">\n    ${EDITOR.replaceAll('\n', '\n  ')}\n  </sl-inline-edit>\n</div>`,
    }),
  },
];

const events: EventRow[] = [
  {
    name: 'valueChange',
    payload: 'T | undefined',
    when: 'The write-back half of [(value)], once a saved draft changes the value.',
  },
  {
    name: 'valueChangeRequest',
    payload: 'ChangeRequest<T | undefined>',
    when: 'Before a saved draft changes the value, with the reason: keyboard, pointer or blur. cancel() keeps the old value.',
  },
  {
    name: 'editingChange',
    payload: 'boolean',
    when: 'The write-back half of [(editing)], when the editor opens or closes.',
  },
  {
    name: 'editingChangeRequest',
    payload: 'ChangeRequest<boolean>',
    when: 'Before the editor opens or closes, with the reason: keyboard, pointer, escape or blur. cancel() refuses the move.',
  },
  {
    name: 'commitError',
    payload: 'unknown',
    when: 'A save threw or rejected, with what it threw, for the application’s log; the reader sees the catalog’s failure message.',
  },
];

export const ANGULAR_INLINE_EDIT_DOCS = {
  'inline-edit': {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'label',
        'string',
        '—',
        'sl-inline-edit',
        'What the value is. It names the preview ("Edit <label>") and the editor.',
      ],
      [
        'value',
        'model<T | undefined>',
        '—',
        'sl-inline-edit',
        'The saved value, two-way with [(value)]; written once the draft is saved.',
      ],
      [
        'editing',
        'model<boolean>',
        'false',
        'sl-inline-edit',
        'Whether the editor is open, two-way with [(editing)].',
      ],
      [
        'commit',
        '(value, { signal }) => void | string | Promise<void | string>',
        '—',
        'sl-inline-edit',
        'Saves the draft. Nothing accepts it, a message refuses it with that reason, and a rejection shows the catalog’s failure.',
      ],
      [
        'placeholder',
        'string',
        'the catalog’s',
        'sl-inline-edit',
        'The preview’s text while the value is empty.',
      ],
      [
        'size',
        "'sm' | 'md' | 'lg'",
        'md',
        'sl-inline-edit',
        'The size step of the editor’s control.',
      ],
      [
        'multiline',
        'boolean',
        'false',
        'sl-inline-edit',
        'The preview wraps on a textarea’s geometry instead of ending in an ellipsis.',
      ],
      [
        'commitOnBlur',
        'boolean',
        'true',
        'sl-inline-edit',
        'Focus leaving the editor, or a press outside it, saves. Off, the editor stays open.',
      ],
      [
        'loading',
        'data-loading',
        '—',
        'sl-inline-edit',
        'Set on the root while commit runs; the save button waits and cancel is unavailable.',
      ],
      [
        'invalid',
        'data-invalid',
        '—',
        'sl-inline-edit',
        'Set on the root while a refusal shows; field.invalid is true.',
      ],
      ['disabled', 'boolean', 'false', 'sl-inline-edit', 'The preview is drawn and does not open.'],
      [
        'readOnly',
        'boolean',
        'false',
        'sl-inline-edit',
        'The value is drawn without a button and without the pencil.',
      ],
      [
        'messages',
        'PartialMessages<InlineEditMessages>',
        '—',
        'sl-inline-edit',
        'Words laid over the catalog: the preview’s name, save, cancel, the empty value and the failure.',
      ],
    ]),
    events,
    composition: apiRows([
      [
        'slInlineEditEditor',
        'ng-template, let-field: InlineEditField<T>',
        '—',
        'sl-inline-edit',
        'The editor. field carries value, setValue, size, invalid, label and describedBy for the control inside.',
      ],
      [
        'slInlineEditEditorOf',
        'SlInlineEdit<T>',
        '—',
        'slInlineEditEditor',
        'The inline edit the template belongs to, read for the type of let-field when the value is not text.',
      ],
      [
        'slInlineEditValue',
        'ng-template, let-value: T',
        'the value as text',
        'sl-inline-edit',
        'The preview’s content for a value other than text; the placeholder stays the family’s.',
      ],
    ]),
    accessibility: [
      'The preview is a button named "Edit <label>" and described by the value, so a screen reader says what it opens and what it holds.',
      'Opening moves focus into the editor’s first field with its text selected; saving or dropping returns it to the preview.',
      'Enter saves, except in a textarea, where Ctrl+Enter or Cmd+Enter saves. Escape drops the draft; a list open inside the editor closes first.',
      'Focus leaving the editor saves, unless it moves into a popup an element of the editor controls.',
      'A refusal is announced through role="alert", and the field is invalid and described by it while the draft stays.',
      'While a save runs, the editor carries aria-busy, the save button announces its wait and cancel is unavailable.',
    ],
    snippets: [
      defineSnippet({
        id: 'inline-edit-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<sl-inline-edit data-ui="inline-edit" data-part="root" data-editing>\n  <div data-part="editor"><!-- the editor template --></div>\n  <div data-part="actions">\n    <button data-part="confirm" aria-label="Save"></button>\n    <button data-part="cancel" aria-label="Cancel"></button>\n  </div>\n</sl-inline-edit>',
      }),
      defineSnippet({
        id: 'inline-edit-theming',
        language: 'css',
        label: 'Retuning SlInlineEdit for an application',
        source:
          "[data-ui='inline-edit'] {\n  --slotted-inline-edit-hover-background: var(--slotted-tone-accent-subtle-hover);\n  --slotted-inline-edit-actions-radius: var(--slotted-radius-md);\n}",
      }),
    ],
  },
} as const;
