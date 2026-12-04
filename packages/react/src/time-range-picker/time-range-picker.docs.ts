import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';
import tokens from '@slotted/styles/time-range-picker/tokens.json';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const REACT_TIME_RANGE_PICKER_TOKENS = tokens.map((name) => ({
  name,
  purpose: 'Theme-owned Time Range Picker decision',
}));

const imports: ReferenceImport = {
  source:
    "import { TimeRangePicker, TimeRangePickerDefaultsProvider } from '@slotted/react/time-range-picker';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div, or the element render returns',
    required: true,
    purpose:
      'The frame of the picker. Carries data-ui="time-range-picker", data-granularity, data-size, data-variant, data-open and the state attributes.',
  },
  {
    part: 'control',
    element: 'div',
    required: true,
    purpose: 'The line that holds the trigger, the clear button and the two hidden inputs.',
  },
  {
    part: 'trigger',
    element: 'button',
    required: true,
    purpose:
      'The button that fills the frame and opens the panel. Its accessible name carries both ends and the length in words.',
  },
  {
    part: 'summary',
    element: 'span',
    required: true,
    purpose:
      'The run written short in the locale on one line, or the placeholder with data-placeholder while there is no value.',
  },
  {
    part: 'clear',
    element: 'button',
    required: false,
    purpose:
      'Empties both ends. Drawn while clearable is set, a value is held and required is not set.',
  },
  {
    part: 'hidden-input',
    element: 'input',
    required: true,
    purpose:
      'One input for each end, posted under startName and endName. The value is the time as HH:MM:SS, or empty while the end is open.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'Both ends, the length between them and the day are on screen. Press a time, type an end, drag a handle or step the length; Apply writes the run.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-playground',
      label: 'Playground',
      language: 'tsx',
      source: `<TimeRangePicker defaultValue={BOOKING} />;`,
    }),
  },
  {
    id: 'panel',
    title: 'The day and two clocks',
    note: 'The clock of the end refuses what the chosen start rules out, as soon as the start is chosen.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-panel',
      label: 'The day and two clocks',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} defaultOpen />;`,
    }),
  },
  {
    id: 'length',
    title: 'The length',
    note: 'The length sits between the two ends and moves by one step of the clock either way. lengthLabel writes it in the product’s own words.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-length',
      label: 'The length',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} />;`,
    }),
  },
  {
    id: 'durations',
    title: 'Durations',
    note: 'Lengths the run takes from its start. A length that passes midnight or breaks a rule is disabled, and an empty list draws none.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-durations',
      label: 'Durations',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} durations={[1800, 3600, 14400]} />;`,
    }),
  },
  {
    id: 'limits',
    title: 'The shortest and the longest run',
    note: 'minLength and maxLength are in seconds. A run outside a limit says by how much, and Apply is off.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-limits',
      label: 'The shortest and the longest run',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} maxLength={14400} minLength={1800} />;`,
    }),
  },
  {
    id: 'unavailable',
    title: 'Times the product refuses',
    note: 'While contiguous is true, a run may not cross an unavailable time.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-unavailable',
      label: 'Times the product refuses',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} isTimeUnavailable={isNoon} />;`,
    }),
  },
  {
    id: 'step',
    title: 'Step',
    note: 'Seconds between two offered times, in both clocks, on the day and in the step of the length.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-step',
      label: 'Step',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} step={300} />;`,
    }),
  },
  {
    id: 'explicit',
    title: 'Whole times',
    note: 'options states the times that exist, for both ends, under the part of the day each one falls in.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-explicit',
      label: 'Whole times',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} options={CHANGES} />;`,
    }),
  },
  {
    id: 'presets',
    title: 'Shortcuts',
    note: 'A label and a run, or a function that returns one. The panel writes both ends, and a shortcut the rules refuse is disabled.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-presets',
      label: 'Shortcuts',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} presets={PRESETS} />;`,
    }),
  },
  {
    id: 'confirm',
    title: 'With and without a confirmation',
    note: 'The panel keeps a draft until Apply. With confirm={false}, each change that completes a valid run is written, and the press that completes it closes the panel.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-confirm',
      label: 'With and without a confirmation',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} />;`,
    }),
  },
  {
    id: 'open-end',
    title: 'An open end',
    note: 'A start with no end is a value a filter can hold, and the dash in the summary shows it.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-open-end',
      label: 'An open end',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultPosition="end" defaultValue={OPEN} />;`,
    }),
  },
  {
    id: 'sizes',
    title: 'Size',
    note: 'The three control heights. The panel keeps its own measures at each of them.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-sizes',
      label: 'Size',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} size="sm" />;`,
    }),
  },
  {
    id: 'variants',
    title: 'Variant',
    note: 'The three frames every field has, so a picker can stand beside a field of its own variant.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-variants',
      label: 'Variant',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} variant="outline" />;`,
    }),
  },
  {
    id: 'states',
    title: 'States',
    note: 'Each state belongs to the frame, and the trigger answers it.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-states',
      label: 'States',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} disabled />;`,
    }),
  },
  {
    id: 'forms',
    title: 'In a form',
    note: 'startName and endName post the two times, a form reset returns the picker to its first run, and a Field names the frame, not the panel.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-forms',
      label: 'In a form',
      language: 'tsx',
      source: `<Field>
  <FieldLabel>Booking</FieldLabel>
  <TimeRangePicker endName="to" startName="from" />
