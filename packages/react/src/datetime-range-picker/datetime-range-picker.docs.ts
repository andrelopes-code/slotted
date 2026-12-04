import { defineSnippet } from '@slotted/storybook-workbench';
import type {
  AnatomyRow,
  ApiRow,
  EventRow,
  ReferenceImport,
  ReferenceSceneMeta,
} from '@slotted/storybook-workbench';
import tokens from '@slotted/styles/datetime-range-picker/tokens.json';

type ApiTuple = readonly [string, string, string, string, string];
const apiRows = (rows: readonly ApiTuple[]): ApiRow[] =>
  rows.map(([name, type, defaultValue, appliesTo, description]) => ({
    name,
    type,
    defaultValue,
    appliesTo,
    description,
  }));

export const REACT_DATETIME_RANGE_PICKER_TOKENS = tokens.map((name) => ({
  name,
  purpose: 'Theme-owned Datetime Range Picker decision',
}));

const imports: ReferenceImport = {
  source:
    "import { DateTimeRangePicker, DateTimeRangePickerDefaultsProvider } from '@slotted/react/datetime-range-picker';",
};

const anatomy: AnatomyRow[] = [
  {
    part: 'root',
    element: 'div, or the element render returns',
    required: true,
    purpose:
      'The frame of the picker. Carries data-ui="datetime-range-picker", data-calendar, data-granularity, data-size, data-variant, data-open and the state attributes.',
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
      'The button that fills the frame and opens the panel. Its name carries both ends and the length, written in words.',
  },
  {
    part: 'summary',
    element: 'span',
    required: true,
    purpose: 'The run in words, one line, or the placeholder with data-placeholder.',
  },
  {
    part: 'clear',
    element: 'button',
    required: false,
    purpose:
      'Empties both ends. Drawn with clearable, while the picker holds a value and is not required.',
  },
  {
    part: 'hidden-input',
    element: 'input',
    required: true,
    purpose:
      'One for each end, posted under startName and endName as YYYY-MM-DDTHH:mm:ss, or empty.',
  },
];

