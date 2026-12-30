import sessionTimeoutTokens from '@slotted/styles/session-timeout/tokens.json';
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

const SESSION_TIMEOUT_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-session-timeout-tone': 'The color of the lit ticks. Absent, the accent tone.',
  '--slotted-session-timeout-warning': 'The color of the lit ticks in the warning tone.',
  '--slotted-session-timeout-danger': 'The color of the lit ticks in the last seconds.',
  '--slotted-session-timeout-dial-size': 'The side of the dial, a whole number of pixels.',
  '--slotted-session-timeout-value-size': 'The size of the digits inside the dial.',
  '--slotted-session-timeout-loading-opacity': 'The opacity of the dial while a renewal runs.',
  '--slotted-session-timeout-error-color': 'The color of the error line.',
};

export const REACT_SESSION_TIMEOUT_TOKENS = (sessionTimeoutTokens as readonly string[]).map(
  (name) => ({
    name,
    purpose: SESSION_TIMEOUT_TOKEN_PURPOSES[name] ?? 'Theme-owned Session timeout decision',
  }),
);

const imports: ReferenceImport = {
  source:
    "import { SessionTimeout, SessionTimeoutStay, useSessionTimeout } from '@slotted/react/session-timeout';",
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
      id: 'session-timeout-react-playground',
      language: 'tsx',
      label: 'Playground',
      source:
        '<SessionTimeout\n  idleTimeout={10_000}\n  channel="northwind-session"\n  warningDuration={20_000}\n  onExpire={signOut}\n/>;',
    }),
  },
  {
    id: 'idle',
    title: 'After inactivity',
    note: 'Activity before the warning starts the idle time again; activity during the warning does not dismiss it.',
    snippet: defineSnippet({
      id: 'session-timeout-react-idle',
      language: 'tsx',
      label: 'After inactivity',
      source:
        '<SessionTimeout idleTimeout={15 * MINUTE} channel="northwind-session" onExpire={signOut} />;',
    }),
  },
  {
    id: 'deadline',
    title: 'A server deadline',
    note: 'expiresAt caps the session whatever the activity; the renewal returns the new deadline.',
    snippet: defineSnippet({
      id: 'session-timeout-react-deadline',
      language: 'tsx',
      label: 'A server deadline',
      source:
        '<SessionTimeout\n  idleTimeout={15 * MINUTE}\n  channel="northwind-session"\n  expiresAt={token.expiresAt}\n  onExtend={refreshToken}\n/>;',
    }),
  },
  {
    id: 'renew',
    title: 'A renewal that fails',
    note: 'Stay signed in loads while the renewal runs; a rejection keeps the warning and fills the error line, which takes no new room.',
    snippet: defineSnippet({
      id: 'session-timeout-react-renew',
      language: 'tsx',
      label: 'A renewal that fails',
      source:
        '<SessionTimeout idleTimeout={15 * MINUTE} channel="northwind-session" onExtend={renewSession} />;',
    }),
  },
  {
    id: 'tabs',
    title: 'Across tabs',
    note: 'The tabs of one application share the channel it names: activity in one counts in all, and signing out in one ends all. A null channel keeps the session to one tab.',
    snippet: defineSnippet({
      id: 'session-timeout-react-tabs',
      language: 'tsx',
      label: 'Across tabs',
      source: '<SessionTimeout idleTimeout={15 * MINUTE} channel="northwind-session" />;',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the words',
    note: 'Every word comes from the catalog of the locale in force; messages lays words over it.',
    snippet: defineSnippet({
      id: 'session-timeout-react-locale',
      language: 'tsx',
      label: 'The locale writes the words',
      source:
        '<SlottedProvider locale="pt-BR" catalogs={{ \'pt-BR\': PT_BR }}>\n  <SessionTimeout idleTimeout={15 * MINUTE} channel="northwind-session" />\n</SlottedProvider>;',
    }),
  },
  {
    id: 'custom',
    title: 'An own look',
    note: 'Children replace the default content: the parts, the dialog’s own parts and any markup of the application compose the warning.',
    snippet: defineSnippet({
      id: 'session-timeout-react-custom',
      language: 'tsx',
      label: 'An own look',
      source:
        '<SessionTimeout idleTimeout={15 * MINUTE} channel="northwind-session" onExtend={renew}>\n  <DialogHeader>\n    <SessionTimeoutTitle>Still working on the March close?</SessionTimeoutTitle>\n    <SessionTimeoutDescription />\n  </DialogHeader>\n  <DialogBody>\n    <SessionTimeoutTimer>\n      <TimerRing />\n    </SessionTimeoutTimer>\n    <SessionTimeoutError />\n  </DialogBody>\n  <DialogFooter>\n    <SessionTimeoutSignOut variant="ghost">Sign out now</SessionTimeoutSignOut>\n    <SessionTimeoutStay>Keep working</SessionTimeoutStay>\n  </DialogFooter>\n</SessionTimeout>;',
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'An alert dialog named by its title and described by its description, with the focus on Stay signed in. The time left is said every 30 seconds, and a warning lasts at least 20 seconds.',
    snippet: defineSnippet({
      id: 'session-timeout-react-accessibility',
      language: 'tsx',
      label: 'What a reader hears',
      source:
        '<SessionTimeout idleTimeout={15 * MINUTE} channel="northwind-session" warningDuration={MINUTE} />;',
    }),
  },
];

export const REACT_SESSION_TIMEOUT_DOCS = {
  sessionTimeout: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'idleTimeout',
        'number',
        '—',
        'SessionTimeout',
        'Milliseconds without activity before the warning opens.',
      ],
      [
        'warningDuration',
        'number',
        '60000',
        'SessionTimeout',
        'Milliseconds the warning lasts before the session ends; never less than 20 seconds.',
      ],
      [
        'expiresAt',
        'Date | number | string | null',
        '—',
        'SessionTimeout',
        'The server’s own end of the session; the warning opens ahead of it whatever the activity.',
      ],
      [
        'channel',
        'string | null',
        '—',
        'SessionTimeout',
        'Required. The channel the tabs of the application share the session on, named by the application; null keeps the session to this tab.',
      ],
      [
        'onExtend',
        '() => Promise<SessionExtendResult> | SessionExtendResult',
        '—',
        'SessionTimeout',
        'Renews the session on the server. A returned instant is the new deadline; a rejection keeps the warning and shows the error.',
      ],
      [
        'onExpire',
        '(reason: SessionEndReason) => void',
        '—',
        'SessionTimeout',
        'Called once when the session ends: timeout, signOut, or elsewhere when another tab ended it.',
      ],
      [
        'warnAt',
        'number',
        '—',
        'SessionTimeout',
        'Milliseconds before the end at which the timer turns to the warning tone. Absent, 30% of the warning and at least 15 seconds.',
      ],
      [
        'dangerAt',
        'number',
        '10000',
        'SessionTimeout',
        'Milliseconds before the end at which the timer turns to the danger tone.',
      ],
      [
        'format',
        "'digital' | 'words'",
        'digital',
        'SessionTimeout',
        'How the timer writes the time left.',
      ],
      [
        'messages',
        'PartialMessages<SessionTimeoutMessages>',
        '—',
        'SessionTimeout',
        'Words laid over the catalog of the locale in force.',
      ],
      [
        'children',
        'ReactNode',
        '—',
        'SessionTimeout',
        'The content of the alert dialog in place of the default dial, words and actions.',
      ],
    ]),
    composition: apiRows([
      [
        'SessionTimeoutTimer',
        '{ children?: ReactNode }',
        '—',
        'Part',
        'The timer of the warning with its tones; the dial beside the digits unless given other children, null for the digits alone.',
      ],
      [
        'SessionTimeoutDial',
        '{ caption?: string }',
        '—',
        'Part',
        'The sixty ticks and the caption, inside a timer.',
      ],
      [
        'SessionTimeoutTitle',
        'DialogTitle props',
        '—',
        'Part',
        'The dialog’s title, with the catalog’s words unless given children.',
      ],
      [
        'SessionTimeoutDescription',
        'DialogDescription props',
        '—',
        'Part',
        'The dialog’s description, with the catalog’s words unless given children.',
      ],
      [
        'SessionTimeoutError',
        '{ children?: ReactNode }',
        '—',
        'Part',
        'The reserved line that speaks when a renewal fails.',
      ],
      [
        'SessionTimeoutStay',
        'Button props',
        '—',
        'Part',
        'Renews the session; holds the focus and loads while the renewal runs.',
      ],
      [
        'SessionTimeoutSignOut',
        'Button props',
        '—',
        'Part',
        'Ends the session in every tab; disabled while a renewal runs.',
      ],
      [
        'useSessionTimeoutContext',
        '() => SessionTimeoutContextValue',
        '—',
        'Hook',
        'The session, its words and the timer’s settings, for markup of the application inside SessionTimeout.',
      ],
      [
        'useSessionTimeout',
        '(options) => SessionTimeoutState',
        '—',
        'Hook',
        'The session alone, for a warning drawn without the dialog: phase, endsAt, warnsAt, extending, failed, extend() and signOut().',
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
        id: 'session-timeout-react-anatomy',
        language: 'tsx',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<div data-ui="session-timeout" data-part="root">\n  <span data-ui="timer" role="timer" aria-label="Time until sign-out" data-tone="warning">\n    <span data-part="dial" aria-hidden="true">\n      <svg viewBox="0 0 144 144">…</svg>\n      <span data-part="caption">Remaining</span>\n    </span>\n    <span data-part="value">00:12</span>\n  </span>\n  <h2 data-part="title">Your session is about to end</h2>\n  <p data-part="description">You have been inactive. For your security, you will be signed out.</p>\n  <span data-part="error" role="alert"></span>\n</div>;',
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