</Field>;`,
    }),
  },
  {
    id: 'narrow',
    title: 'One column',
    note: 'Below 760 px the two ends are buttons and the panel shows the clock of one end. On a coarse pointer below 480 px the panel is a sheet.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-narrow',
      label: 'One column',
      language: 'tsx',
      source: `<TimeRangePicker {...BASE} defaultValue={BOOKING} presets={PRESETS} />;`,
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The consumer can own the value, the open state and the end being edited. A provider sets the shape once.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-composition',
      label: 'Composition and escape hatches',
      language: 'tsx',
      source: `<TimeRangePicker footer="The room closes at 6" onValueChange={setRun} value={run} />;`,
    }),
  },
  {
    id: 'keyboard',
    title: 'The keyboard',
    note: 'The trigger, the grids of the clocks and the handles of the day each have their own keys.',
    snippet: defineSnippet({
      id: 'time-range-picker-react-keyboard',
      label: 'The keyboard',
      language: 'tsx',
      source: `// Enter, Space, ArrowDown  opens on the clock of the current end
// Arrows, Home, End        move in a grid of a clock
// Enter / Space            chooses the hour or the minute
// Arrows on a handle       move the end one step
// PageUp / PageDown        on a handle, move it one hour
// Ctrl + Enter             applies
// Escape                   discards and closes`,
    }),
  },
];

