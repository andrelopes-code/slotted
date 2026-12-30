import { Component, signal } from '@angular/core';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import * as alert from '@slotted/angular/alert';
import * as breadcrumb from '@slotted/angular/breadcrumb';
import * as button from '@slotted/angular/button';
import * as calendar from '@slotted/angular/calendar';
import * as checkbox from '@slotted/angular/checkbox';
import * as checkboxGroup from '@slotted/angular/checkbox-group';
import * as clock from '@slotted/angular/clock';
import * as colorPicker from '@slotted/angular/color-picker';
import * as currencyField from '@slotted/angular/currency-field';
import * as dateField from '@slotted/angular/date-field';
import * as datePicker from '@slotted/angular/date-picker';
import * as dateRangePicker from '@slotted/angular/date-range-picker';
import * as datetimeField from '@slotted/angular/datetime-field';
import * as datetimePicker from '@slotted/angular/datetime-picker';
import * as datetimeRangePicker from '@slotted/angular/datetime-range-picker';
import * as descriptionList from '@slotted/angular/description-list';
import * as form from '@slotted/angular/form';
import * as listbox from '@slotted/angular/listbox';
import * as mentions from '@slotted/angular/mentions';
import * as numberField from '@slotted/angular/number-field';
import * as otpInput from '@slotted/angular/otp-input';
import * as pagination from '@slotted/angular/pagination';
import * as phoneField from '@slotted/angular/phone-field';
import * as promptComposer from '@slotted/angular/prompt-composer';
import * as radioGroup from '@slotted/angular/radio-group';
import * as scrollWheel from '@slotted/angular/scroll-wheel';
import * as segmentedControl from '@slotted/angular/segmented-control';
import * as sensitive from '@slotted/angular/sensitive';
import * as slider from '@slotted/angular/slider';
import * as splitButton from '@slotted/angular/split-button';
import * as stepper from '@slotted/angular/stepper';
import * as switchFamily from '@slotted/angular/switch';
import * as tabs from '@slotted/angular/tabs';
import * as tag from '@slotted/angular/tag';
import * as textField from '@slotted/angular/text-field';
import * as textarea from '@slotted/angular/textarea';
import * as timeField from '@slotted/angular/time-field';
import * as timePicker from '@slotted/angular/time-picker';
import * as timeRangePicker from '@slotted/angular/time-range-picker';
import * as timer from '@slotted/angular/timer';
import * as toast from '@slotted/angular/toast';
import * as toggle from '@slotted/angular/toggle';
import * as toggleGroup from '@slotted/angular/toggle-group';
import type { ChangeRequest } from '@slotted/core/state';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';
import type { ToastMessage } from '@slotted/core/toast';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Act = (root: HTMLElement) => void;
type Row = readonly [name: string, input: string, template: string, act: Act, start?: unknown];

const FAMILIES = [
  alert,
  breadcrumb,
  button,
  calendar,
  checkbox,
  checkboxGroup,
  clock,
  colorPicker,
  currencyField,
  dateField,
  datePicker,
  dateRangePicker,
  datetimeField,
  datetimePicker,
  datetimeRangePicker,
  descriptionList,
  form,
  listbox,
  mentions,
  numberField,
  otpInput,
  pagination,
  phoneField,
  promptComposer,
  radioGroup,
  scrollWheel,
  segmentedControl,
  sensitive,
  slider,
  splitButton,
  stepper,
  switchFamily,
  tabs,
  tag,
  textField,
  textarea,
  timeField,
  timePicker,
  timeRangePicker,
  timer,
  toast,
  toggle,
  toggleGroup,
];

const DAY = plainDate(2026, 9, 9);
const NOON = plainTime(12, 0);
const RUN = { start: DAY, end: plainDate(2026, 9, 12) };
const SEGMENT = '[role="spinbutton"]';
const SAVED: ToastMessage<{ title: string }> = {
  id: 'saved',
  duration: 0,
  priority: 'polite',
  announcement: 'Saved',
  loading: false,
  action: false,
  data: { title: 'Saved' },
  status: 'visible',
  revision: 1,
};
const SHOWN = [
  'aria-checked',
  'aria-current',
  'aria-expanded',
  'aria-pressed',
  'aria-selected',
  'aria-valuenow',
  'aria-valuetext',
];

