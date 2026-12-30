import mentionsTokens from '@slotted/styles/mentions/tokens.json';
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

const MENTIONS_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-mentions-mark-background': 'The tint laid under a mention in the text.',
  '--slotted-mentions-mark-spread': 'How far the tint reaches past the mention’s letters.',
  '--slotted-mentions-content-width': 'The width of the list at the caret.',
  '--slotted-mentions-content-max-height': 'The height past which the list scrolls.',
};

export const ANGULAR_MENTIONS_TOKENS = (mentionsTokens as readonly string[]).map((name) => ({
  name,
  purpose: MENTIONS_TOKEN_PURPOSES[name] ?? 'A theme decision SlMentions reads.',
}));

const imports: ReferenceImport = {
  source: "import { SlMentions } from '@slotted/angular/mentions';",
  selector: 'sl-mentions',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'sl-mentions',
    required: true,
    purpose:
      'Wraps the textarea. It carries data-ui="mentions" and the open, loading, disabled and read-only marks.',
  },
  {
    part: 'highlight',
    element: 'div',
    required: true,
    purpose:
      'A copy of the textarea’s text box laid over it, with transparent text; it holds the marks. Hidden from assistive technology.',
  },
  {
    part: 'mark',
    element: 'span',
    required: false,
    purpose:
      'The tint under one mention, with data-trigger and data-id, so a style can tell a person from a team.',
  },
  {
    part: 'positioner',
    element: 'div',
    required: true,
    purpose:
      'Places the list under the trigger, in a portal, and turns it above when room runs out.',
  },
  {
    part: 'content',
    element: 'div',
    required: true,
    purpose: 'The listbox. It carries data-trigger and aria-busy while a later search runs.',
  },
  {
    part: 'item',
    element: 'div',
    required: true,
    purpose: 'One option, one height, with data-current on the active row and data-disabled.',
  },
  {
    part: 'avatar',
    element: 'span',
    required: false,
    purpose: 'The item’s avatar, drawn when the item has an avatar field, even an empty one.',
  },
  {
    part: 'label',
    element: 'span',
    required: true,
    purpose: 'The name, with the query marked, on one line that ends in an ellipsis.',
  },
  {
    part: 'description',
    element: 'span',
    required: false,
    purpose: 'One muted line under the name.',
  },
  {
    part: 'placeholder',
    element: 'div',
    required: false,
    purpose:
      'A row of the first wait: the avatar, name and description boxes of the rows the trigger last answered with.',
  },
  {
    part: 'status',
    element: 'div',
    required: false,
    purpose: 'One row as tall as an option: no match, or a failed search with its retry.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A comment field with five teammates behind &#64;.',
    snippet: defineSnippet({
      id: 'mentions-angular-playground',
      language: 'angular',
      label: 'Playground',
      source:
        '<sl-mentions [sources]="sources">\n  <textarea slTextarea aria-label="Comment" rows="4"></textarea>\n</sl-mentions>',
    }),
  },
  {
    id: 'comment',
    title: 'A comment that mentions a teammate',
    note: 'Type &#64; and a few letters; Enter or a click writes the name, and Backspace after it removes it whole.',
    snippet: defineSnippet({
      id: 'mentions-angular-comment',
      language: 'angular',
      label: 'A comment that mentions a teammate',
      source:
        '<div slField>\n  <label slFieldLabel>Comment on invoice NW-1042</label>\n  <sl-mentions [sources]="sources">\n    <textarea slTextarea rows="4"></textarea>\n  </sl-mentions>\n</div>',
    }),
  },
  {
    id: 'triggers',
    title: 'People and orders, two triggers',
    note: 'One source per trigger character; a disabled item is drawn and skipped by the arrows.',
    snippet: defineSnippet({
      id: 'mentions-angular-triggers',
      language: 'angular',
      label: 'People and orders, two triggers',
      source:
        '<sl-mentions [sources]="[people, orders]">\n  <textarea slTextarea rows="4"></textarea>\n</sl-mentions>',
    }),
  },
  {
    id: 'async',
    title: 'A directory that answers later',
    note: 'A search returns a promise; a stale one is aborted, the first wait draws skeleton rows, and a failure offers a retry.',
    snippet: defineSnippet({
      id: 'mentions-angular-async',
      language: 'angular',
      label: 'A directory that answers later',
      source:
        '<sl-mentions [sources]="directory">\n  <textarea slTextarea rows="3"></textarea>\n</sl-mentions>',
    }),
  },
  {
    id: 'empty',
    title: 'A query with no match',
    note: 'The list says so in one row, and Enter writes a new line as usual.',
    snippet: defineSnippet({
      id: 'mentions-angular-empty',
      language: 'angular',
      label: 'A query with no match',
      source:
        '<sl-mentions [sources]="approvers">\n  <textarea slTextarea rows="3"></textarea>\n</sl-mentions>',
    }),
  },
  {
    id: 'prompt',
    title: 'In a prompt composer',
    note: 'Enter accepts the row while the list is open and sends the message when it is closed.',
    snippet: defineSnippet({
      id: 'mentions-angular-prompt',
      language: 'angular',
      label: 'In a prompt composer',
      source:
        '<form slPromptComposer>\n  <sl-mentions [sources]="sources">\n    <textarea slPromptComposerInput aria-label="Message"></textarea>\n  </sl-mentions>\n</form>',
    }),
  },
  {
    id: 'commands',
    title: 'Commands behind a slash',
    note: 'A source with at: "start" lists commands behind a slash; its onSelect cancels the pick, clears the field and runs the action.',
    snippet: defineSnippet({
      id: 'mentions-angular-commands',
      language: 'ts',
      label: 'Commands behind a slash',
      source: `@Component({
  selector: 'app-reply',
  imports: [SlMentions, SlPromptComposer, SlPromptComposerInput],
  template: \`
    <form slPromptComposer>
      <sl-mentions [sources]="sources">
        <textarea slPromptComposerInput [(value)]="value" aria-label="Message"></textarea>
      </sl-mentions>
    </form>
  \`,
})
export class Reply {
  readonly value = signal('');
  readonly sources: MentionSource[] = [
    {
      trigger: '/',
      at: 'start',
      items: commands,
      onSelect: (item, request) => {
        request.cancel();
        this.value.set('');
        this.run(item.id);
      },
    },
    { trigger: '@', items: team },
  ];
}`,
    }),
  },
  {
    id: 'value',
    title: 'The value and who it notifies',
    note: 'The value keeps each mention as &#64;[label](id); parseMentions lists the ids to notify.',
    snippet: defineSnippet({
      id: 'mentions-angular-value',
      language: 'angular',
      label: 'The value and who it notifies',
      source:
        '<sl-mentions [sources]="sources" [(value)]="value">\n  <textarea slTextarea rows="3"></textarea>\n</sl-mentions>',
    }),
  },
  {
    id: 'long',
    title: 'Two hundred items, one very long name',
    note: 'Rows keep one height and end in an ellipsis; the active row scrolls into view inside the list.',
    snippet: defineSnippet({
      id: 'mentions-angular-long',
      language: 'angular',
      label: 'Two hundred items, one very long name',
      source:
        '<sl-mentions [sources]="warehouses">\n  <textarea slTextarea rows="3"></textarea>\n</sl-mentions>',
    }),
  },
  {
    id: 'states',
    title: 'Read-only and disabled',
    note: 'The family follows the textarea: read-only keeps the text selectable and opens nothing; disabled greys the tints.',
    snippet: defineSnippet({
      id: 'mentions-angular-states',
      language: 'angular',
      label: 'Read-only and disabled',
      source:
        '<div slField readOnly>\n  <label slFieldLabel>Approval note</label>\n  <sl-mentions [defaultValue]="note" [sources]="sources">\n    <textarea slTextarea rows="2"></textarea>\n  </sl-mentions>\n</div>',
    }),
  },
  {
    id: 'rtl',
    title: 'Right to left',
    note: 'The list opens under the trigger and its rows mirror; dir="auto" keeps a note in another script in its own direction.',
    snippet: defineSnippet({
      id: 'mentions-angular-rtl',
      language: 'angular',
      label: 'Right to left',
      source:
        '<div dir="rtl">\n  <sl-mentions [sources]="sources">\n    <textarea slTextarea dir="auto" rows="3"></textarea>\n  </sl-mentions>\n</div>',
    }),
  },
];

