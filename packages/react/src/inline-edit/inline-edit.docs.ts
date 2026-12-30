import inlineEditTokens from '@slotted/styles/inline-edit/tokens.json';
import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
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

export const REACT_INLINE_EDIT_TOKENS = (inlineEditTokens as readonly string[]).map((name) => ({
  name,
  purpose: INLINE_EDIT_TOKEN_PURPOSES[name] ?? 'A theme decision InlineEdit reads.',
}));

const imports: ReferenceImport = {
  source: "import { InlineEdit } from '@slotted/react/inline-edit';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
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
      'Holds the consumer’s control in the preview’s box while editing; aria-busy while a save runs.',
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

const FIELD = '{(field) => <TextField {...field} />}';

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One value; press it, type, and press Enter.',
    snippet: defineSnippet({
      id: 'inline-edit-react-playground',
      language: 'tsx',
      label: 'Playground',
      source: `<InlineEdit defaultValue="Harbor Street Grocers" label="Customer">\n  ${FIELD}\n</InlineEdit>;`,
    }),
  },
  {
    id: 'details',
    title: 'Values in a description list',
    note: 'Text, an empty value with its placeholder and a number; each value stands where plain text would.',
    snippet: defineSnippet({
      id: 'inline-edit-react-details',
      language: 'tsx',
      label: 'Values in a description list',
      source:
        '<InlineEdit<number | null> defaultValue={6} label="Pallets">\n  {(field) => <NumberField {...field} min={1} />}\n</InlineEdit>;',
    }),
  },
  {
    id: 'title',
    title: 'A title at the lg step',
    note: 'The size step follows the control the editor draws.',
    snippet: defineSnippet({
      id: 'inline-edit-react-title',
      language: 'tsx',
      label: 'A title at the lg step',
      source: `<InlineEdit defaultValue="Q3 replenishment plan" label="Plan name" size="lg">\n  ${FIELD}\n</InlineEdit>;`,
    }),
  },
  {
    id: 'multiline',
    title: 'Several lines in a textarea',
    note: 'The preview wraps on the textarea’s geometry; Enter writes a line and Ctrl+Enter saves.',
    snippet: defineSnippet({
      id: 'inline-edit-react-multiline',
      language: 'tsx',
      label: 'Several lines in a textarea',
      source:
        '<InlineEdit defaultValue={instructions} label="Delivery instructions" multiline>\n  {(field) => <Textarea {...field} rows={3} />}\n</InlineEdit>;',
    }),
  },
  {
    id: 'select',
    title: 'A choice from a list',
    note: 'Choosing keeps the editor open; the save button or Enter saves the choice.',
    snippet: defineSnippet({
      id: 'inline-edit-react-select',
      language: 'tsx',
      label: 'A choice from a list',
      source:
        '<InlineEdit<SelectSelection> defaultValue="kestrel" label="Carrier" renderValue={carrierName}>\n  {({ invalid, onValueChange, size, value, ...named }) => (\n    <Select invalid={invalid} onValueChange={onValueChange} size={size} value={value}>\n      <SelectTrigger {...named}>\n        <SelectValue />\n      </SelectTrigger>\n      <SelectContent>{items}</SelectContent>\n    </Select>\n  )}\n</InlineEdit>;',
    }),
  },
  {
    id: 'failure',
    title: 'A save that is refused',
    note: 'onCommit returns a reason or rejects; the draft stays, the field is described by the reason.',
    snippet: defineSnippet({
      id: 'inline-edit-react-failure',
      language: 'tsx',
      label: 'A save that is refused',
      source: `<InlineEdit defaultValue="Ikura" label="Product name" onCommit={saveName}>\n  ${FIELD}\n</InlineEdit>;`,
    }),
  },
  {
    id: 'cell',
    title: 'Notes in table cells',
    note: 'The sm step with a plain field, flush with the column; the last row opens its tray upward.',
    snippet: defineSnippet({
      id: 'inline-edit-react-cell',
      language: 'tsx',
      label: 'Notes in table cells',
      source:
        '<InlineEdit defaultValue={line.note} label={`Note for ${line.sku}`} size="sm">\n  {(field) => <TextField {...field} variant="plain" />}\n</InlineEdit>;',
    }),
  },
  {
    id: 'states',
    title: 'Empty, open, disabled and read-only',
    note: 'Read-only draws the value without a button; disabled keeps the button and refuses it.',
    snippet: defineSnippet({
      id: 'inline-edit-react-states',
      language: 'tsx',
      label: 'Empty, open, disabled and read-only',
      source: `<InlineEdit defaultValue="SO-10482" label="Order" readOnly>\n  ${FIELD}\n</InlineEdit>;`,
    }),
  },
  {
    id: 'rtl',
    title: 'Right to left',
    note: 'The pencil and the tray follow the inline direction.',
    snippet: defineSnippet({
      id: 'inline-edit-react-rtl',
      language: 'tsx',
      label: 'Right to left',
      source: `<div dir="rtl">\n  <InlineEdit defaultValue="Dubai branch" label="Branch">\n    ${FIELD}\n  </InlineEdit>\n</div>;`,
    }),
  },
];