/** `@` stands where the pair of outputs under test is written. */
const ROWS: readonly Row[] = [
  ['alert', 'open', '<section slAlert dismissible @>Saved</section>', click('button'), true],
  [
    'breadcrumb',
    'expanded',
    `<nav slBreadcrumb [maxItems]="3" @>
      <ol slBreadcrumbList>
        @for (level of [1, 2, 3, 4, 5]; track level) {
          <li slBreadcrumbItem><a slBreadcrumbLink href="#">{{ level }}</a></li>
        }
      </ol>
    </nav>`,
    click('button'),
  ],
  [
    'icon button',
    'pressed',
    '<button slIconButton aria-label="Bold" @></button>',
    click('button'),
    false,
  ],
  ['toggle button', 'pressed', '<button slToggleButton @>Pin</button>', click('button')],
  ['toggle', 'pressed', '<button slToggle @>Pin</button>', click('button')],
  [
    'calendar',
    'value',
    '<div slCalendar locale="en-US" @></div>',
    click('[data-part="day"][tabindex="0"]'),
  ],
  [
    'calendar',
    'focusedDate',
    '<div slCalendar locale="en-US" @></div>',
    key('ArrowRight', '[role="grid"] [tabindex="0"]'),
    DAY,
  ],
  ['checkbox', 'checked', '<span slCheckbox @>Paid</span>', click('input')],
  [
    'checkbox group',
    'value',
    '<div slCheckboxGroup aria-label="Days" @><span slCheckbox value="mon">Mon</span></div>',
    click('input'),
  ],
  ['clock', 'value', '<div slClock locale="en-US" @></div>', click('[role="option"]')],
  [
    'color picker',
    'value',
    '<div slColorPicker @></div>',
    enter('#0f766e', '[aria-label="Color"]'),
    '#000000',
  ],
  ['color field', 'value', '<div slColorField @></div>', enter('#0f766e', '[data-part="input"]')],
  [
    'currency field',
    'value',
    '<div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div>',
    type('12'),
  ],
  ['number field', 'value', '<div slNumberField><input slNumberFieldInput @ /></div>', type('12')],
  ['date field', 'value', '<div slDateField locale="en-US" @></div>', key('ArrowUp', SEGMENT), DAY],
  [
    'date picker',
    'value',
    '<div slDatePicker locale="en-US" @></div>',
    key('ArrowUp', SEGMENT),
    DAY,
  ],
  ['date picker', 'open', '<div slDatePicker locale="en-US" @></div>', click('button')],
  [
    'date range picker',
    'value',
    '<div slDateRangePicker locale="en-US" @></div>',
    key('ArrowUp', SEGMENT),
    RUN,
  ],
  ['date range picker', 'open', '<div slDateRangePicker locale="en-US" @></div>', click('button')],
  [
    'date range picker',
    'position',
    '<div slDateRangePicker locale="en-US" @></div>',
    focus(3),
    'start',
  ],
  [
    'datetime field',
    'value',
    '<div slDateTimeField locale="en-US" @></div>',
    key('ArrowUp', SEGMENT),
    plainDateTime(DAY, NOON),
  ],
  [
    'datetime picker',
    'value',
    '<div slDateTimePicker locale="en-US" @></div>',
    key('ArrowUp', SEGMENT),
    plainDateTime(DAY, NOON),
  ],
  ['datetime picker', 'open', '<div slDateTimePicker locale="en-US" @></div>', click('button')],
  [
    'datetime range picker',
    'open',
    '<div slDateTimeRangePicker locale="en-US" @></div>',
    click('button'),
  ],
  [
    'time field',
    'value',
    '<div slTimeField locale="en-US" @></div>',
    key('ArrowUp', SEGMENT),
    NOON,
  ],
  [
    'time picker',
    'value',
    '<div slTimePicker locale="en-US" @></div>',
    key('ArrowUp', SEGMENT),
    NOON,
  ],
  ['time picker', 'open', '<div slTimePicker locale="en-US" @></div>', click('button')],
  ['time range picker', 'open', '<div slTimeRangePicker locale="en-US" @></div>', click('button')],
  [
    'description list',
    'revealed',
    `<div slDescriptionList><div slDescriptionListItem>
      <dt slDescriptionListTerm>Note</dt>
      <dd slDescriptionListDescription [clamp]="2" @>Rotated the credentials.</dd>
    </div></div>`,
    click('[data-part="toggle"]'),
  ],
  [
    'form',
    'errors',
    '<form slForm @><label for="n">Name</label><input id="n" name="name" required /></form>',
    (root) =>
      query(root, 'form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })),
  ],
  [
    'listbox',
    'value',
    '<div slListbox aria-label="Region" @><div slListboxOption value="eu">Europe</div></div>',
    click('[role="option"]'),
  ],
  [
    'listbox',
    'activeKey',
    `<div slListbox aria-label="Region" @>
      <div slListboxOption value="eu">Europe</div>
      <div slListboxOption value="us">America</div>
    </div>`,
    key('ArrowDown', '[role="listbox"]'),
    'eu',
  ],
  [
    'mentions',
    'value',
    '<sl-mentions [sources]="[]" @><textarea slTextarea></textarea></sl-mentions>',
    type('Ask', 'textarea'),
  ],
  [
    'otp input',
    'value',
    '<div slOtpInput [length]="6"><input slOtpInputControl @ /></div>',
    type('12'),
  ],
  [
    'pagination',
    'page',
    '<nav slPagination [count]="90" @><button slPaginationNext></button></nav>',
    click('button'),
  ],
  [
    'phone field',
    'value',
    '<sl-phone-field aria-label="Phone" defaultCountry="BR" @ />',
    type('11987654321'),
  ],
  [
    'prompt composer',
    'value',
    '<form slPromptComposer><textarea slPromptComposerInput @></textarea></form>',
    type('Ask', 'textarea'),
  ],
  [
    'radio group',
    'value',
    '<div slRadioGroup aria-label="Plan" @><span slRadio value="team">Team</span></div>',
    click('input'),
  ],
  [
    'scroll wheel',
    'value',
    `<div slScrollWheel aria-label="Time">
      <div slScrollWheelColumn aria-label="Hour" [options]="[{ value: '1', label: '1' }, { value: '2', label: '2' }]" @></div>
    </div>`,
    key('ArrowDown', '[slscrollwheelcolumn]'),
    '1',
  ],
  [
    'segmented control',
    'value',
    '<div slSegmentedControl aria-label="View" @><label slSegment value="list">List</label></div>',
    click('input'),
  ],
  ['sensitive', 'revealed', '<span slSensitive label="balance" @>$12</span>', click('button')],
  [
    'slider',
    'value',
    '<div slSlider aria-label="Volume" @></div>',
    key('ArrowRight', '[role="slider"], input'),
    10,
  ],
  [
    'stepper',
    'step',
    `<div slStepper @>
      <ol slStepperList><li slStepperStep label="Cart"></li><li slStepperStep label="Pay"></li></ol>
      <button slStepperNext type="button">Continue</button>
    </div>`,
    click('[slsteppernext]'),
  ],
  ['switch', 'checked', '<span slSwitch @>Alerts</span>', click('input')],
  [
    'tabs',
    'value',
    `<div slTabs @>
      <div slTabsList aria-label="Views"><button slTab value="a">A</button><button slTab value="b">B</button></div>
      <div slTabsPanel value="a">A</div><div slTabsPanel value="b">B</div>
    </div>`,
    click('[role="tab"]:last-child'),
  ],
  ['tag', 'selected', '<span slTag><button slTagToggle @>Late</button></span>', click('button')],
  ['text field', 'value', '<div slTextField><input slTextFieldInput @ /></div>', type('Ana')],
  [
    'text field',
    'revealed',
    '<div slTextField revealable><input slTextFieldInput type="password" @ /></div>',
    click('button'),
  ],
  ['textarea', 'value', '<textarea slTextarea @></textarea>', type('Ana', 'textarea')],
  ['toast region', 'toasts', '<sl-toast-region attach="inline" @ />', click('button'), [SAVED]],
  [
    'toggle group',
    'value',
    '<div slToggleGroup aria-label="Style" @><button slToggleGroupItem value="b">B</button></div>',
    click('button'),
  ],
];

@Component({ template: '' })
class Host {
  readonly state = signal<unknown>(undefined);
  readonly asked: ChangeRequest<unknown>[] = [];
  refuse = false;

  ask(request: ChangeRequest<unknown>) {
    this.asked.push(request);
    if (this.refuse) request.cancel();
  }
}

describe('a two-way binding', () => {
  beforeEach(layout);

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    TestBed.resetTestingModule();
    document.querySelectorAll('.cdk-overlay-container').forEach((overlay) => overlay.remove());
  });

  it.each(named(ROWS))('writes the value of %s, not the request', async (_, row) => {
    const { act, host } = await render(row);

    await act();

    expect(host.asked).not.toHaveLength(0);
    expect(host.state()).toEqual(host.asked.at(-1)?.value);
    expect(host.state()).not.toEqual(row[4]);
  });

  it.each(named(ROWS))('leaves %s when the request is refused', async (_, row) => {
    const { act, host } = await render(row, true);

    await act();

    expect(host.asked).not.toHaveLength(0);
    expect(host.state()).toEqual(row[4]);
  });

  it.each(named(ROWS.filter((row) => row[4] === undefined)))(
    'shows %s as it opened when the value is taken back',
    async (_, row) => {
      const { act, host, root, settle } = await render(row);
      const opened = shown(root);

      await act();
      host.state.set(undefined);
      await settle();

      expect(shown(root)).toEqual(opened);
    },
  );
});

