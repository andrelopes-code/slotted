import sessionTimeoutTokens from '@slotted/styles/session-timeout/tokens.json';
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

const SESSION_TIMEOUT_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-session-timeout-tone': 'The color of the lit ticks. Absent, the accent tone.',
  '--slotted-session-timeout-warning': 'The color of the lit ticks in the warning tone.',
  '--slotted-session-timeout-danger': 'The color of the lit ticks in the last seconds.',
  '--slotted-session-timeout-dial-size': 'The side of the dial, a whole number of pixels.',
  '--slotted-session-timeout-value-size': 'The size of the digits inside the dial.',
  '--slotted-session-timeout-loading-opacity': 'The opacity of the dial while a renewal runs.',
  '--slotted-session-timeout-error-color': 'The color of the error line.',
};

export const ANGULAR_SESSION_TIMEOUT_TOKENS = (sessionTimeoutTokens as readonly string[]).map(
  (name) => ({
    name,
    purpose: SESSION_TIMEOUT_TOKEN_PURPOSES[name] ?? 'Theme-owned Session timeout decision',
  }),
);

const imports: ReferenceImport = {
  source: "import { SlSessionTimeout, SlSessionWatch } from '@slotted/angular/session-timeout';",
  selector: 'sl-session-timeout',
  exportAs: 'slSessionTimeout',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div',
    required: false,
    purpose:
      'The default block in the dialog body: data-ui="session-timeout", and data-loading while a renewal runs. A composition of its own leaves it out.',
  },
  {
    part: 'dial',
    element: 'span',
    required: false,
    purpose:
      'Sixty second-ticks around the digits of the timer, lit for the share of the warning left, hidden from assistive technology.',
  },
  {
    part: 'caption',
    element: 'span',
    required: false,
    purpose: 'The word under the digits of the dial.',
  },
  {
    part: 'error',
    element: 'span',
    required: false,
    purpose: 'A line with the alert role, always present, that speaks when a renewal fails.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'Sign in and leave the page alone: the warning opens after 10 seconds and lasts 20.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-playground',
      language: 'angular',
      label: 'Playground',
      source:
        '<sl-session-timeout\n  [idleTimeout]="10000"\n  channel="northwind-session"\n  [warningDuration]="20000"\n  (expire)="signOut($event)"\n></sl-session-timeout>',
    }),
  },
  {
    id: 'idle',
    title: 'After inactivity',
    note: 'Activity before the warning starts the idle time again; activity during the warning does not dismiss it.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-idle',
      language: 'angular',
      label: 'After inactivity',
      source:
        '<sl-session-timeout\n  [idleTimeout]="15 * minute"\n  channel="northwind-session"\n  (expire)="signOut($event)"\n></sl-session-timeout>',
    }),
  },
  {
    id: 'deadline',
    title: 'A server deadline',
    note: 'expiresAt caps the session whatever the activity; the renewal returns the new deadline.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-deadline',
      language: 'angular',
      label: 'A server deadline',
      source:
        '<sl-session-timeout\n  [idleTimeout]="15 * minute"\n  channel="northwind-session"\n  [expiresAt]="token().expiresAt"\n  [extendSession]="refreshToken"\n></sl-session-timeout>',
    }),
  },
  {
    id: 'renew',
    title: 'A renewal that fails',
    note: 'Stay signed in loads while the renewal runs; a rejection keeps the warning and fills the error line, which takes no new room.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-renew',
      language: 'angular',
      label: 'A renewal that fails',
      source:
        '<sl-session-timeout\n  [idleTimeout]="15 * minute"\n  channel="northwind-session"\n  [extendSession]="renewSession"\n></sl-session-timeout>',
    }),
  },
  {
    id: 'tabs',
    title: 'Across tabs',
    note: 'The tabs of one application share the channel it names: activity in one counts in all, and signing out in one ends all. A null channel keeps the session to one tab.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-tabs',
      language: 'angular',
      label: 'Across tabs',
      source:
        '<sl-session-timeout [idleTimeout]="15 * minute" channel="northwind-session"></sl-session-timeout>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the words',
    note: 'Every word comes from the catalog of the locale in force; messages lays words over it.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-locale',
      language: 'ts',
      label: 'The locale writes the words',
      source: "providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })];",
    }),
  },
  {
    id: 'custom',
    title: 'An own look',
    note: 'slSessionWatch on an alert dialog of the application opens it for the warning and answers its buttons; the parts read the session from it.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-custom',
      language: 'angular',
      label: 'An own look',
      source:
        '<sl-alert-dialog\n  slSessionWatch\n  #session="slSessionWatch"\n  [idleTimeout]="15 * minute"\n  channel="northwind-session"\n>\n  <header slDialogHeader>\n    <h2 slSessionTimeoutTitle>Still working on the March close?</h2>\n    <p slSessionTimeoutDescription></p>\n  </header>\n  <div slDialogBody>\n    <sl-session-timeout-timer figure="ring"></sl-session-timeout-timer>\n    <span slSessionTimeoutError></span>\n  </div>\n  <footer slDialogFooter>\n    <button slButton slAlertDialogCancel [loading]="session.extending()">Keep working</button>\n  </footer>\n</sl-alert-dialog>',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'An alert dialog named by its title and described by its description, with the focus on Stay signed in. The time left is said every 30 seconds, and a warning lasts at least 20 seconds.',
    snippet: defineSnippet({
      id: 'session-timeout-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source:
        '<sl-session-timeout\n  [idleTimeout]="15 * minute"\n  channel="northwind-session"\n  [warningDuration]="minute"\n></sl-session-timeout>',
    }),
  },
];