const api: ApiRow[] = apiRows([
  [
    'value',
    'TimeRange | null',
    '—',
    'TimeRangePicker',
    'The run held, as start and end. Either end may be null. When set, the consumer owns the value.',
  ],
  [
    'defaultValue',
    'TimeRange | null',
    'null',
    'TimeRangePicker',
    'The run the picker starts with and returns to on a form reset. Read once.',
  ],
  [
    'position',
    "'start' | 'end'",
    '—',
    'TimeRangePicker',
    'The end being edited, start or end. When set, the consumer owns the position.',
  ],
  [
    'defaultPosition',
    "'start' | 'end'",
    'start',
    'TimeRangePicker',
    'The end the panel starts on while position is not set.',
  ],
  ['minLength', 'number', '—', 'TimeRangePicker', 'The shortest run, in seconds.'],
  ['maxLength', 'number', '—', 'TimeRangePicker', 'The longest run, in seconds.'],
  [
    'contiguous',
    'boolean',
    'true',
    'TimeRangePicker',
    'Whether a run may cross an unavailable time. While true, the clock of the end refuses the times after the first unavailable time that follows the start.',
  ],
  ['min', 'PlainTime', '—', 'TimeRangePicker', 'The earliest time accepted.'],
  ['max', 'PlainTime', '—', 'TimeRangePicker', 'The latest time accepted.'],
  [
    'isTimeUnavailable',
    '(time: PlainTime) => boolean',
    '—',
    'TimeRangePicker',
    'Returns true for a time the product refuses.',
  ],
  [
    'lengthLabel',
    '(seconds: number, locale: string | undefined) => string',
    'the locale’s',
    'TimeRangePicker',
    'Writes a length in words, from seconds and the locale. Replaces the default wording, such as 2 hr 45 min.',
  ],
  [
    'step',
    'number',
    '900',
    'TimeRangePicker',
    'Seconds between two offered times. Counted from min when it is set and from midnight when it is not. Ignored while options is set.',
  ],
  [
    'options',
    'readonly PlainTime[]',
    '—',
    'TimeRangePicker',
    'The times to offer, stated instead of stepped. The same list serves both ends.',
  ],
  [
    'presets',
    'readonly PickerPreset<TimeRange>[]',
    '—',
    'TimeRangePicker',
    'The shortcuts of the rail. Each has a label and a run, or a function that returns one. A run the rules refuse is disabled.',
  ],
  [
    'durations',
    'readonly number[]',
    '900 to 14400',
    'TimeRangePicker',
    'Lengths the run takes from its start, in seconds. An empty list draws none.',
  ],
  [
    'confirm',
    'boolean',
    'true',
    'TimeRangePicker',
    'Whether the panel keeps a draft until Apply. When false, each change that completes a valid run is written, and the press that completes it closes the panel.',
  ],
  [
    'granularity',
    "'hour' | 'minute' | 'second'",
    'minute',
    'TimeRangePicker',
    'The finest unit written: hour, minute or second.',
  ],
  [
    'hourCycle',
    '12 | 24',
    'the locale’s',
    'TimeRangePicker',
    'Writes the times on a 12-hour or a 24-hour clock. Unset, the locale decides.',
  ],
  [
    'referenceTime',
    'PlainTime',
    'now',
    'TimeRangePicker',
    'The time taken as now, whose hour the clocks outline. Fixed for a story or a test.',
  ],
  [
    'relative',
    'boolean',
    'true',
    'TimeRangePicker',
    'Whether + and - open the duration expression in the time fields of the panel.',
  ],
  ['startName', 'string', '—', 'TimeRangePicker', 'The name a form posts the start under.'],
  ['endName', 'string', '—', 'TimeRangePicker', 'The name a form posts the end under.'],
  [
    'invalid',
    'boolean',
    '—',
    'TimeRangePicker',
    'Marks the picker invalid. Unset, a run that fails a rule is invalid.',
  ],
  [
    'open',
    'boolean',
    '—',
    'TimeRangePicker',
    'Whether the panel is showing. When set, the consumer owns it.',
  ],
  [
    'defaultOpen',
    'boolean',
    'false',
    'TimeRangePicker',
    'Whether the panel starts open while open is not set. Read once.',
  ],
  [
    'placement',
    "'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end'",
    'bottom-start',
    'TimeRangePicker',
    'The side and alignment where the panel opens, before the positioner has read the room.',
  ],
  [
    'presentation',
    "'auto' | 'popover'",
    'auto',
    'TimeRangePicker',
    'auto, the default, draws the panel in a modal bottom sheet under (max-width: 480px) and (pointer: coarse), headed by the field’s label and taking the screen’s width. popover keeps the anchored panel on every screen. The defaults provider sets it once for the application.',
  ],
  [
    'size',
    "'sm' | 'md' | 'lg'",
    'md',
    'TimeRangePicker',
    'The height of the control. Unset, the enclosing field decides, then the defaults, then md.',
  ],
  [
    'variant',
    "'outline' | 'subtle' | 'plain'",
    'outline',
    'TimeRangePicker',
    'How the control draws its frame: outline, subtle or plain.',
  ],
  [
    'locale',
    'string',
    'the language in force',
    'TimeRangePicker',
    'BCP 47 tag. Writes the times, the panel and the trigger name. Unset, the language in force decides.',
  ],
  [
    'timeZone',
    'string',
    'the runtime’s',
    'TimeRangePicker',
    'The time zone that decides what now is. Unset, the runtime’s zone.',
  ],
  ['disabled', 'boolean', '—', 'TimeRangePicker', 'Refuses every key and press.'],
  ['readOnly', 'boolean', '—', 'TimeRangePicker', 'Shows the run and refuses changes.'],
  [
    'required',
    'boolean',
    '—',
    'TimeRangePicker',
    'Requires a value in a form. Removes the clear button.',
  ],
  [
    'clearable',
    'boolean',
    'false',
    'TimeRangePicker',
    'Draws one clear button on the frame and one in the panel, which empty both ends. Not drawn while required is set.',
  ],
  [
    'messages',
    'Partial<TimeRangePickerMessages>',
    '—',
    'TimeRangePicker',
    'Words laid over the language in force, key by key: the trigger names, the two ends, the limits and the reason a run is refused.',
  ],
]);