export const REACT_INLINE_EDIT_DOCS = {
  'inline-edit': {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'label',
        'string',
        '—',
        'InlineEdit',
        'What the value is. It names the preview ("Edit <label>") and the editor.',
      ],
      ['value', 'T', '—', 'InlineEdit', 'The saved value, owned by the consumer.'],
      [
        'defaultValue',
        'T',
        '—',
        'InlineEdit',
        'The value an uncontrolled inline edit starts from.',
      ],
      [
        'onValueChange',
        '(value, request) => void',
        '—',
        'InlineEdit',
        'Called with the draft once it is saved, after onCommit settled without a refusal.',
      ],
      [
        'editing',
        'boolean',
        '—',
        'InlineEdit',
        'Whether the editor is open, owned by the consumer.',
      ],
      ['defaultEditing', 'boolean', 'false', 'InlineEdit', 'Opens the editor on the first render.'],
      [
        'onEditingChange',
        '(editing, request) => void',
        '—',
        'InlineEdit',
        'Called when the editor opens or closes, with the reason: keyboard, pointer, escape or blur.',
      ],
      [
        'onCommit',
        '(value, { signal }) => void | string | Promise<void | string>',
        '—',
        'InlineEdit',
        'Saves the draft. Nothing accepts it, a message refuses it with that reason, and a rejection shows the catalog’s failure.',
      ],
      [
        'onCommitError',
        '(error: unknown) => void',
        '—',
        'InlineEdit',
        'Told what onCommit threw or rejected with, for the application’s log; the reader sees the catalog’s failure message.',
      ],
      [
        'renderValue',
        '(value) => ReactNode',
        'the value as text',
        'InlineEdit',
        'The preview’s content for a value other than text.',
      ],
      [
        'placeholder',
        'ReactNode',
        'the catalog’s',
        'InlineEdit',
        'The preview’s text while the value is empty.',
      ],
      ['size', "'sm' | 'md' | 'lg'", 'md', 'InlineEdit', 'The size step of the editor’s control.'],
      [
        'multiline',
        'boolean',
        'false',
        'InlineEdit',
        'The preview wraps on a textarea’s geometry instead of ending in an ellipsis.',
      ],
      [
        'commitOnBlur',
        'boolean',
        'true',
        'InlineEdit',
        'Focus leaving the editor, or a press outside it, saves. Off, the editor stays open.',
      ],
      [
        'loading',
        'data-loading',
        '—',
        'InlineEdit',
        'Set on the root while onCommit runs; the save button waits and cancel is unavailable.',
      ],
      [
        'invalid',
        'data-invalid',
        '—',
        'InlineEdit',
        'Set on the root while a refusal shows; the field receives invalid.',
      ],
      ['disabled', 'boolean', 'false', 'InlineEdit', 'The preview is drawn and does not open.'],
      [
        'readOnly',
        'boolean',
        'false',
        'InlineEdit',
        'The value is drawn without a button and without the pencil.',
      ],
      [
        'messages',
        'Partial<InlineEditMessages>',
        '—',
        'InlineEdit',
        'Words laid over the catalog: the preview’s name, save, cancel, the empty value and the failure.',
      ],
    ]),
    composition: apiRows([
      [
        'children',
        '(field) => ReactNode',
        '—',
        'InlineEdit',
        'The editor. field carries value, onValueChange, size, invalid, aria-label and aria-describedby; spread it on TextField, Textarea or NumberField.',
      ],
      [
        'field, compound control',
        'InlineEditField<T>',
        '—',
        'Select, DatePicker',
        'Takes value, onValueChange, size and invalid on its root, and the name and description on its trigger.',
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
        id: 'inline-edit-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="inline-edit" data-part="root" data-editing>\n  <div data-part="editor">{field}</div>\n  <div data-part="actions">\n    <button data-part="confirm" aria-label="Save" />\n    <button data-part="cancel" aria-label="Cancel" />\n  </div>\n</div>;',
      }),
      defineSnippet({
        id: 'inline-edit-theming',
        language: 'css',
        label: 'Retuning InlineEdit for an application',
        source:
          "[data-ui='inline-edit'] {\n  --slotted-inline-edit-hover-background: var(--slotted-tone-accent-subtle-hover);\n  --slotted-inline-edit-actions-radius: var(--slotted-radius-md);\n}",
      }),
    ],
  },
} as const;