const scenes: ReferenceSceneMeta[] = [
  {
    id: 'playground',
    title: 'Playground',
    note: 'Press a day, then its time, then the other day and its time. A press that leaves a half missing moves focus to the grid of that half, and Apply writes the run.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-playground',
      label: 'Playground',
      language: 'tsx',
      source: `<DateTimeRangePicker defaultValue={RENTAL} />;`,
    }),
  },
  {
    id: 'panel',
    title: 'Two months and two clocks',
    note: 'The run is drawn over its months, both ends are typed or pressed, and each clock answers the day of its own end.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-panel',
      label: 'Two months and two clocks',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} defaultOpen />;`,
    }),
  },
  {
    id: 'length',
    title: 'The length',
    note: 'The length between the two ends, with a step of one day on the end either way. lengthLabel writes it in the product’s own words.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-length',
      label: 'The length',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} />;`,
    }),
  },
  {
    id: 'durations',
    title: 'Durations',
    note: 'Lengths the run takes from its start. A length that a rule refuses is disabled, and an empty list draws none.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-durations',
      label: 'Durations',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} durations={[43200, 86400, 604800]} />;`,
    }),
  },
  {
    id: 'limits',
    title: 'The shortest and the longest run',
    note: 'The shortest and the longest run, in seconds. A run over a limit says by how much and marks its days, and Apply is disabled.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-limits',
      label: 'The shortest and the longest run',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} maxLength={604800} minLength={86400} />;`,
    }),
  },
  {
    id: 'day-window',
    title: 'The hours of every day',
    note: 'min and max bound the whole run, and minTime and maxTime bound every day inside it. Each clock runs on the day of its own end.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-day-window',
      label: 'The hours of every day',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} maxTime={EIGHT_PM} minTime={EIGHT} />;`,
    }),
  },
  {
    id: 'unavailable',
    title: 'Days the product refuses',
    note: 'A run may not cross an unavailable day while contiguous holds, and the grid refuses the days beyond it.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-unavailable',
      label: 'Days the product refuses',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} isDateUnavailable={isTaken} />;`,
    }),
  },
  {
    id: 'explicit',
    title: 'Whole times',
    note: 'options states the times that exist, the same list for both ends.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-explicit',
      label: 'Whole times',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} options={DESK} />;`,
    }),
  },
  {
    id: 'months',
    title: 'Months',
    note: 'Two months by default, over two clocks of the same module. One month suits a narrow column and a run inside one month.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-months',
      label: 'Months',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} months={1} />;`,
    }),
  },
  {
    id: 'presets',
    title: 'Shortcuts',
    note: 'A label and a run, or a function that resolves one. The panel writes the two days, and a run that the rules refuse is disabled.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-presets',
      label: 'Shortcuts',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} presets={PRESETS} />;`,
    }),
  },
  {
    id: 'confirm',
    title: 'With and without a confirmation',
    note: 'The panel keeps a draft until Apply. confirm={false} writes a whole run on every change, and closes on the press that completes it.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-confirm',
      label: 'With and without a confirmation',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} />;`,
    }),
  },
  {
    id: 'open-end',
    title: 'An open end',
    note: 'A start with no end is a value, for example in a filter. The open end is written in the field.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-open-end',
      label: 'An open end',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultPosition="end" defaultValue={OPEN} />;`,
    }),
  },
  {
    id: 'sizes',
    title: 'Size',
    note: 'The three heights every control has. The panel keeps its own measures at each of them.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-sizes',
      label: 'Size',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} size="sm" />;`,
    }),
  },
  {
    id: 'variants',
    title: 'Variant',
    note: 'The three frames every field has, so a picker stands beside a field of the same variant.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-variants',
      label: 'Variant',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} variant="outline" />;`,
    }),
  },
  {
    id: 'states',
    title: 'States',
    note: 'Each state belongs to the frame, and the trigger follows it.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-states',
      label: 'States',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} disabled />;`,
    }),
  },
  {
    id: 'forms',
    title: 'In a form',
    note: 'startName and endName post the two ends, a form reset returns to the first run, and a Field names the frame, not the panel.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-forms',
      label: 'In a form',
      language: 'tsx',
      source: `<Field>
  <FieldLabel>Rental</FieldLabel>
  <DateTimeRangePicker endName="to" startName="from" />
</Field>;`,
    }),
  },
  {
    id: 'narrow',
    title: 'One column',
    note: 'Below 760 pixels, each end is written as a day and a time in words, and a press on one brings its grid. Below 480 pixels on a coarse pointer, the panel is a sheet.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-narrow',
      label: 'One column',
      language: 'tsx',
      source: `<DateTimeRangePicker {...BASE} defaultValue={RENTAL} presets={PRESETS} />;`,
    }),
  },
  {
    id: 'composition',
    title: 'Composition and escape hatches',
    note: 'The consumer owns the value, the open state and the end being edited through props, and a defaults provider sets the shape once.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-composition',
      label: 'Composition and escape hatches',
      language: 'tsx',
      source: `<DateTimeRangePicker footer="Keys at the desk" onValueChange={setRun} value={run} />;`,
    }),
  },
  {
    id: 'keyboard',
    title: 'The keyboard',
    note: 'The fields, the months and the clocks keep their keys.',
    snippet: defineSnippet({
      id: 'datetime-range-picker-react-keyboard',
      label: 'The keyboard',
      language: 'tsx',
      source: `// Enter, Space, ArrowDown  opens on the day of the current end
// Arrows, Home, End        move in the months, and in a grid of a clock
// PageUp / PageDown        turn the month, and with Shift the year
// Enter / Space            chooses, and brings the half that is missing
// Ctrl + Enter             applies
// Escape                   walks down a view, then discards and closes`,
    }),
  },
];

