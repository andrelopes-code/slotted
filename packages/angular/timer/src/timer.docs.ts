import timerTokens from '@slotted/styles/timer/tokens.json';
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

const TIMER_TOKEN_PURPOSES: Record<string, string> = {
  '--slotted-timer-color': 'The color of the value. Absent, the text color around it.',
  '--slotted-timer-warning': 'The color at the warning threshold. Absent, the warning text tone.',
  '--slotted-timer-danger':
    'The color at the danger threshold and past a deadline. Absent, the danger text tone.',
  '--slotted-timer-gap': 'The space between the ring and the value.',
  '--slotted-timer-ring-size': 'The diameter of the ring. Absent, the font size.',
  '--slotted-timer-ring-stroke': 'The stroke of the ring, in its viewBox units.',
  '--slotted-timer-paused-period': 'How long a paused value takes to fade out and back.',
  '--slotted-timer-paused-opacity': 'The opacity a paused value fades to.',
};

export const ANGULAR_TIMER_TOKENS = (timerTokens as readonly string[]).map((name) => ({
  name,
  purpose: TIMER_TOKEN_PURPOSES[name] ?? 'Theme-owned Timer decision',
}));

const imports: ReferenceImport = {
  source: "import { SlTimer, SlTimerRing, provideTimerDefaults } from '@slotted/angular/timer';",
  selector: 'span[slTimer]',
  exportAs: 'slTimer',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'span',
    required: true,
    purpose:
      'The timer. It carries data-ui="timer", role="timer", data-format, data-tone past a threshold, and data-paused, data-complete and data-overdue in those states.',
  },
  {
    part: 'value',
    element: 'span',
    required: true,
    purpose: 'The text that changes, in tabular digits so its width holds.',
  },
  {
    part: 'ring',
    element: 'span',
    required: false,
    purpose:
      'A progress circle drawn before the value with the share left, hidden from assistive technology.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A deadline, driven by the controls below the canvas.',
    snippet: defineSnippet({
      id: 'timer-angular-playground',
      language: 'angular',
      label: 'Playground',
      source:
        '<span\n  slTimer\n  [deadline]="due"\n  label="First reply due"\n  [warnAt]="30 * minute"\n  [dangerAt]="10 * minute"\n></span>',
    }),
  },
  {
    id: 'sla',
    title: 'Service levels',
    note: 'A deadline per ticket; warnAt and dangerAt turn the tone as the time left shrinks.',
    snippet: defineSnippet({
      id: 'timer-angular-sla',
      language: 'angular',
      label: 'Service levels',
      source:
        '<span slTimer [deadline]="ticket.due" [warnAt]="30 * minute" [dangerAt]="10 * minute"></span>',
    }),
  },
  {
    id: 'otp',
    title: 'A code that can be sent again',
    note: 'onComplete fires once, when the deadline is reached on screen; a new deadline starts the count again.',
    snippet: defineSnippet({
      id: 'timer-angular-otp',
      language: 'angular',
      label: 'A code that can be sent again',
      source: '<span slTimer [deadline]="sentAt() + 60000" (complete)="expired.set(true)"></span>',
    }),
  },
  {
    id: 'stopwatch',
    title: 'A stopwatch',
    note: 'Without a deadline or a duration the timer counts up while it runs.',
    snippet: defineSnippet({
      id: 'timer-angular-stopwatch',
      language: 'angular',
      label: 'A stopwatch',
      source: '<span slTimer #watch="slTimer" [running]="running()" [warnAt]="5 * minute"></span>',
    }),
  },
  {
    id: 'paused',
    title: 'A countdown on hold',
    note: 'A duration counts down only while running; paused, the value breathes and keeps what is left.',
    snippet: defineSnippet({
      id: 'timer-angular-paused',
      language: 'angular',
      label: 'A countdown on hold',
      source: '<span slTimer [duration]="25 * minute" [running]="running()"></span>',
    }),
  },
  {
    id: 'overdue',
    title: 'Past the deadline',
    note: 'Past its deadline a timer counts how late it is: a minus sign in digits, overdue in words, always in danger.',
    snippet: defineSnippet({
      id: 'timer-angular-overdue',
      language: 'angular',
      label: 'Past the deadline',
      source: '<span slTimer [deadline]="due" format="words"></span>',
    }),
  },
  {
    id: 'background',
    title: 'A tab in the background',
    note: 'The time is read from the clock, never added up from ticks, so a throttled or hidden tab never falls behind.',
    snippet: defineSnippet({
      id: 'timer-angular-background',
      language: 'angular',
      label: 'A tab in the background',
      source: '<span slTimer [deadline]="locksAt"></span>',
    }),
  },
  {
    id: 'ring',
    title: 'With a ring',
    note: 'TimerRing draws the share left when the length is known: a duration, or a deadline with from.',
    snippet: defineSnippet({
      id: 'timer-angular-ring',
      language: 'angular',
      label: 'With a ring',
      source:
        '<span slTimer [deadline]="sent + 60000" [from]="sent"><span slTimerRing></span></span>',
    }),
  },
  {
    id: 'locale',
    title: 'The locale writes the words',
    note: 'Words and digits come from the locale in force.',
    snippet: defineSnippet({
      id: 'timer-angular-locale',
      language: 'ts',
      label: 'The locale writes the words',
      source: "providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })];",
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The defaults provider states the format once; a timer that states its own still wins, and every native attribute reaches the span.',
    snippet: defineSnippet({
      id: 'timer-angular-composition',
      language: 'ts',
      label: 'Composition and escape hatches',
      source: "providers: [provideTimerDefaults({ format: 'words' })];",
    }),
  },
  {
    id: 'accessibility',
    title: 'What a reader hears',
    note: 'The root has the timer role and the label as its name. Nothing is announced each second; a polite announcement is made at each threshold and at the end.',
    snippet: defineSnippet({
      id: 'timer-angular-accessibility',
      language: 'angular',
      label: 'What a reader hears',
      source: '<span slTimer [deadline]="due" label="Reply due" [warnAt]="5 * minute"></span>',
    }),
  },
];

export const ANGULAR_TIMER_DOCS = {
  timer: {
    imports,
    anatomy,
    scenes,
    api: apiRows([
      [
        'deadline',
        'Date | number | string',
        '—',
        'slTimer',
        'Counts down to this instant, then counts how late it is.',
      ],
      [
        'from',
        'Date | number | string',
        '—',
        'slTimer',
        'Where a deadline countdown started, so a ring can draw the share left.',
      ],
      [
        'duration',
        'number',
        '—',
        'slTimer',
        'Counts down this many milliseconds of run time. Without it or a deadline, the timer counts up.',
      ],
      [
        'running',
        'boolean',
        '—',
        'slTimer',
        'Whether it runs. Passing it makes the state controlled. A deadline always runs.',
      ],
      ['defaultRunning', 'boolean', 'true', 'slTimer', 'Whether it starts running.'],
      [
        'warnAt',
        'number | null',
        'null',
        'slTimer',
        'Milliseconds left, or run when counting up, that turn the value to the warning tone.',
      ],
      [
        'dangerAt',
        'number | null',
        'null',
        'slTimer',
        'The same for the danger tone. A deadline that passed is always in danger.',
      ],
      [
        'format',
        "'digital' | 'words'",
        'digital',
        'slTimer',
        'Digits, 1:05:09, or words, 1 hr 5 min left.',
      ],
      [
        'label',
        'string',
        '—',
        'slTimer',
        'What the timer measures, for its name and its announcements.',
      ],
      [
        'messages',
        'PartialMessages<TimerMessages>',
        '—',
        'slTimer',
        'Words laid over the catalog of the locale in force.',
      ],
    ]),
    events: [
      {
        name: 'runningChange',
        payload: 'boolean',
        when: 'Whether it runs now. Emitted after the request, unless a listener cancelled it. [(running)] binds to it.',
      },
      {
        name: 'runningChangeRequest',
        payload: 'ChangeRequest<boolean>',
        when: 'Before the timer runs or stops. $event.reason is timeout when a countdown ends; $event.cancel() refuses the change.',
      },
      {
        name: 'complete',
        payload: 'void',
        when: 'Once, when a countdown reaches zero on screen.',
      },
    ] satisfies EventRow[],
    composition: apiRows([
      [
        'span[slTimerRing]',
        'component',
        '—',
        'Part',
        'Draws the share left as a ring before the value; nothing when the length is unknown.',
      ],
      [
        'provideTimerDefaults',
        '(defaults: Partial<TimerDefaults>) => Provider',
        '—',
        'Provider',
        'Sets the format once; an explicit input still wins.',
      ],
      [
        'reset()',
        '() => void',
        '—',
        'slTimer',
        'Starts the run time from zero, through the exported timer.',
      ],
      [
        'span[slTimer]',
        'selector',
        '—',
        'slTimer',
        'The component is written on the page’s own span.',
      ],
    ]),
    accessibility: [
      'The root has the timer role, named by the label; its implicit live region is off, so the changing text is not read every second.',
      'A polite announcement is made when the timer crosses warnAt or dangerAt and when it ends: "Reply due: 5 min left", "Reply due: Time is up".',
      'Announcements are always in words, whatever the format shown.',
      'Status is never carried by color alone: overdue is written with a minus sign or the word overdue.',
      'A deadline renders no time on the server; the browser reads its own clock before the first paint.',
      'The ring is decorative; the value is what a reader hears.',
    ],
    snippets: [
      defineSnippet({
        id: 'timer-angular-anatomy',
        language: 'angular',
        label: 'Anatomy, as it reaches the DOM',
        source:
          '<span\n  data-ui="timer"\n  data-part="root"\n  role="timer"\n  aria-label="Reply due"\n  data-format="digital"\n  data-tone="warning"\n>\n  <span data-part="value">04:12</span>\n</span>',
      }),
      defineSnippet({
        id: 'timer-theming',
        language: 'css',
        label: 'Retuning Timer for an application',
        source:
          "[data-ui='timer'] {\n  --slotted-timer-warning: oklch(0.62 0.15 70);\n  --slotted-timer-ring-size: 1.25em;\n}",
      }),
    ],
  },
} as const;