/** A clamped description draws its control only when its text is taller than the clamp. */
function layout() {
  const computedStyle = window.getComputedStyle.bind(window);
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(200);
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.spyOn(window, 'getComputedStyle').mockImplementation((element, pseudo) =>
    Object.defineProperty(computedStyle(element, pseudo), 'lineHeight', {
      configurable: true,
      value: '20px',
    }),
  );
}

function named(rows: readonly Row[]) {
  return rows.map((row) => [`${row[0]} [(${row[1]})]`, row] as const);
}

async function render([, input, template, act, start]: Row, refuse = false) {
  const pair = `[(${input})]="state" (${input}ChangeRequest)="ask($event)"`;
  TestBed.overrideComponent(Host, {
    set: { imports: directives(), template: template.replace('@', pair) },
  });
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.state.set(start);
  fixture.componentInstance.refuse = refuse;
  document.body.append(fixture.nativeElement as HTMLElement);
  const root = fixture.nativeElement as HTMLElement;
  const settle = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  };
  await settle();

  return {
    act: () => {
      act(root);

      return settle();
    },
    host: fixture.componentInstance,
    root,
    settle,
  };
}

function directives(): Type<unknown>[] {
  return FAMILIES.flatMap((family) => Object.values(family)).filter(
    (value): value is Type<unknown> =>
      typeof value === 'function' && ('ɵcmp' in value || 'ɵdir' in value),
  );
}