const api: ApiRow[] = apiRows([
  [
    'value',
    'DateTimeRange | null',
    '—',
    'DateTimeRangePicker',
    'The run held, either end of which may be null. When present, the consumer owns it.',
  ],
  [
    'defaultValue',
    'DateTimeRange | null',
    'null',
    'DateTimeRangePicker',
    'The run the picker starts with, and returns to on a form reset. Read once.',
  ],
  [
    'position',
    "'start' | 'end'",
    '—',
    'DateTimeRangePicker',
    'The end being edited. When present, the consumer owns it.',
  ],
  [
    'defaultPosition',
    "'start' | 'end'",
    'start',
    'DateTimeRangePicker',
    'The end being edited when the picker starts.',
  ],
  ['minLength', 'number', '—', 'DateTimeRangePicker', 'The shortest run, in seconds.'],
  ['maxLength', 'number', '—', 'DateTimeRangePicker', 'The longest run, in seconds.'],
  [
    'contiguous',
    'boolean',
    'true',
    'DateTimeRangePicker',
    'Whether a run may cross an unavailable day.',
  ],
  ['min', 'PlainDateTime', '—', 'DateTimeRangePicker', 'The earliest accepted moment.'],
  ['max', 'PlainDateTime', '—', 'DateTimeRangePicker', 'The latest accepted moment.'],
  [
    'minTime',
    'PlainTime',
    '—',
    'DateTimeRangePicker',
    'The earliest time of every day inside the range.',
  ],
  [
    'maxTime',
    'PlainTime',
    '—',
    'DateTimeRangePicker',
    'The latest time of every day inside the range.',
  ],
  [
    'isDateUnavailable',
    '(date: PlainDate) => boolean',
    '—',
    'DateTimeRangePicker',
    'Refuses particular dates.',
  ],
  [
    'isTimeUnavailable',
    '(time: PlainTime, date: PlainDate) => boolean',
    '—',
    'DateTimeRangePicker',
    'Refuses particular times of a day.',
  ],
  [
    'lengthLabel',
    '(seconds: number, locale: string | undefined) => string',
    'the locale’s',
    'DateTimeRangePicker',
    'Writes a length in words. Receives the seconds and the locale.',
  ],
  [
    'step',
    'number',
    '900',
    'DateTimeRangePicker',
    'Seconds between two offered times, counted from the time of min when min is set, and from midnight when it is not.',
  ],
  [
    'options',
    'readonly PlainTime[]',
    '—',
    'DateTimeRangePicker',
    'The times offered, stated rather than stepped. The same list serves both ends.',
  ],
  [
    'presets',
    'readonly PickerPreset<DateTimeRange>[]',
    '—',
    'DateTimeRangePicker',
    'Shortcuts in the rail. Each has a label and a run, or a function that returns one.',
  ],
  [
    'durations',
    'readonly number[]',
    '1 to 14 days',
    'DateTimeRangePicker',
    'Lengths the run takes from its start, in seconds. An empty list draws none.',
  ],
  [
    'confirm',
    'boolean',
    'true',
    'DateTimeRangePicker',
    'Whether the panel keeps a draft until Apply.',
  ],
  [
    'months',
    'number',
    '2',
    'DateTimeRangePicker',
    'How many months the panel shows. One below 760 pixels.',
  ],
  [
    'weekNumbers',
    'boolean',
    'false',
    'DateTimeRangePicker',
    'Draws the ISO week number, as a press that chooses the week.',
  ],
  [
    'fixedWeeks',
    'boolean',
    'false',
    'DateTimeRangePicker',
    'Draws six rows whatever the months need.',
  ],
  [
    'granularity',
    "'hour' | 'minute' | 'second'",
    'minute',
    'DateTimeRangePicker',
    'The finest unit of the time that is written and offered.',
  ],
  [
    'hourCycle',
    '12 | 24',
    'the locale’s',
    'DateTimeRangePicker',
    'The clock the times are written on. Without it, the locale decides.',
  ],
  [
    'referenceDateTime',
    'PlainDateTime',
    'now',
    'DateTimeRangePicker',
    'The moment taken as now. Without it, the clock answers.',
  ],
  [
    'relative',
    'boolean',
    'true',
    'DateTimeRangePicker',
    'Whether + and - open the duration expression in the fields.',
  ],
  [
    'firstDayOfWeek',
    'number',
    'the locale’s',
    'DateTimeRangePicker',
    'The first day of the week, where 0 is Sunday.',
  ],
  ['yearPivot', 'number', '—', 'DateTimeRangePicker', 'How a two-digit typed year resolves.'],
  ['calendar', "'gregory'", 'gregory', 'DateTimeRangePicker', 'The calendar system.'],
  ['startName', 'string', '—', 'DateTimeRangePicker', 'The name a form posts the start under.'],
  ['endName', 'string', '—', 'DateTimeRangePicker', 'The name a form posts the end under.'],
  [
    'invalid',
    'boolean',
    '—',
    'DateTimeRangePicker',
    'States the invalid state. A run that fails a rule is invalid without it.',
  ],
  [
    'open',
    'boolean',
    '—',
    'DateTimeRangePicker',
    'Whether the panel is showing. When present, the consumer owns it.',
  ],
  [
    'defaultOpen',
    'boolean',
    'false',
    'DateTimeRangePicker',
    'Whether the panel starts open. Read once.',
  ],
  [
    'placement',
    "'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end'",
    'bottom-start',
    'DateTimeRangePicker',
    'Where the panel opens, before the positioner measures the space available.',
  ],
  [
    'presentation',
    "'auto' | 'popover'",
    'auto',
    'DateTimeRangePicker',
    'auto, the default, draws the panel in a modal bottom sheet under (max-width: 480px) and (pointer: coarse), headed by the field’s label and taking the screen’s width. popover keeps the anchored panel on every screen. The defaults provider sets it once for the application.',
  ],
  [
    'size',
    "'sm' | 'md' | 'lg'",
    'md',
    'DateTimeRangePicker',
    'The height of the control. Without it, the field around the picker decides.',
  ],
  [
    'variant',
    "'outline' | 'subtle' | 'plain'",
    'outline',
    'DateTimeRangePicker',
    'How the control draws its frame.',
  ],
  [
    'locale',
    'string',
    'the language in force',
    'DateTimeRangePicker',
    'A BCP 47 tag. Sets the language of the fields, the panel and the trigger’s name.',
  ],
  [
    'timeZone',
    'string',
    'the runtime’s',
    'DateTimeRangePicker',
    'The time zone that decides what day and time it is now.',
  ],
  [
    'today',
    'PlainDate',
    'the clock’s',
    'DateTimeRangePicker',
    'The current day: the day marked as today, and the month an empty panel opens on.',
  ],
  ['disabled', 'boolean', '—', 'DateTimeRangePicker', 'The picker answers no key and no press.'],
  ['readOnly', 'boolean', '—', 'DateTimeRangePicker', 'The run is readable and cannot be changed.'],
  ['required', 'boolean', '—', 'DateTimeRangePicker', 'The form requires a value.'],
  [
    'clearable',
    'boolean',
    'false',
    'DateTimeRangePicker',
    'Draws one clear button on the frame that empties both ends. Not drawn when required.',
  ],
  [
    'messages',
    'Partial<DatetimeRangePickerMessages>',
    '—',
    'DateTimeRangePicker',
    'Replaces entries of the message catalog for this picker: the trigger’s names, the two ends, the limits, and the text for a refused run.',
  ],
]);

