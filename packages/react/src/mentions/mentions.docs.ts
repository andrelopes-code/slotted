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

export const REACT_MENTIONS_TOKENS = (mentionsTokens as readonly string[]).map((name) => ({
  name,
  purpose: MENTIONS_TOKEN_PURPOSES[name] ?? 'A theme decision Mentions reads.',
}));

const imports: ReferenceImport = {
  source: "import { Mentions } from '@slotted/react/mentions';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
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
    note: 'A comment field with five teammates behind @.',
    snippet: defineSnippet({
      id: 'mentions-react-playground',
      language: 'tsx',
      label: 'Playground',
      source:
        '<Mentions sources={[{ trigger: \'@\', items: team }]}>\n  <Textarea aria-label="Comment" rows={4} />\n</Mentions>;',
    }),
  },
  {
    id: 'comment',
    title: 'A comment that mentions a teammate',
    note: 'Type @ and a few letters; Enter or a click writes the name, and Backspace after it removes it whole.',
    snippet: defineSnippet({
      id: 'mentions-react-comment',
      language: 'tsx',
      label: 'A comment that mentions a teammate',
      source:
        "<Field>\n  <FieldLabel>Comment on invoice NW-1042</FieldLabel>\n  <Mentions sources={[{ trigger: '@', items: team }]}>\n    <Textarea rows={4} />\n  </Mentions>\n</Field>;",
    }),
  },
  {
    id: 'triggers',
    title: 'People and orders, two triggers',
    note: 'One source per trigger character; a disabled item is drawn and skipped by the arrows.',
    snippet: defineSnippet({
      id: 'mentions-react-triggers',
      language: 'tsx',
      label: 'People and orders, two triggers',
      source:
        "<Mentions\n  sources={[\n    { trigger: '@', items: team },\n    { trigger: '#', items: orders },\n  ]}\n>\n  <Textarea rows={4} />\n</Mentions>;",
    }),
  },
  {
    id: 'async',
    title: 'A directory that answers later',
    note: 'A search returns a promise; a stale one is aborted, the first wait draws skeleton rows, and a failure offers a retry.',
    snippet: defineSnippet({
      id: 'mentions-react-async',
      language: 'tsx',
      label: 'A directory that answers later',
      source:
        "<Mentions\n  sources={[{ trigger: '@', search: (query, { signal }) => directory.search(query, signal) }]}\n>\n  <Textarea rows={3} />\n</Mentions>;",
    }),
  },
  {
    id: 'empty',
    title: 'A query with no match',
    note: 'The list says so in one row, and Enter writes a new line as usual.',
    snippet: defineSnippet({
      id: 'mentions-react-empty',
      language: 'tsx',
      label: 'A query with no match',
      source:
        "<Mentions sources={[{ trigger: '@', items: approvers }]}>\n  <Textarea rows={3} />\n</Mentions>;",
    }),
  },
  {
    id: 'prompt',
    title: 'In a prompt composer',
    note: 'Enter accepts the row while the list is open and sends the message when it is closed.',
    snippet: defineSnippet({
      id: 'mentions-react-prompt',
      language: 'tsx',
      label: 'In a prompt composer',
      source:
        '<PromptComposer>\n  <Mentions sources={sources}>\n    <PromptComposerInput aria-label="Message" />\n  </Mentions>\n</PromptComposer>;',
    }),
  },
  {
    id: 'commands',
    title: 'Commands behind a slash',
    note: 'A source with at: "start" lists commands behind a slash; its onSelect cancels the pick, clears the field and runs the action.',
    snippet: defineSnippet({
      id: 'mentions-react-commands',
      language: 'tsx',
      label: 'Commands behind a slash',
      source: `<PromptComposer value={value} onValueChange={setValue}>
  <Mentions
    sources={[
      {
        trigger: '/',
        at: 'start',
        items: commands,
        onSelect: (item, request) => {
          request.cancel();
          setValue('');
          run(item.id);
        },
      },
      { trigger: '@', items: team },
    ]}
  >
    <PromptComposerInput aria-label="Message" />
  </Mentions>
</PromptComposer>;`,
    }),
  },
  {
    id: 'value',
    title: 'The value and who it notifies',
    note: 'The value keeps each mention as @[label](id); parseMentions lists the ids to notify.',
    snippet: defineSnippet({
      id: 'mentions-react-value',
      language: 'tsx',
      label: 'The value and who it notifies',
      source:
        "const ids = parseMentions(value, ['@']).flatMap((part) =>\n  part.kind === 'mention' ? [part.id] : [],\n);\n<Mentions sources={sources} value={value} onValueChange={setValue}>\n  <Textarea rows={3} />\n</Mentions>;",
    }),
  },
  {
    id: 'long',
    title: 'Two hundred items, one very long name',
    note: 'Rows keep one height and end in an ellipsis; the active row scrolls into view inside the list.',
    snippet: defineSnippet({
      id: 'mentions-react-long',
      language: 'tsx',
      label: 'Two hundred items, one very long name',
      source:
        "<Mentions sources={[{ trigger: '@', items: warehouses }]}>\n  <Textarea rows={3} />\n</Mentions>;",
    }),
  },
  {
    id: 'states',
    title: 'Read-only and disabled',
    note: 'The family follows the textarea: read-only keeps the text selectable and opens nothing; disabled greys the tints.',
    snippet: defineSnippet({
      id: 'mentions-react-states',
      language: 'tsx',
      label: 'Read-only and disabled',
      source:
        '<Field readOnly>\n  <FieldLabel>Approval note</FieldLabel>\n  <Mentions defaultValue={note} sources={sources}>\n    <Textarea rows={2} />\n  </Mentions>\n</Field>;',
    }),
  },
  {
    id: 'rtl',
    title: 'Right to left',
    note: 'The list opens under the trigger and its rows mirror; dir="auto" keeps a note in another script in its own direction.',
    snippet: defineSnippet({
      id: 'mentions-react-rtl',
      language: 'tsx',
      label: 'Right to left',
      source:
        '<div dir="rtl">\n  <Mentions sources={sources}>\n    <Textarea dir="auto" rows={3} />\n  </Mentions>\n</div>;',
    }),
  },
];

