import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';
import tokens from '@slotted/styles/time-picker/tokens.json';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const ANGULAR_TIME_PICKER_TOKENS = tokens.map((name) => ({
  name,
  purpose: 'Theme-owned Time Picker decision',
}));

const imports: ReferenceImport = {
  source: "import { SlTimePicker } from '@slotted/angular/time-picker';",
  selector: '[slTimePicker]',
  exportAs: 'slTimePicker',
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'the consumer’s own element',
    required: true,
    purpose:
      'The frame of the picker. Carries data-ui="time-picker", data-size, data-variant, data-granularity, data-open and the state attributes.',
  },
  {
    part: 'control',
    element: 'div',
    required: true,
    purpose: 'The box the panel hangs from, around the field and the trigger.',
  },
  {
    part: 'trigger',
    element: 'button',
    required: true,
    purpose:
      'The button that opens the panel. It says aria-haspopup="dialog", and its name carries the time written.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'A field that takes every time by typing, and a panel that keeps a draft of it.',
    snippet: defineSnippet({
      id: 'time-picker-angular-playground',
      label: 'Playground',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" [defaultValue]="halfPastTwo"></div>`,
    }),
  },
  {
    id: 'panel',
    title: 'The clock and its shortcuts',
    note: 'The clock draws the hours of the day and the minutes of the step. The rail holds Now, the product’s own shortcuts and steps from now.',
    snippet: defineSnippet({
      id: 'time-picker-angular-panel',
      label: 'The clock and its shortcuts',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  [presets]="presets"
></div>`,
    }),
  },
  {
    id: 'explicit',
    title: 'The times a consumer states',
    note: 'A clinic open at 08:40, 09:20 and 13:45 has no step. The times are drawn whole, one press chooses one, and there is no Now.',
    snippet: defineSnippet({
      id: 'time-picker-angular-explicit',
      label: 'The times a consumer states',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" [options]="clinic"></div>`,
    }),
  },
  {
    id: 'seconds',
    title: 'Seconds',
    note: 'granularity sets the finest unit written, in the field and in the clock.',
    snippet: defineSnippet({
      id: 'time-picker-angular-seconds',
      label: 'Seconds',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" granularity="second" step="5"></div>`,
    }),
  },
  {
    id: 'step',
    title: 'The step, and where it counts from',
    note: 'The step is the seconds between two offered times, counted from min or from midnight. The field still accepts a time between two of them.',
    snippet: defineSnippet({
      id: 'time-picker-angular-step',
      label: 'The step, and where it counts from',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  step="300"
></div>`,
    }),
  },
  {
    id: 'range-bounds',
    title: 'Bounds',
    note: 'An hour outside the bounds is struck through and keeps its focus. A typed time outside them is invalid.',
    snippet: defineSnippet({
      id: 'time-picker-angular-range-bounds',
      label: 'Bounds',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [max]="evening"
  [min]="tenPastEight"
></div>`,
    }),
  },
  {
    id: 'unavailable',
    title: 'Times the product refuses',
    note: 'A predicate refuses particular times. An hour in which every time is refused is refused whole.',
    snippet: defineSnippet({
      id: 'time-picker-angular-unavailable',
      label: 'Times the product refuses',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" [isTimeUnavailable]="isLunch"></div>`,
    }),
  },
  {
    id: 'offsets',
    title: 'Steps from now',
    note: 'Each offset is a number of seconds from now. A step past midnight or to a refused time is off, and an empty list draws none.',
    snippet: defineSnippet({
      id: 'time-picker-angular-offsets',
      label: 'Steps from now',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" [offsets]="courier"></div>`,
    }),
  },
  {
    id: 'relative',
    title: 'The field keeps every key it has',
    note: 'A + or a − in the field opens an expression, and the clock follows the time it resolves to.',
    snippet: defineSnippet({
      id: 'time-picker-angular-relative',
      label: 'The field keeps every key it has',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  relative
></div>`,
    }),
  },
  {
    id: 'presets',
    title: 'Shortcuts',
    note: 'Each shortcut has a label and a time, or a function that returns the time when it is pressed. A shortcut that the rules refuse is off.',
    snippet: defineSnippet({
      id: 'time-picker-angular-presets',
      label: 'Shortcuts',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" [presets]="presets"></div>`,
    }),
  },
  {
    id: 'confirm',
    title: 'With and without a confirmation',
    note: 'The panel keeps a draft until Apply. [confirm]="false" writes the value on the press that completes the time, and closes the panel.',
    snippet: defineSnippet({
      id: 'time-picker-angular-confirm',
      label: 'With and without a confirmation',
      language: 'angular',
      source: `<div slTimePicker [hourCycle]="24" [referenceTime]="tenTwenty" [defaultValue]="halfPastTwo"></div>`,
    }),
  },
  {
    id: 'sizes',
    title: 'Size',
    note: 'The three heights every control has. The panel keeps its own measures at each height.',
    snippet: defineSnippet({
      id: 'time-picker-angular-sizes',
      label: 'Size',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  size="sm"
></div>`,
    }),
  },
  {
    id: 'variants',
    title: 'Variant',
    note: 'The three frames every field has, so a picker stands beside a field of the same variant.',
    snippet: defineSnippet({
      id: 'time-picker-angular-variants',
      label: 'Variant',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  variant="outline"
></div>`,
    }),
  },
  {
    id: 'placement',
    title: 'Where it opens',
    note: 'A side and an alignment. The positioner turns the panel when there is no room on that side.',
    snippet: defineSnippet({
      id: 'time-picker-angular-placement',
      label: 'Where it opens',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  placement="bottom-end"
></div>`,
    }),
  },
  {
    id: 'states',
    title: 'States',
    note: 'The trigger answers each state of the field.',
    snippet: defineSnippet({
      id: 'time-picker-angular-states',
      label: 'States',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  disabled
></div>`,
    }),
  },
  {
    id: 'forms',
    title: 'In a form',
    note: 'name posts the time, a reset returns the first time, and a Field names the control and not the panel.',
    snippet: defineSnippet({
      id: 'time-picker-angular-forms',
      label: 'In a form',
      language: 'angular',
      source: `<div slField>
  <label slFieldLabel>Departure</label>
  <div slTimePicker name="departure"></div>
</div>`,
    }),
  },
  {
    id: 'narrow',
    title: 'One column',
    note: 'Under 760 pixels the shortcuts become a strip over the footer, and on a touch screen the panel is a sheet.',
    snippet: defineSnippet({
      id: 'time-picker-angular-narrow',
      label: 'One column',
      language: 'angular',
      source: `<div
  slTimePicker
  [hourCycle]="24"
  [referenceTime]="tenTwenty"
  [defaultValue]="halfPastTwo"
  [presets]="presets"
></div>`,
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The consumer may own the value and the open state, a provider sets the step once, and the footer text replaces what the panel says when nothing is wrong.',
    snippet: defineSnippet({
      id: 'time-picker-angular-composition',
      label: 'Composition and escape hatches',
      language: 'angular',
      source: `<div slTimePicker [(value)]="time">
  <span slTimePickerFooter>Gate B</span>
</div>`,
    }),
  },
  {
    id: 'keyboard',
    title: 'The keyboard',
    note: 'The field keeps its keys, and the panel adds the keys of the clock.',
    snippet: defineSnippet({
      id: 'time-picker-angular-keyboard',
      label: 'The keyboard',
      language: 'angular',
      source: `<!-- Alt + ArrowDown         opens, with focus in the field -->
<!-- ArrowDown / ArrowUp     on the trigger, opens on the chosen hour -->
<!-- Arrows, Home, End       move in the clock -->
<!-- Enter / Space           chooses -->
<!-- Ctrl + Enter            applies -->
<!-- Escape                  discards and closes -->
<div slTimePicker></div>`,
    }),
  },
];

const api: ApiRow[] = apiRows([
  [
    'value',
    'PlainTime | null',
    '—',
    'SlTimePicker',
    'The chosen time, or null. When it is set, the consumer owns the value and the picker requests changes.',
  ],
  [
    'defaultValue',
    'PlainTime | null',
    'null',
    'SlTimePicker',
    'The time the picker starts with, and the one a form reset returns to. Read once.',
  ],
  [
    'step',
    'number',
    '900',
    'SlTimePicker',
    'Seconds between two offered times, counted from min when it is set and from midnight when it is not. A typed time between two offered times is accepted.',
  ],
  [
    'options',
    'readonly PlainTime[]',
    '—',
    'SlTimePicker',
    'The times to offer instead of a step. The bounds and the predicate still mark what is refused.',
  ],
  [
    'granularity',
    "'hour' | 'minute' | 'second'",
    'minute',
    'SlTimePicker',
    'The finest unit written, in the field and in the clock.',
  ],
  [
    'hourCycle',
    '12 | 24',
    'the locale’s',
    'SlTimePicker',
    'Writes the time in 12 hours or in 24 hours. Unset, the locale decides.',
  ],
  ['min', 'PlainTime', '—', 'SlTimePicker', 'The earliest accepted time.'],
  ['max', 'PlainTime', '—', 'SlTimePicker', 'The latest accepted time.'],
  [
    'isTimeUnavailable',
    '(time: PlainTime) => boolean',
    '—',
    'SlTimePicker',
    'Returns true for a time the product refuses. A refused time is struck through in the clock and marks the picker invalid when typed.',
  ],
  [
    'presets',
    'readonly PickerPreset<PlainTime>[]',
    '—',
    'SlTimePicker',
    'The product’s own shortcuts in the rail, after Now. Each has a label and a time, or a function that returns one when it is pressed.',
  ],
  [
    'offsets',
    'readonly number[]',
    '15 min to 8 h',
    'SlTimePicker',
    'Steps from now in the rail, in seconds. A step past midnight or to a refused time is off, and an empty list draws none.',
  ],
  [
    'confirm',
    'boolean',
    'true',
    'SlTimePicker',
    'Whether the panel keeps a draft until Apply. When false, the press that completes the time writes it and closes the panel.',
  ],
  [
    'referenceTime',
    'PlainTime',
    'the clock',
    'SlTimePicker',
    'The time that counts as now. Unset, the time of day in timeZone.',
  ],
  [
    'relative',
    'boolean',
    '—',
    'SlTimePicker',
    'Whether + and − in the field open an expression resolved against now, such as +45m.',
  ],
  ['name', 'string', '—', 'SlTimePicker', 'The name a form posts the time under, as HH:mm:ss.'],
  [
    'invalid',
    'boolean',
    '—',
    'SlTimePicker',
    'Marks the picker invalid. A time that a bound or the predicate refuses is invalid without it.',
  ],
  [
    'open',
    'boolean',
    '—',
    'SlTimePicker',
    'Whether the panel is showing. When it is set, the consumer owns the open state.',
  ],
  ['defaultOpen', 'boolean', 'false', 'SlTimePicker', 'Whether the panel starts open. Read once.'],
  [
    'placement',
    "'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end'",
    'bottom-start',
    'SlTimePicker',
    'Where the panel opens when there is room for it. The positioner turns it when there is not.',
  ],
  [
    'presentation',
    "'auto' | 'popover'",
    'auto',
    'SlTimePicker',
    'auto, the default, draws the panel in a modal bottom sheet under (max-width: 480px) and (pointer: coarse), headed by the field’s label and taking the screen’s width. popover keeps the anchored panel on every screen. The defaults provider sets it once for the application.',
  ],
  [
    'size',
    "'sm' | 'md' | 'lg'",
    'md',
    'SlTimePicker',
    'The height of the control. Unset, it follows the surrounding field, then the defaults, then md.',
  ],
  [
    'variant',
    "'outline' | 'subtle' | 'plain'",
    'outline',
    'SlTimePicker',
    'How the control draws its frame.',
  ],
  [
    'locale',
    'string',
    'the language in force',
    'SlTimePicker',
    'A BCP 47 tag. Writes the field, the panel and the name of the trigger. Unset, the language in force decides.',
  ],
  [
    'timeZone',
    'string',
    'the runtime’s',
    'SlTimePicker',
    'The time zone that answers what now is.',
  ],
  ['disabled', 'boolean', '—', 'SlTimePicker', 'Accepts no key and no press.'],
  ['readOnly', 'boolean', '—', 'SlTimePicker', 'The time is readable and cannot be changed.'],
  ['required', 'boolean', '—', 'SlTimePicker', 'Marks the time as needed by the form.'],
  [
    'clearable',
    'boolean',
    'false',
    'SlTimePicker',
    'Draws a clear button on the control and in the panel. Neither is drawn when required is set.',
  ],
  [
    'messages',
    'Partial<TimePickerMessages>',
    '—',
    'SlTimePicker',
    'Replaces words of the language in force: the two names of the trigger, and what the panel says of a refused time.',
  ],
]);

const events: EventRow[] = [
  {
    name: 'valueChange',
    payload: 'PlainTime | null',
    when: 'The new value. Emitted after the request, unless a listener cancelled it. [(value)] binds to it.',
  },
  {
    name: 'valueChangeRequest',
    payload: 'ChangeRequest<PlainTime | null>',
    when: 'Before the value changes, and cancellable. Fires from a key in the field, from Apply and from Clear.',
  },
  {
    name: 'openChange',
    payload: 'boolean',
    when: 'Whether it is open now. Emitted after the request, unless a listener cancelled it. [(open)] binds to it.',
  },
  {
    name: 'openChangeRequest',
    payload: 'ChangeRequest<boolean>',
    when: 'Before the panel opens or closes, with the reason.',
  },
];

const composition: ApiRow[] = apiRows([
  [
    'provideTimePickerDefaults',
    'function',
    '—',
    'application',
    'Sets confirm, granularity, hourCycle, placement, presentation, size, step, timeZone and variant once.',
  ],
  [
    'slClockSlot',
    'ng-template',
    '—',
    'SlTimePicker',
    'What one whole time of options draws inside its button.',
  ],
  [
    'slTimePickerFooter',
    'directive',
    'the step',
    'SlTimePicker',
    'What the footer says when nothing is wrong.',
  ],
  [
    'focus(), openSurface(), closeSurface()',
    'methods',
    '—',
    'SlTimePicker',
    'Reached through exportAs.',
  ],
]);

const accessibility: string[] = [
  'The trigger says aria-haspopup="dialog" and its name carries the value written, which is where focus returns when the panel closes.',
  'The panel is a dialog with its Tab wrapped, and each grid inside it is one stop.',
  'Escape discards the draft and returns focus to the trigger. Ctrl+Enter applies from anywhere in the panel.',
  'The footer’s hint is a status region, so the reason Apply is off is spoken as well as drawn.',
  'Alt+ArrowDown opens the panel and leaves focus in the field, so the segments keep every key they had.',
];

export const ANGULAR_TIME_PICKER_DOCS = {
  timePicker: { accessibility, anatomy, api, composition, events, imports, scenes, snippets: [] },
};