/** What the elements say of the value: their state attributes, and what the inputs hold. */
function shown(root: HTMLElement): string[] {
  return [...root.querySelectorAll('*')].map((element) => {
    const held =
      element instanceof HTMLInputElement
        ? [element.value, String(element.checked)]
        : [element instanceof HTMLTextAreaElement ? element.value : ''];

    return [element.tagName, ...SHOWN.map((name) => element.getAttribute(name)), ...held].join('|');
  });
}

function query(root: HTMLElement, selector: string): HTMLElement {
  const found = root.querySelector<HTMLElement>(selector);
  if (found === null) throw new Error(`Nothing matches ${selector} in ${root.innerHTML}`);

  return found;
}

function click(selector: string): Act {
  return (root) => query(root, selector).click();
}

function type(text: string, selector = 'input'): Act {
  return (root) => {
    const field = query(root, selector) as HTMLInputElement;
    field.focus();
    field.value = text;
    field.dispatchEvent(
      new InputEvent('input', { bubbles: true, data: text, inputType: 'insertText' }),
    );
  };
}

/** A color is written whole: the field takes it with Enter. */
function enter(text: string, selector: string): Act {
  return (root) => {
    type(text, selector)(root);
    key('Enter', selector)(root);
  };
}

function key(name: string, selector: string): Act {
  return (root) => {
    const target = query(root, selector);
    target.focus();
    target.dispatchEvent(
      new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: name }),
    );
  };
}

function focus(segment: number): Act {
  return (root) => root.querySelectorAll<HTMLElement>(SEGMENT)[segment]?.focus();
}