const events: EventRow[] = [
  {
    name: 'onValueChange',
    payload: '(value: TimeRange | null, request: ChangeRequest<TimeRange | null>)',
    when: 'Before the value moves, and cancellable. Fires from Apply, from the clear button of the frame and, while confirm is false, from each press that completes a run.',
  },
  {
    name: 'onOpenChange',
    payload: '(open: boolean, request: ChangeRequest<boolean>)',
    when: 'Before the panel opens or closes. The request carries the reason.',
  },
  {
    name: 'onPositionChange',
    payload: '(position: TimeRangePickerPosition, request: ChangeRequest<TimeRangePickerPosition>)',
    when: 'Before the end being edited changes.',
  },
];

const composition: ApiRow[] = apiRows([
  [
    'TimeRangePickerDefaultsProvider',
    'component',
    '—',
    'application',
    'Sets confirm, granularity, hourCycle, lengthLabel, placement, presentation, size, step, timeZone and variant once, for every picker under it. A prop on a picker wins.',
  ],
  [
    'footer',
    'ReactNode',
    'the limits, or the step',
    'TimeRangePicker',
    'The text of the panel footer when nothing is wrong. Unset, the footer shows the limits, or the step.',
  ],
  [
    'renderSlot',
    '(state: ClockSlotState) => ReactNode',
    'the time',
    'TimeRangePicker',
    'Draws one whole time of options inside its clock button.',
  ],
  [
    'render',
    '(props: TimeRangePickerRootProps) => ReactNode',
    '—',
    'TimeRangePicker',
    'Replaces the element the root renders.',
  ],
  [
    'ref',
    'Ref<TimeRangePickerHandle>',
    '—',
    'TimeRangePicker',
    'The handle with focus(), open() and close().',
  ],
]);

const accessibility: string[] = [
  'The trigger has aria-haspopup="dialog", aria-expanded while the panel is showing and aria-controls pointing to the panel. Its accessible name carries both ends and the length in words, and focus returns to it when the panel closes.',
  'Enter, Space, ArrowDown and ArrowUp on the trigger open the panel with focus on the clock of the end being edited.',
  'The panel is a dialog. Tab stays inside it while it is open, and each grid inside it is one tab stop.',
  'Escape discards the draft, closes the panel and returns focus to the trigger. Ctrl+Enter applies from anywhere in the panel.',
  'The hint in the footer is a status region, so the reason Apply is disabled is spoken as well as drawn.',
  'The length between the two halves is a status region, so a reader hears it on every change.',
  'Each handle of the day is a slider with its time in aria-valuetext. The arrows move one step, Page Up and Page Down one hour, and Home and End go to the ends of the day. A handle stops at the other one, and every value a drag reaches is also two presses or a typed time away.',
];

export const REACT_TIME_RANGE_PICKER_DOCS = {
  timeRangePicker: {
    accessibility,
    anatomy,
    api,
    composition,
    events,
    imports,
    scenes,
    snippets: [],
  },
};