const events: EventRow[] = [
  {
    name: 'onValueChange',
    payload: '(value: DateTimeRange | null, request: ChangeRequest<DateTimeRange | null>)',
    when: 'Before the value moves, and cancellable: from Apply, and from the clear of the frame.',
  },
  {
    name: 'onOpenChange',
    payload: '(open: boolean, request: ChangeRequest<boolean>)',
    when: 'Before the panel opens or closes, with the reason.',
  },
  {
    name: 'onPositionChange',
    payload:
      '(position: DateTimeRangePickerPosition, request: ChangeRequest<DateTimeRangePickerPosition>)',
    when: 'Before the end being edited moves.',
  },
];

const composition: ApiRow[] = apiRows([
  [
    'DateTimeRangePickerDefaultsProvider',
    'component',
    '—',
    'application',
    'Sets calendar, confirm, firstDayOfWeek, granularity, hourCycle, lengthLabel, months, placement, presentation, size, step, timeZone, today and variant once, for every picker under it.',
  ],
  [
    'footer',
    'ReactNode',
    'the limits, the zone or the step',
    'DateTimeRangePicker',
    'Replaces the footer text when nothing is wrong.',
  ],
  [
    'renderSlot',
    '(state: DateTimeRangePickerSlotState) => ReactNode',
    'the time',
    'DateTimeRangePicker',
    'Draws one time of options.',
  ],
  [
    'render',
    '(props: DateTimeRangePickerRootProps) => ReactNode',
    '—',
    'DateTimeRangePicker',
    'Substitutes the element the root renders.',
  ],
  [
    'ref',
    'Ref<DateTimeRangePickerHandle>',
    '—',
    'DateTimeRangePicker',
    'focus(), open() and close().',
  ],
]);

const accessibility: string[] = [
  'The trigger carries aria-haspopup="dialog", and its name states both ends and the length. Focus returns to the trigger when the panel closes, so the name tells the reader what was chosen.',
  'The panel is a dialog. Tab stays inside it while it is open, and each grid is one tab stop.',
  'Escape discards the draft and returns focus to the trigger. Ctrl+Enter applies from anywhere in the panel.',
  'The footer is a status region, so the reason Apply is disabled is announced as well as drawn.',
  'Alt+ArrowDown on the trigger opens the panel. Enter, Space and ArrowDown also open it, because some platforms turn Alt+ArrowDown into another key.',
  'The length between the two ends is a status region, so a screen reader announces it as the run changes.',
  'A press that leaves a half missing moves focus to the grid of that half, so the four halves are one path.',
];

export const REACT_DATETIME_RANGE_PICKER_DOCS = {
  dateTimeRangePicker: {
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