export const ANGULAR_SESSION_TIMEOUT_DOCS = {
  sessionTimeout: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'idleTimeout',
        'number',
        '—',
        'sl-session-timeout',
        'Milliseconds without activity before the warning opens.',
      ],
      [
        'warningDuration',
        'number',
        '60000',
        'sl-session-timeout',
        'Milliseconds the warning lasts before the session ends; never less than 20 seconds.',
      ],
      [
        'expiresAt',
        'Date | number | string | null',
        '—',
        'sl-session-timeout',
        'The server’s own end of the session; the warning opens ahead of it whatever the activity.',
      ],
      [
        'channel',
        'string | null',
        '—',
        'sl-session-timeout',
        'Required. The channel the tabs of the application share the session on, named by the application; null keeps the session to this tab.',
      ],
      [
        'extendSession',
        '() => Promise<SessionExtendResult> | SessionExtendResult',
        '—',
        'sl-session-timeout',
        'Renews the session on the server. A returned instant is the new deadline; a rejection keeps the warning and shows the error.',
      ],
      [
        'warnAt',
        'number',
        '—',
        'sl-session-timeout',
        'Milliseconds before the end at which the timer turns to the warning tone. Absent, 30% of the warning and at least 15 seconds.',
      ],
      [
        'dangerAt',
        'number',
        '10000',
        'sl-session-timeout',
        'Milliseconds before the end at which the timer turns to the danger tone.',
      ],
      [
        'format',
        "'digital' | 'words'",
        'digital',
        'sl-session-timeout',
        'How the timer writes the time left.',
      ],
      [
        'messages',
        'PartialMessages<SessionTimeoutMessages>',
        '—',
        'sl-session-timeout',
        'Words laid over the catalog of the locale in force.',
      ],
    ]),
    events: [
      {
        name: 'expire',
        payload: 'SessionEndReason',
        when: 'Once, when the session ends: timeout, signOut, or elsewhere when another tab ended it.',
      },
    ] satisfies EventRow[],
    composition: apiRows([
      [
        '[slSessionWatch]',
        'directive',
        '—',
        'Directive',
        'The session alone, through #session="slSessionWatch": snapshot(), phase(), extending(), failed(), t(), extend(), signOut(). On a sl-alert-dialog it opens the dialog for the warning and answers its buttons.',
      ],
      [
        'sl-session-timeout-timer',
        'component',
        '—',
        'Part',
        'The timer of the warning with its tones; figure draws the dial, the ring or nothing beside the digits.',
      ],
      [
        'span[slSessionTimeoutDial]',
        'component',
        '—',
        'Part',
        'The sixty ticks and the caption, inside a timer.',
      ],
      [
        '[slSessionTimeoutTitle]',
        'component',
        '—',
        'Part',
        'The dialog’s title, with the catalog’s words unless given content.',
      ],
      [
        '[slSessionTimeoutDescription]',
        'component',
        '—',
        'Part',
        'The dialog’s description, with the catalog’s words unless given content.',
      ],
      [
        '[slSessionTimeoutError]',
        'component',
        '—',
        'Part',
        'The reserved line that speaks when a renewal fails.',
      ],
      [
        'slAlertDialogCancel, slAlertDialogAction',
        'directives',
        '—',
        'Dialog',
        'The two answers: Cancel renews the session, Action signs out; bind [loading] and [disabled] to session.extending().',
      ],
    ]),
    accessibility: [
      'The warning is an alert dialog: named by its title, described by its description, modal, and closed only by its two buttons or Escape.',
      'The focus goes to Stay signed in, the safe answer; Escape answers the same way.',
      'A warning lasts at least 20 seconds, the time WCAG 2.2.1 asks for, whatever warningDuration says.',
      'The time left is said politely every 30 seconds of the warning, in words: "Signing out in 30 sec". The digits are not read every second.',
      'A failed renewal is said through the alert role of the error line, and the dialog keeps its size.',
      'The dial is decorative; the timer inside it is what a reader hears.',
      'The hook and the session directive say the time left too, so a warning of the application’s own look stays audible.',
    ],
    snippets: [
      defineSnippet({
        id: 'session-timeout-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="session-timeout" data-part="root">\n  <span data-ui="timer" role="timer" aria-label="Time until sign-out" data-tone="warning">\n    <span data-part="dial" aria-hidden="true">\n      <svg viewBox="0 0 144 144">…</svg>\n      <span data-part="caption">Remaining</span>\n    </span>\n    <span data-part="value">00:12</span>\n  </span>\n  <h2 data-part="title">Your session is about to end</h2>\n  <p data-part="description">You have been inactive. For your security, you will be signed out.</p>\n  <span data-part="error" role="alert"></span>\n</div>',
      }),
      defineSnippet({
        id: 'session-timeout-theming',
        language: 'css',
        label: 'Retuning the warning for an application',
        source:
          "[data-ui='session-timeout'] {\n  --slotted-session-timeout-tone: oklch(0.55 0.17 160);\n  --slotted-session-timeout-dial-size: 160px;\n}",
      }),
    ],
  },
} as const;