export const ANGULAR_MENTIONS_DOCS = {
  mentions: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'sources',
        'readonly MentionSource[]',
        '—',
        'SlMentions',
        'One source per trigger character: a list of items, or a search that returns them.',
      ],
      [
        'value',
        'string',
        '—',
        'SlMentions',
        'The text with each mention written as @[label](id), owned by the consumer.',
      ],
      ['defaultValue', 'string', '—', 'SlMentions', 'The value an uncontrolled field starts from.'],
      [
        'valueChange',
        'string',
        '—',
        'SlMentions',
        'The new value. Emitted after the request, unless a listener cancelled it. [(value)] binds to it.',
      ],
      [
        'valueChangeRequest',
        'ChangeRequest<string>',
        '—',
        'SlMentions',
        'Emits the new value when the reader types, picks a row or removes a mention.',
      ],
      [
        'name',
        'string',
        '—',
        'SlMentions',
        'Posts the value, mentions included, with the surrounding form.',
      ],
      [
        'loading',
        'data-loading',
        '—',
        'SlMentions',
        'Set on the root and the list while a search runs; the list also takes aria-busy.',
      ],
      [
        'disabled',
        'boolean, from the textarea',
        'false',
        'SlMentions',
        'Read from the textarea, the slField around it or the form control: the tints grey and the list never opens.',
      ],
      [
        'readOnly',
        'boolean, from the textarea',
        'false',
        'SlMentions',
        'Read from the textarea or the Field around it: the text stays selectable and the list never opens.',
      ],
      [
        'slMentionsItem',
        'ng-template, context { $implicit: item, query, trigger }',
        'avatar, label, description',
        'SlMentions',
        'Draws a row’s content; the row, its height and its keyboard stay the list’s.',
      ],
      [
        'messages',
        'Partial<MentionsMessages>',
        '—',
        'SlMentions',
        'Words laid over the catalog: the list’s name, the wait, no match, the failure, the retry and the count.',
      ],
    ]),
    composition: apiRows([
      [
        'children',
        'textarea[slTextarea] | textarea[slPromptComposerInput]',
        '—',
        'SlMentions',
        'The textarea the mentions are written in. Its disabled and read-only states are the family’s.',
      ],
      [
        'MentionSource.search',
        '(query, { signal }) => Promise<MentionItem[]>',
        '—',
        'SlMentions',
        'Asks for the items of a query; the signal aborts a search a newer query replaced.',
      ],
      [
        'MentionSource.at',
        "'anywhere' | 'start'",
        "'anywhere'",
        'SlMentions',
        'Where the trigger opens the list. "start" opens it only as the first character of the text, so "3 / 4" opens nothing.',
      ],
      [
        'MentionSource.onSelect',
        '(item, request) => void',
        '—',
        'SlMentions',
        'Runs when a row is picked, before the text changes. request.cancel() keeps the name out of the text and closes the list: call it to run a command, then clear the field.',
      ],
      [
        'MentionSource.allowSpaces',
        'boolean',
        'false',
        'SlMentions',
        'Lets a query hold single spaces, so "@Ana Li" still searches.',
      ],
      [
        'parseMentions',
        '(value, triggers) => MentionSegment[]',
        '—',
        '@slotted/core/mentions',
        'Splits a value into text and mentions, each with its trigger, label and id.',
      ],
      [
        'filterMentions',
        '(items, query) => items',
        '—',
        '@slotted/core/mentions',
        'Filters items as a list source does: case and accents aside, names that start with the query first.',
      ],
    ]),
    accessibility: [
      'The textarea keeps its textbox role and native editing; it carries aria-autocomplete="list", aria-controls and aria-activedescendant while the list is open.',
      'Focus never leaves the textarea. ArrowDown and ArrowUp move the active row, Enter and Tab accept it, and Escape closes the list and keeps the text.',
      'Backspace right after a mention removes it whole, and Ctrl+Z brings it back.',
      'The number of results, or a failed search, is announced politely once per answer.',
      'The highlight layer and the skeleton rows are hidden from assistive technology; the textarea holds the text.',
      'In a prompt composer, Enter accepts the row while the list is open and never sends the message.',
    ],
    snippets: [
      defineSnippet({
        id: 'mentions-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<sl-mentions data-ui="mentions" data-part="root">\n  <textarea aria-autocomplete="list"></textarea>\n  <div data-part="highlight" aria-hidden="true">\n    <span data-part="mark" data-trigger="&#64;" data-id="user:12">&#64;Ana Lima</span>\n  </div>\n</sl-mentions>',
      }),
      defineSnippet({
        id: 'mentions-theming',
        language: 'css',
        label: 'Retuning Mentions for an application',
        source:
          "[data-ui='mentions'] [data-part='mark'][data-trigger='#'] {\n  --slotted-mentions-mark-background: var(--slotted-tone-warning-surface);\n}",
      }),
    ],
  },
} as const;
