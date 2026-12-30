import sensitiveTokens from '@slotted/styles/sensitive/tokens.json';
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

const SENSITIVE_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-sensitive-ink': 'The base ink of every cell. Absent, the text color at 20%.',
  '--slotted-sensitive-spot': 'The ink added to a deepened cell. Absent, the text color at 8%.',
  '--slotted-sensitive-spot-hover':
    'The ink added to a deepened cell while the mask is pointed at.',
  '--slotted-sensitive-offset':
    'The column the mosaic starts at, set from the label by the component.',
  '--slotted-sensitive-radius': 'The rounding of the mosaic’s outer corners.',
  '--slotted-sensitive-ring-offset': 'The gap between the mosaic and the focus ring.',
};

export const ANGULAR_SENSITIVE_TOKENS = (sensitiveTokens as readonly string[]).map((name) => ({
  name,
  purpose: SENSITIVE_TOKEN_PURPOSES[name] ?? 'Theme-owned Sensitive decision',
}));

const imports: ReferenceImport = {
  source:
    "import { SlSensitive, provideSensitiveDefaults, provideSensitivePrivacy } from '@slotted/angular/sensitive';",
  selector: 'span[slSensitive]',
  exportAs: 'slSensitive',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'span',
    required: true,
    purpose:
      'The value and its mask. It carries data-ui="sensitive", data-reveal and, while shown, data-revealed.',
  },
  {
    part: 'value',
    element: 'span',
    required: true,
    purpose: 'The value. It keeps its box while hidden, and is neither painted, selected nor read.',
  },
  {
    part: 'mask',
    element: 'button',
    required: true,
    purpose:
      'The mosaic over the value, and the toggle that reveals it; a span hidden from assistive technology under reveal="none".',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'One value under its mosaic, driven by the controls below the canvas. Press the mosaic to reveal the value in place.',
    snippet: defineSnippet({
      id: 'sensitive-angular-playground',
      language: 'angular',
      label: 'Playground',
      source: '<span slSensitive label="balance">$48,213.07</span>',
    }),
  },
  {
    id: 'balance',
    title: 'A balance on a card',
    note: 'The mosaic takes the size of the figure it covers, so the card keeps its height and the figure its place when revealed.',
    snippet: defineSnippet({
      id: 'sensitive-angular-balance',
      language: 'angular',
      label: 'A balance on a card',
      source:
        '<span slSensitive label="available balance">\n  <data slAmount [value]="48213.07" currency="USD"></data>\n</span>',
    }),
  },
  {
    id: 'partial',
    title: 'Covering part of a value',
    note: 'Only the part that identifies the record is covered: the last four digits of a card and the prefix of a key stay readable.',
    snippet: defineSnippet({
      id: 'sensitive-angular-partial',
      language: 'angular',
      label: 'Covering part of a value',
      source: '<p slText><span slSensitive label="card number">4242 4242 4242</span> 4242</p>',
    }),
  },
  {
    id: 'table',
    title: 'A column of values',
    note: 'Each value starts the mosaic at a column taken from its label, so the rows of a column do not repeat one pattern.',
    snippet: defineSnippet({
      id: 'sensitive-angular-table',
      language: 'angular',
      label: 'A column of values',
      source: '<span slSensitive [label]="\'IBAN of \' + supplier.name">{{ supplier.iban }}</span>',
    }),
  },
  {
    id: 'privacy',
    title: 'One switch for every value',
    note: 'The privacy provider holds the mode; a change of mode resets every value inside to it. Keeping the choice between visits is the application’s.',
    snippet: defineSnippet({
      id: 'sensitive-angular-privacy',
      language: 'ts',
      label: 'One switch for every value',
      source: 'providers: [provideSensitivePrivacy({ hidden })];',
    }),
  },
  {
    id: 'hold',
    title: 'Shown while held',
    note: 'reveal="hold" reveals from the press to the release, by pointer or by Space and Enter; the pointer is captured, so a drift off the value does not end the press.',
    snippet: defineSnippet({
      id: 'sensitive-angular-hold',
      language: 'angular',
      label: 'Shown while held',
      source: '<span slSensitive label="alarm code" reveal="hold">4471-09</span>',
    }),
  },
  {
    id: 'timeout',
    title: 'Hidden again after a while',
    note: 'hideAfter hides a revealed value again after the milliseconds it states, and reports the request with the reason timeout.',
    snippet: defineSnippet({
      id: 'sensitive-angular-timeout',
      language: 'angular',
      label: 'Hidden again after a while',
      source: '<span slSensitive label="gate PIN" [hideAfter]="5000">902114</span>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale names the mask',
    note: 'The name of the mask comes from the catalog of the locale in force: Show balance in English, Mostrar saldo in Portuguese.',
    snippet: defineSnippet({
      id: 'sensitive-angular-locale',
      language: 'ts',
      label: 'The locale names the mask',
      source: "providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })];",
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The defaults provider states the reveal and hideAfter once; a value that states its own still wins, and every native attribute reaches the span.',
    snippet: defineSnippet({
      id: 'sensitive-angular-composition',
      language: 'ts',
      label: 'Composition and escape hatches',
      source: 'providers: [provideSensitiveDefaults({ hideAfter: 10_000 })];',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The mask is a toggle button named for the value, pressed while it is shown; the hidden value is left out of the accessibility tree. Under reveal="none" nothing is announced.',
    snippet: defineSnippet({
      id: 'sensitive-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source: '<span slSensitive label="balance">$48,213.07</span>',
    }),
  },
];

export const ANGULAR_SENSITIVE_DOCS = {
  sensitive: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'label',
        'string',
        '—',
        'slSensitive',
        'What the value is, for the mask’s name: Show balance.',
      ],
      [
        'revealed',
        'boolean',
        '—',
        'slSensitive',
        'Whether the value is shown. Passing it makes the state controlled.',
      ],
      [
        'defaultRevealed',
        'boolean',
        'false',
        'slSensitive',
        'Whether the value starts shown. Absent, the privacy mode decides.',
      ],
      [
        'reveal',
        "'toggle' | 'hold' | 'none'",
        'toggle',
        'slSensitive',
        'toggle reveals on a press and hides on the next; hold reveals while held; none leaves it to the application.',
      ],
      [
        'hideAfter',
        'number | null',
        'null',
        'slSensitive',
        'Milliseconds after which a revealed value hides again; null never.',
      ],
      [
        'messages',
        'PartialMessages<SensitiveMessages>',
        '—',
        'slSensitive',
        'Words laid over the catalog of the locale in force.',
      ],
    ]),
    events: [
      {
        name: 'revealedChange',
        payload: 'boolean',
        when: 'Whether the value shows now. Emitted after the request, unless a listener cancelled it. [(revealed)] binds to it.',
      },
      {
        name: 'revealedChangeRequest',
        payload: 'ChangeRequest<boolean>',
        when: 'Before the value is shown or hidden. $event.value is the new state and $event.reason is pointer, keyboard or timeout; $event.cancel() refuses the change. Under a bound revealed input the value changes only when the application writes it.',
      },
    ] satisfies EventRow[],
    composition: apiRows([
      [
        'provideSensitiveDefaults',
        '(defaults: Partial<SensitiveDefaults>) => Provider',
        '—',
        'Provider',
        'Sets reveal and hideAfter once; an explicit input still wins.',
      ],
      [
        'provideSensitivePrivacy',
        '(options?: { hidden?: WritableSignal<boolean> }) => Provider',
        '—',
        'Provider',
        'Holds the privacy mode; a change of mode resets every value below.',
      ],
      [
        'injectSensitivePrivacy',
        '() => SensitivePrivacy',
        '—',
        'Function',
        'Reads the mode and sets it, for a switch.',
      ],
      [
        'span[slSensitive]',
        'selector',
        '—',
        'slSensitive',
        'The component is written on the page’s own span; the projected content is the value.',
      ],
    ]),
    accessibility: [
      'The mask is a native button named "Show" and the label, with aria-pressed saying whether the value is shown.',
      'While hidden, the value is laid out and not painted: it is hidden from assistive technology and left out of a selection and a copy.',
      'The value stays in the document while hidden; it guards against a reader’s neighbour, not against a reader of the source.',
      'reveal="hold" answers Space and Enter from the press to the release, as it answers the pointer.',
      'Under reveal="none" the mosaic is hidden from assistive technology; the application provides the control and its name.',
    ],
    snippets: [
      defineSnippet({
        id: 'sensitive-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<span\n  data-ui="sensitive"\n  data-part="root"\n  data-reveal="toggle"\n  style="--slotted-sensitive-offset: 3"\n>\n  <span data-part="value" aria-hidden="true">$48,213.07</span>\n  <button type="button" data-part="mask" aria-label="Show balance" aria-pressed="false"></button>\n</span>',
      }),
      defineSnippet({
        id: 'sensitive-theming',
        language: 'css',
        label: 'Retuning Sensitive for an application',
        source:
          "[data-ui='sensitive'] {\n  --slotted-sensitive-ink: color-mix(in oklab, currentcolor 28%, transparent);\n  --slotted-sensitive-radius: 0.1em;\n}",
      }),
    ],
  },
} as const;
