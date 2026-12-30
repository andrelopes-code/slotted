import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';
import formTokens from '@slotted/styles/form/tokens.json';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const REACT_FORM_TOKENS = formTokens.map((name) => ({
  name,
  purpose: 'Theme-owned Form decision',
}));

const imports: ReferenceImport = {
  source:
    "import { Form, FormActions, FormAside, FormDefaultsProvider, FormSummary, useFormState } from '@slotted/react/form';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'form',
    required: true,
    purpose:
      'The element itself. Carries data-ui="form", data-invalid, data-loading and data-disabled, writes novalidate, and is the query container the action row is measured against. It stays a form: a submit event has nowhere else to come from, FormData reads a form, and requestSubmit() and reset() are the element’s own.',
  },
  {
    part: 'summary',
    element: 'div[role=alert][tabindex=-1]',
    required: false,
    purpose:
      'The region a reader is sent to after a failed submit. Rendered by the form under summary="auto", or placed by the consumer as <FormSummary /> under summary="none". It exists only while something is wrong. It carries data-ui="form" beside its data-part, so the family’s rules reach it wherever it stands and never a nested family’s summary — a table’s totals row.',
  },
  {
    part: 'summary-title',
    element: 'h2',
    required: false,
    purpose:
      'The heading the GOV.UK error summary requires, the summaryTitle message of the language in force (“There is a problem”). It labels the region, so a reader who is moved there is told what they arrived at.',
  },
  {
    part: 'summary-list',
    element: 'ul',
    required: false,
    purpose:
      'One item per message, in document order. It scrolls past twelve lines rather than truncating, because a hundred errors is a real answer from a real server and none of them may leave the DOM.',
  },
  {
    part: 'summary-item',
    element: 'a[href], or span',
    required: false,
    purpose:
      'A link to the control the message is about, which moves focus there without following the fragment. An error naming a control the form does not hold is a span instead: a message a reader cannot reach is still a message they have to be given.',
  },
  {
    part: 'actions',
    element: 'div',
    required: false,
    purpose:
      'The row a form’s actions stand in, aligned to the reading end. Below 360 container pixels it becomes a column of full-width actions with the primary one first — a reader’s thumb is at the bottom of a phone and their eye at the end of a row. It carries data-ui="form" beside its data-part, so a nested family’s actions — a section’s — keep their own row.',
  },
  {
    part: 'aside',
    element: 'div',
    required: false,
    purpose:
      'What the form says about the whole record — a live preview, a summary in words, a help panel. From a form 75rem wide it stands beside the column of fields, --slotted-form-aside-size (20rem) wide at the end, and sticks under --slotted-page-sticky-top while the fields scroll; below that it follows in source order, so write it after the last field. With or without it, the fields, the summary and the actions stand at most --slotted-form-measure (40rem) wide.',
  },
  {
    part: 'leave-changes',
    element: 'ul',
    required: false,
    purpose:
      'The list the leave dialog draws under guardUnsaved: what a reader would lose, one row per edited field in document order, at most four rows and then a count of the rest. It is labelled “Unsaved changes”.',
  },
  {
    part: 'leave-change',
    element: 'li',
    required: false,
    purpose:
      'One change on one line: the field’s label on the start side, the value it had struck through and the value it holds on the end side, each cut with an ellipsis rather than wrapped. A screen reader hears it as one sentence (“Credit limit: 5000 to 7500”); a password reads “Changed” and never shows a value. formChanges() of @slotted/core/form returns the same rows for a dialog of the application’s own.',
  },
  {
    part: 'leave-error',
    element: 'p[role=alert]',
    required: false,
    purpose:
      'The line that says a save asked for by “Save and leave” failed. It is always there and holds one line of height, so the dialog never grows when it speaks.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A form of two fields with the family’s whole lifecycle on it. Submit it empty: the platform’s own messages appear in the summary, focus moves there, and each link jumps to the field it names. Two fields written one after the other inside the form stand apart by --slotted-form-field-gap (space-6 by default), and two field groups by --slotted-form-section-gap (space-9 by default); any other child, such as a row of two fields the page draws itself, stands apart and keeps to --slotted-form-measure the same way, and the gap inside a Grid or a Stack stays its own.',
    snippet: defineSnippet({
      id: 'form-react-playground',
      language: 'tsx',
      label: 'A form, its fields and its actions',
      source: `<Form onSubmit={(values) => save(values)}>
  <Field>
    <FieldLabel>Supplier</FieldLabel>
    <TextField name="supplier" required />
  </Field>
  <FormActions>
    <Button type="submit">Save</Button>
  </FormActions>
</Form>;`,
    }),
  },
  {
    id: 'validation',
    title: 'When the form checks its controls',
    note: 'submit is the default: it checks at submit, and a control’s error is dropped when that control is edited. blur checks only the control that lost focus. change checks the whole form on every edit after the first submit. none checks nothing and leaves validation to the consumer. novalidate is written either way, so the browser’s bubble never lands beside a message the field is already drawing.',
    snippet: defineSnippet({
      id: 'form-react-validation',
      language: 'tsx',
      label: 'Four policies, and the platform underneath all of them',
      source: `<Form validate="submit">…</Form>;
<Form validate="blur">…</Form>;

// The browser still validates; only its bubble is off.
<TextField name="email" required type="email" />;`,
    }),
  },
  {
    id: 'errors',
    title: 'Where the errors come from',
    note: 'Three sources merge into one map, latest last: a server’s answer, the platform’s own constraint validation, and whatever the submit handler returned. A server error is dropped as soon as the field it names is edited, and every error is dropped at the next submit.',
    snippet: defineSnippet({
      id: 'form-react-errors',
      language: 'tsx',
      label: 'A server’s answer, handed straight back',
      source: `const [errors, setErrors] = useState({});

<Form
  errors={errors}
  onErrorsChange={setErrors}
  onSubmit={async (values) => (await save(values)).errors}
>
  …
</Form>;`,
    }),
  },
  {
    id: 'summary',
    title: 'The region a reader is sent to',
    note: 'The four things the GOV.UK error summary component requires: focus moves to it, it carries a heading, it links to each answer in error, and its messages are the same strings the fields show. errorFocus="control" skips it and goes to the first field instead.',
    snippet: defineSnippet({
      id: 'form-react-summary',
      language: 'tsx',
      label: 'Rendered by the family, or placed by the consumer',
      source: `<Form summaryTitle="Fix these fields">…</Form>;

// Somewhere else on the page, under a heading of your own.
<Form summary="none">
  <PageHeader />
  <FormSummary />…
</Form>;`,
    }),
  },
  {
    id: 'submit',
    title: 'Submission, and the second press that does nothing',
    note: 'A handler that returns a promise puts the form in its busy state until it settles, and a second submit while one is pending is refused — the defect a double-clicked button produces in a bare form. Returning an error map from the handler re-enters the same path a failed validation takes.',
    snippet: defineSnippet({
      id: 'form-react-submit',
      language: 'tsx',
      label: 'An asynchronous submit that can answer with errors',
      source: `<Form
  onSubmit={async (values) => {
    const answer = await fetch('/orders', {
      body: new URLSearchParams(values as never),
      method: 'POST',
    });
    if (!answer.ok) return await answer.json();
  }}
>
  …
</Form>;`,
    }),
  },
  {
    id: 'actions',
    title: 'The row the actions stand in',
    note: 'end is the default, between pushes a destructive action away from the one beside it, and stretch shares the row. Narrow the column below 360 pixels and every alignment becomes the same column of full-width actions, primary first.',
    snippet: defineSnippet({
      id: 'form-react-actions',
      language: 'tsx',
      label: 'Four alignments, one reflow',
      source: `<FormActions>
  <Button tone="secondary" type="button" variant="ghost">
    Cancel
  </Button>
  <Button type="submit">Save changes</Button>
</FormActions>;

<FormActions align="between">…</FormActions>;`,
    }),
  },
  {
    id: 'states',
    title: 'Every state the family carries',
    note: 'data-invalid while anything is wrong, data-loading and aria-busy while a submit is in flight, data-disabled when the consumer says so. The form does not dim itself while it saves: a form that hid its own values would hide what the reader is waiting on.',
    snippet: defineSnippet({
      id: 'form-react-states',
      language: 'tsx',
      label: 'Busy from the family, and busy from the consumer',
      source: `// The family's own submission, and a mutation the consumer started.
<Form loading={mutation.isPending}>…</Form>;

const form = useFormState();
<Button disabled={form?.submitting} type="submit">
  Save
</Button>;`,
    }),
  },
  {
    id: 'content',
    title: 'Eleven errors, and one for a field that is not there',
    note: 'The list scrolls past twelve lines rather than truncating, and an error naming a control the form does not hold keeps its place without a link. Both are answers a real server produces.',
    snippet: defineSnippet({
      id: 'form-react-content',
      language: 'tsx',
      label: 'A server that answered about a field the page no longer renders',
      source: `<Form errors={{ coupon: 'The coupon provided has expired', email: 'Invalid address' }}>
  <Field>
    <FieldLabel>Email</FieldLabel>
    <TextField name="email" />
  </Field>
</Form>;`,
    }),
  },
  {
    id: 'composition',
    title: 'Setting it once, reaching past it, and guarding it',
    note: 'The provider carries the six decisions an application takes once; the handle reaches the four actions a value cannot express; guardUnsaved asks before a reader leaves edited work, which a bare form does not offer.',
    snippet: defineSnippet({
      id: 'form-react-composition',
      language: 'tsx',
      label: 'A provider, a handle and an unsaved guard',
      source: `<FormDefaultsProvider validate="blur">
  <Form guardUnsaved handle={handle}>
    …
  </Form>
</FormDefaultsProvider>;

<Button onClick={() => handle.current?.validate()}>Check fields</Button>;`,
    }),
  },
  {
    id: 'leave',
    title: 'Leaving with unsaved changes',
    note: 'guardUnsaved asks before a reader loses work. Closing or reloading the tab gets the browser’s own prompt. A link or the back button the reader uses is held through the Navigation API and answered in an alert dialog that lists each change, with three exits: Keep editing (focused, and Escape), Discard changes, and Save and leave, which submits the form and leaves only when the save succeeds. A field the application controls and a field that writes its value to a hidden input count as edits too. A save makes the form clean once the promise onSubmit returned resolves without errors; what was edited while it ran is still unsaved. A navigation the application starts in code is left to its router: hand the router’s blocker to guardUnsaved, and the router’s own navigations open the same dialog.',
    snippet: defineSnippet({
      id: 'form-react-leave',
      language: 'tsx',
      label: 'Guarded by itself, or through a router’s blocker',
      source: `<Form guardUnsaved onSubmit={save}>
  …
</Form>;

// React Router
const [dirty, setDirty] = useState(false);
const blocker = useBlocker(dirty);

<Form guardUnsaved={blocker} onDirtyChange={setDirty} onSubmit={save}>
  …
</Form>;`,
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears, and where focus goes',
    note: 'Tab into the form, submit it empty, and follow what happens: the region announces itself, takes focus, and each link moves focus to the control it names without changing the address bar. Every message in the summary is the same string the field shows.',
    snippet: defineSnippet({
      id: 'form-react-accessibility',
      language: 'tsx',
      label: 'One map, two places it is shown',
      source: `<Form errors={{ email: 'The address must contain an at sign' }}>
  <Field invalid>
    <FieldLabel>Email</FieldLabel>
    <TextField name="email" />
    <FieldError>The address must contain an at sign</FieldError>
  </Field>
</Form>;`,
    }),
  },
];

const events: EventRow[] = [
  {
    name: 'onErrorsChange',
    payload: '(errors: FormErrors, request: ChangeRequest<FormErrors>)',
    when: 'Before the error map moves. The request carries the new map, the map it replaces, the reason — "submit" for validation running, "keyboard" for a field changing and dropping its own error, "clear" for a reset, "programmatic" for validate() — the originating event, and cancel(). A request for the map the family already holds is not emitted.',
  },
  {
    name: 'onDirtyChange',
    payload: '(dirty: boolean) => void',
    when: 'When the form turns from untouched to edited, and back after a reset. A router’s blocker reads it to decide whether to block.',
  },
  {
    name: 'onSubmit',
    payload: '(values, request) => void | FormErrorInput | Promise<void | FormErrorInput>',
    when: 'When the form submits and nothing is wrong with it. The values are read from FormData in document order. Returning an error map publishes those errors and moves focus; returning a promise holds the form in its busy state until it settles. The button that submits shows the wait with its own loading, which the form does not set.',
  },
];

export const REACT_FORM_DOCS = {
  form: {
    imports,
    anatomy,
    scenes,
    events,
    api: apiRows([
      [
        'errors',
        'Record<string, string | string[]>',
        '—',
        'Form',
        'Present means the consumer owns the error map, for the life of the component. Keyed by the name attribute of the control each error is about, which is the key the platform already uses and the key a server already sends.',
      ],
      [
        'defaultErrors',
        'Record<string, string | string[]>',
        '—',
        'Form',
        'The errors an uncontrolled form starts from, read once — a page rendered on the server with a failed submission already in it.',
      ],
      [
        'validate',
        "'submit' | 'blur' | 'change' | 'none'",
        'submit',
        'Form, FormDefaultsProvider',
        'When the form checks its controls. submit checks at submit and drops a control’s error when that control is edited. blur checks the control that lost focus. change checks the whole form on every edit after the first submit. none checks nothing and publishes only the errors passed to the form.',
      ],
      [
        'errorFocus',
        "'summary' | 'control' | 'none'",
        'summary',
        'Form, FormDefaultsProvider',
        'Where focus goes after a failed submit. summary moves focus to the error summary; control moves focus to the first control in error and suits a form of one field; none moves focus nowhere.',
      ],
      [
        'summary',
        "'auto' | 'none'",
        'auto',
        'Form, FormDefaultsProvider',
        'Whether the family renders the summary as its first child. none leaves it to the consumer, who places <FormSummary /> wherever the page needs it.',
      ],
      [
        'summaryTitle',
        'ReactNode',
        '—',
        'Form',
        'The summary’s heading as content of the page’s own, replacing the summaryTitle message.',
      ],
      [
        'messages',
        'Partial<FormMessages>',
        '—',
        'Form',
        'Words laid over the language in force: the summary’s heading (summaryTitle).',
      ],
      [
        'summaryDescription',
        'ReactNode',
        '—',
        'Form, FormDefaultsProvider',
        'A sentence under the heading, for a form whose failure needs more than a list.',
      ],
      [
        'align',
        "'end' | 'start' | 'between' | 'stretch'",
        'end',
        'Form, FormActions, FormDefaultsProvider',
        'How the action row is arranged above the reflow. Every alignment becomes one column of full-width actions below 360 container pixels.',
      ],
      [
        'nativeValidation',
        'boolean',
        'false',
        'Form, FormDefaultsProvider',
        'Lets the browser draw its own validation bubble. Off by default, because the field around each control already draws the message — and constraint validation still runs either way.',
      ],
      [
        'guardUnsaved',
        'boolean | FormLeaveBlocker',
        'false',
        'Form',
        'Asks before the reader leaves while anything in the form has been edited since it was drawn or last saved: the browser’s prompt on closing the tab, and a dialog listing the changes for a link or the back button. The form is saved when the promise onSubmit returned resolves without errors. A router’s blocker (useBlocker of React Router or TanStack Router) hands the router’s navigations to the same dialog. Off by default: a page that refuses to close after one character is a trap.',
      ],
      [
        'loading',
        'boolean',
        'false',
        'Form',
        'Marks the form busy for work the family did not start. It is merged with the family’s own submission, so either one writes data-loading and aria-busy.',
      ],
      [
        'disabled',
        'boolean',
        '—',
        'Form',
        'Writes data-disabled on the root. It does not disable the controls: a fieldset does that, and it does it natively.',
      ],
    ]),
    composition: apiRows([
      [
        'ref',
        'Ref<HTMLFormElement>',
        '—',
        'Form',
        'Reaches the element. requestSubmit(), reset(), checkValidity() and FormData are the element’s own, so nothing is invented for what the platform already ships.',
      ],
      [
        'handle',
        'Ref<FormHandle>',
        '—',
        'Form',
        'validate(), submit(), reset() and focusFirstError() — the four actions a consumer cannot express by passing a value.',
      ],
      [
        'FormSummary',
        'HTMLAttributes<HTMLElement>',
        '—',
        'inside a Form',
        'The summary, placed by the consumer under summary="none". It renders nothing while nothing is wrong.',
      ],
      [
        'FormActions',
        '{ align } & HTMLAttributes<HTMLElement>',
        '—',
        'inside a Form',
        'The action row, with its own alignment when the form’s is not the one this row wants.',
      ],
      [
        'useFormState()',
        '() => FormContextValue | undefined',
        '—',
        'inside a Form',
        'The errors, their document order, whether a submit is in flight and whether the form has been submitted. It is what a submit button reads to disable itself.',
      ],
      [
        'FormDefaultsProvider',
        '{ validate, errorFocus, summary, summaryDescription, align, nativeValidation }',
        '—',
        'a subtree',
        'The settings an application decides once: validate, errorFocus, summary, summaryDescription, align and nativeValidation. The summary’s heading comes from the language in force (SlottedProvider).',
      ],
    ]),
    accessibility: [
      'There is no APG pattern for a form. The guidance followed is WCAG 2.2 SC 3.3.1 Error Identification, the GOV.UK error summary component, and the HTML form element itself; each decides something the family does, and the contract names all three.',
      'The summary answers the four things GOV.UK states a summary must do: keyboard focus moves to it, it carries the heading “There is a problem”, it links to each of the answers that have validation errors, and its messages are worded the same as the ones beside the inputs. The last one is free here — one map feeds the summary and the field, so the two cannot drift.',
      'The region is role="alert" with tabindex="-1" and is labelled by its own heading, so it announces when it appears and can be reached afterwards. A link inside it moves focus to the control rather than following the fragment: a page that never navigated should not gain a history entry or write a control’s identifier into the address bar.',
      'novalidate is written by default. The browser would otherwise draw its own bubble beside a control whose error the field is already showing, and the two would say the same thing twice in two places. Constraint validation still runs: checkValidity() is called explicitly, and validationMessage is the platform’s own string, localized by the operating system in a way no library can better.',
      'An error naming a control the form does not hold keeps its place in the list and loses its link. A server may answer about a field the page no longer renders, and a message a reader cannot reach is still a message they have to be given.',
      'A submit while one is pending is refused, and aria-busy says so; the button that submits says it to the eye, with its own loading. The form does not dim or disable itself while it saves: what a reader is waiting on is the values, and a form that hid them would take away the only thing they can check.',
    ],
    snippets: [
      defineSnippet({
        id: 'form-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source: `<form data-ui="form" data-part="root" data-invalid noValidate>
  <div data-part="summary" role="alert" tabIndex={-1} aria-labelledby="summary-title">
    <h2 data-part="summary-title" id="summary-title">
      There is a problem
    </h2>
    <ul data-part="summary-list">
      <li>
        <a data-part="summary-item" href="#email">
          The address must contain an at sign
        </a>
      </li>
      <li>
        <span data-part="summary-item">The coupon provided has expired</span>
      </li>
    </ul>
  </div>
  <div data-part="actions" data-align="end" />
</form>;`,
      }),
      defineSnippet({
        id: 'form-theming',
        language: 'css',
        label: 'Retuning the family for an application',
        source: `[data-ui='form'] {
  --slotted-form-summary-background: var(--slotted-tone-warning-surface);
  --slotted-form-summary-border-color: var(--slotted-tone-warning-border);
  --slotted-form-summary-color: var(--slotted-tone-warning-text);
  --slotted-form-summary-radius: var(--slotted-radius-lg);
}`,
      }),
    ],
  },
} as const;