export const REACT_MENTIONS_DOCS = {
  mentions: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'sources',
        'readonly MentionSource[]',
        '—',
        'Mentions',
        'One source per trigger character: a list of items, or a search that returns them.',
      ],
      [
        'value',
        'string',
        '—',
        'Mentions',
        'The text with each mention written as @[label](id), owned by the consumer.',
      ],
      ['defaultValue', 'string', '—', 'Mentions', 'The value an uncontrolled field starts from.'],
      [
        'onValueChange',
        '(value, request) => void',
        '—',
        'Mentions',
        'Called with the new value when the reader types, picks a row or removes a mention.',
      ],
      [
        'name',
        'string',
        '—',
        'Mentions',
        'Posts the value, mentions included, with the surrounding form.',
      ],
      [
        'loading',
        'data-loading',
        '—',
        'Mentions',
        'Set on the root and the list while a search runs; the list also takes aria-busy.',
      ],
      [
        'disabled',
        'boolean, from the textarea',
        'false',
        'Mentions',
        'Read from the textarea or the Field around it: the tints grey and the list never opens.',
      ],
      [
        'readOnly',
        'boolean, from the textarea',
        'false',
        'Mentions',
        'Read from the textarea or the Field around it: the text stays selectable and the list never opens.',
      ],
      [
        'renderItem',
        '(item, { query, trigger }) => ReactNode',
        'avatar, label, description',
        'Mentions',
        'Draws a row’s content; the row, its height and its keyboard stay the list’s.',
      ],
      [
        'messages',
        'Partial<MentionsMessages>',
        '—',
        'Mentions',
        'Words laid over the catalog: the list’s name, the wait, no match, the failure, the retry and the count.',
      ],
    ]),
    composition: apiRows([
      [
        'children',
        'Textarea | PromptComposerInput',
        '—',
        'Mentions',
        'The textarea the mentions are written in. Its disabled and read-only states are the family’s.',
      ],
      [
        'MentionSource.search',
        '(query, { signal }) => Promise<MentionItem[]>',
        '—',
        'Mentions',
        'Asks for the items of a query; the signal aborts a search a newer query replaced.',
      ],
      [
        'MentionSource.at',
        "'anywhere' | 'start'",
        "'anywhere'",
        'Mentions',
        'Where the trigger opens the list. "start" opens it only as the first character of the text, so "3 / 4" opens nothing.',
      ],
      [
        'MentionSource.onSelect',
        '(item, request) => void',
        '—',
        'Mentions',
        'Runs when a row is picked, before the text changes. request.cancel() keeps the name out of the text and closes the list: call it to run a command, then clear the field.',
      ],
      [
        'MentionSource.allowSpaces',
        'boolean',
        'false',
        'Mentions',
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
        id: 'mentions-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="mentions" data-part="root">\n  <textarea aria-autocomplete="list" />\n  <div data-part="highlight" aria-hidden="true">\n    <span data-part="mark" data-trigger="@" data-id="user:12">\n      @Ana Lima\n    </span>\n  </div>\n</div>;',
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
