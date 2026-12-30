import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import * as actionBar from '@slotted/angular/action-bar';
import * as actionSheet from '@slotted/angular/action-sheet';
import * as alert from '@slotted/angular/alert';
import * as amount from '@slotted/angular/amount';
import * as appShell from '@slotted/angular/app-shell';
import * as attachment from '@slotted/angular/attachment';
import * as avatar from '@slotted/angular/avatar';
import * as badge from '@slotted/angular/badge';
import * as breadcrumb from '@slotted/angular/breadcrumb';
import * as buttonGroup from '@slotted/angular/button-group';
import * as carousel from '@slotted/angular/carousel';
import * as cascader from '@slotted/angular/cascader';
import * as chart from '@slotted/angular/chart';
import * as checkbox from '@slotted/angular/checkbox';
import * as checkboxGroup from '@slotted/angular/checkbox-group';
import * as collapsible from '@slotted/angular/collapsible';
import * as colorPicker from '@slotted/angular/color-picker';
import * as combobox from '@slotted/angular/combobox';
import * as commandPalette from '@slotted/angular/command-palette';
import * as contextMenu from '@slotted/angular/context-menu';
import * as currencyField from '@slotted/angular/currency-field';
import * as dashboardGrid from '@slotted/angular/dashboard-grid';
import * as dataGrid from '@slotted/angular/data-grid';
import * as dataList from '@slotted/angular/data-list';
import * as dateField from '@slotted/angular/date-field';
import * as datePicker from '@slotted/angular/date-picker';
import * as dateRangePicker from '@slotted/angular/date-range-picker';
import * as datetimeField from '@slotted/angular/datetime-field';
import * as datetimePicker from '@slotted/angular/datetime-picker';
import * as datetimeRangePicker from '@slotted/angular/datetime-range-picker';
import * as descriptionList from '@slotted/angular/description-list';
import * as detailPanel from '@slotted/angular/detail-panel';
import * as dialog from '@slotted/angular/dialog';
import * as divider from '@slotted/angular/divider';
import * as drawer from '@slotted/angular/drawer';
import * as entityPicker from '@slotted/angular/entity-picker';
import * as eventCalendar from '@slotted/angular/event-calendar';
import * as fab from '@slotted/angular/fab';
import * as field from '@slotted/angular/field';
import * as fieldGroup from '@slotted/angular/field-group';
import * as filterBar from '@slotted/angular/filter-bar';
import * as floatingPanel from '@slotted/angular/floating-panel';
import * as form from '@slotted/angular/form';
import * as fullscreen from '@slotted/angular/fullscreen';
import * as icon from '@slotted/angular/icon';
import * as imageCropper from '@slotted/angular/image-cropper';
import * as importExportCenter from '@slotted/angular/import-export-center';
import * as inlineMessage from '@slotted/angular/inline-message';
import * as link from '@slotted/angular/link';
import * as list from '@slotted/angular/list';
import * as listItem from '@slotted/angular/list-item';
import * as listbox from '@slotted/angular/listbox';
import * as menu from '@slotted/angular/menu';
import * as message from '@slotted/angular/message';
import * as messageScroller from '@slotted/angular/message-scroller';
import * as multiSelect from '@slotted/angular/multi-select';
import * as navigationMenu from '@slotted/angular/navigation-menu';
import * as notificationCenter from '@slotted/angular/notification-center';
import * as numberField from '@slotted/angular/number-field';
import * as otpInput from '@slotted/angular/otp-input';
import * as page from '@slotted/angular/page';
import * as pageHeader from '@slotted/angular/page-header';
import * as pagination from '@slotted/angular/pagination';
import * as phoneField from '@slotted/angular/phone-field';
import * as popover from '@slotted/angular/popover';
import * as progressIndicator from '@slotted/angular/progress-indicator';
import * as promptComposer from '@slotted/angular/prompt-composer';
import * as radioGroup from '@slotted/angular/radio-group';
import * as rating from '@slotted/angular/rating';
import * as relativeTime from '@slotted/angular/relative-time';
import * as resultState from '@slotted/angular/result-state';
import * as savedViews from '@slotted/angular/saved-views';
import * as section from '@slotted/angular/section';
import * as segmentedControl from '@slotted/angular/segmented-control';
import * as select from '@slotted/angular/select';
import * as sideNavigation from '@slotted/angular/side-navigation';
import * as skeleton from '@slotted/angular/skeleton';
import * as slider from '@slotted/angular/slider';
import * as sparkline from '@slotted/angular/sparkline';
import * as splitButton from '@slotted/angular/split-button';
import * as splitter from '@slotted/angular/splitter';
import * as statCard from '@slotted/angular/stat-card';
import * as statusIndicator from '@slotted/angular/status-indicator';
import * as stepper from '@slotted/angular/stepper';
import * as switches from '@slotted/angular/switch';
import * as tabBar from '@slotted/angular/tab-bar';
import * as table from '@slotted/angular/table';
import * as tableOfContents from '@slotted/angular/table-of-contents';
import * as tabs from '@slotted/angular/tabs';
import * as tag from '@slotted/angular/tag';
import * as tagsInput from '@slotted/angular/tags-input';
import * as textField from '@slotted/angular/text-field';
import * as textarea from '@slotted/angular/textarea';
import * as timeField from '@slotted/angular/time-field';
import * as timePicker from '@slotted/angular/time-picker';
import * as timeRangePicker from '@slotted/angular/time-range-picker';
import * as timeline from '@slotted/angular/timeline';
import * as timer from '@slotted/angular/timer';
import * as toggle from '@slotted/angular/toggle';
import * as toggleGroup from '@slotted/angular/toggle-group';
import * as toolbar from '@slotted/angular/toolbar';
import * as topNavigation from '@slotted/angular/top-navigation';
import * as tour from '@slotted/angular/tour';
import * as tracker from '@slotted/angular/tracker';
import * as transfer from '@slotted/angular/transfer';
import * as tree from '@slotted/angular/tree';
import * as upload from '@slotted/angular/upload';
import * as wizard from '@slotted/angular/wizard';
import { emptyGridView } from '@slotted/core/grid';
import { afterEach, describe, expect, it } from 'vitest';

type Attribute = 'aria-label' | 'aria-labelledby' | 'aria-describedby';

/** The same, with the attribute and the value written in it. */
type AttributeRow = readonly [
  part: string,
  attribute: string,
  value: string,
  template: string,
  target: string,
];

/** A part drawn with `@` where the application writes the attribute, and the element that carries it. */
type Row = readonly [part: string, template: string, target: string];

/**
 * A name or a description reaches the element that carries it in every form a template has. A
 * family with a word of its own for the attribute wrote it over the bound one, so a name that came
 * from data or from a translation was not read.
 */
describe.each<[Attribute, Row[]]>([
  ['aria-label', labels()],
  ['aria-labelledby', references()],
  ['aria-describedby', descriptions()],
])('%s, written by the application', (attribute, rows) => {
  afterEach(reset);

  it.each(
    rows.flatMap(([part, template, target]) =>
      [`${attribute}="written"`, `[attr.${attribute}]="name()"`, `[${attribute}]="name()"`].map(
        (form) => ({ part, form, template: template.replaceAll('@', form), target }),
      ),
    ),
  )('$part reads $form', async ({ template, target }) => {
    await render(template);

    const element = document.querySelector(target);

    expect(element !== null, `nothing matches ${target}`).toBe(true);
    expect(element!.getAttribute(attribute)?.split(' ')).toContain('written');
    if (attribute === 'aria-label') expect(element!.getAttribute('aria-labelledby')).toBeNull();
  });
});

/**
 * The same for every other attribute a component has a value of its own for. An `id` also names the
 * parts around it: what points at the written one is the same in every form.
 */
describe('an attribute written by the application', () => {
  afterEach(reset);

  it.each(
    attributes().flatMap(([part, attribute, value, template, target]) =>
      forms(attribute, value).map((form) => ({ part, attribute, value, form, template, target })),
    ),
  )('$part reads $form', async ({ attribute, value, form, template, target }) => {
    await render(template.replaceAll('@', `${attribute}="${value}"`), value);
    const stated = pointers(value);
    reset();

    await render(template.replaceAll('@', form), value);

    const element = document.querySelector(target);
    expect(element !== null, `nothing matches ${target}`).toBe(true);
    expect(element!.getAttribute(attribute)).toBe(value);
    expect(pointers(value)).toEqual(stated);
    if (attribute !== 'id') return;

    expect(document.querySelectorAll(`[id="${value}"]`)).toHaveLength(1);
    expect(dangling()).toEqual([]);
  });
});

/** Controls made of other controls keep the ids of those inside. */
describe('a field around a control with no id of its own', () => {
  afterEach(reset);

  it('follows the control that is on the page', async () => {
    const fixture = await render(
      `<div slField>
        <label slFieldLabel>Name</label>
        @if (name() === 'written') {
          <input slFieldControl id="first" />
        } @else {
          <input slFieldControl id="second" />
        }
      </div>`,
    );
    const label = document.querySelector<HTMLLabelElement>('[slFieldLabel]')!;
    expect(label.htmlFor).toBe('first');

    fixture.componentInstance.name.set('other');
    await fixture.whenStable();

    expect(label.htmlFor).toBe('second');
  });

  it.each([
    '<sl-cascader [getChildren]="none" [getKey]="keyOf" [getLabel]="keyOf" [nodes]="items()" />',
    '<div slDatePicker></div>',
    '<div slDateRangePicker></div>',
    '<div slDateTimePicker></div>',
    '<div slDateTimeRangePicker></div>',
    '<sl-phone-field />',
    '<div slTimePicker></div>',
    '<div slTimeRangePicker></div>',
  ])('leaves its label on the control: %s', async (control) => {
    await render(
      `<div slField>
        <label slFieldLabel>Name</label>
        ${control}
        <span slFieldDescription>Help</span>
      </div>`,
    );

    const label = document.querySelector<HTMLLabelElement>('[slFieldLabel]')!;
    const help = document.querySelector('[slInlineMessage]')!;
    expect(document.querySelectorAll(`[id="${label.htmlFor}"]`)).toHaveLength(1);
    /* A name written in `aria-label` hides the one a `label` gives. */
    const named = `[aria-labelledby~="${label.id}"], [id="${label.htmlFor}"]:not([aria-label])`;
    expect(document.querySelector(named) !== null).toBe(true);
    expect(document.querySelector(`[aria-describedby~="${help.id}"]`) !== null).toBe(true);
    expect(dangling()).toEqual([]);
  });
});

/** A button the page turned off is off, whatever the component around it allows. */
describe('a button the page disables', () => {
  afterEach(reset);

  it.each(
    buttons().flatMap(([target, template]) =>
      ['disabled', `[disabled]="name() === 'written'"`].map((form) => ({
        target,
        form,
        template: template.replace('@', form),
      })),
    ),
  )('$target reads $form', async ({ target, template }) => {
    await render(template);

    const button = document.querySelector<HTMLButtonElement>(`button[${target}]`);

    expect(button !== null).toBe(true);
    expect(button!.disabled).toBe(true);
  });
});

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Screen {
  readonly name = signal('written');
  readonly items = signal<unknown[]>([]);
  readonly columns = signal([{ key: 'id', label: 'Number' }]);
  readonly cells = signal([{ id: 'id', label: 'Number', kind: 'text' }]);
  readonly rows = signal([{ id: 'NW-1' }]);
  readonly fields = signal([{ id: 'status', label: 'Status', type: 'text' }]);
  readonly steps = signal([{ id: 'one', title: 'One', description: 'The first.' }]);
  readonly entries = signal([{ id: 'first', label: 'First', level: 2 }]);
  readonly file = signal({ name: 'claim.pdf', size: 1200, type: 'application/pdf' });
  readonly view = emptyGridView();
  readonly none = () => [];
  readonly keyOf = String;
  readonly layout = signal([{ value: 'orders', column: 1, row: 1, columns: 6, rows: 2 }]);
}

async function render(template: string, value = 'written') {
  TestBed.overrideComponent(Screen, { set: { imports: directives(), template } });
  const fixture = TestBed.createComponent(Screen);
  fixture.componentInstance.name.set(value);
  document.body.append(fixture.nativeElement as HTMLElement);
  fixture.detectChanges();
  await fixture.whenStable();

  return fixture;
}

function reset() {
  TestBed.resetTestingModule();
  document.querySelectorAll('.cdk-overlay-container').forEach((overlay) => overlay.remove());
}

/** The property form is for the attributes an element has a property for, by the same name. */
function forms(attribute: string, value: string): string[] {
  return [
    `${attribute}="${value}"`,
    `[attr.${attribute}]="name()"`,
    ...(['id', 'title', 'dir'].includes(attribute) ? [`[${attribute}]="name()"`] : []),
  ];
}

/** Each attribute that points at an id made of the value, by part. */
function pointers(value: string): string[] {
  return ['for', 'aria-labelledby', 'aria-describedby', 'aria-controls'].flatMap((name) =>
    [...document.querySelectorAll(`[${name}]`)]
      .filter((element) => element.getAttribute(name)!.includes(value))
      .map(
        (element) => `${element.getAttribute('data-part')} ${name}=${element.getAttribute(name)}`,
      ),
  );
}

/** Each reference to an id that no element has. */
function dangling(): string[] {
  const described = ['aria-labelledby', 'aria-describedby'].flatMap((name) =>
    [...document.querySelectorAll(`[${name}]`)].flatMap((element) =>
      element.getAttribute(name)!.split(' ').filter(Boolean),
    ),
  );
  /* A set is named by the id of its label, whose `for` has no one control to reach. */
  const labels = [...document.querySelectorAll<HTMLLabelElement>('label[for]')]
    .filter((label) => !described.includes(label.id))
    .map((label) => label.htmlFor);
  const links = [...document.querySelectorAll('[data-part="skip"] a')].map((link) =>
    link.getAttribute('href')!.slice(1),
  );

  return [...described, ...labels, ...links].filter((id) => document.getElementById(id) === null);
}

/** The buttons that carry a `disabled` of the component around them, by selector. */
function buttons(): (readonly [target: string, template: string])[] {
  return [
    [
      'slAttachmentTrigger',
      '<div slAttachment [file]="file()"><button slAttachmentTrigger @></button></div>',
    ],
    [
      'slAttachmentAction',
      '<div slAttachment [file]="file()"><button slAttachmentAction aria-label="Open" @></button></div>',
    ],
    [
      'slAttachmentRemove',
      '<div slAttachment [file]="file()"><button slAttachmentRemove @></button></div>',
    ],
    [
      'slCollapsibleTrigger',
      '<div slCollapsible><button slCollapsibleTrigger @>Delivery</button><div slCollapsiblePanel></div></div>',
    ],
    [
      'slCollapsibleMore',
      '<div slCollapsible><div slCollapsiblePanel>Delivery</div><button slCollapsibleMore @></button></div>',
    ],
    [
      'slCommandPaletteTrigger',
      '<sl-command-palette #palette [items]="[]" /><button slCommandPaletteTrigger [slCommandPaletteTrigger]="palette" @>Search</button>',
    ],
    [
      'slImageCropperRotate',
      '<div slImageCropper src="a.png"><button slImageCropperRotate @></button></div>',
    ],
    [
      'slImageCropperFlip',
      '<div slImageCropper src="a.png"><button slImageCropperFlip @></button></div>',
    ],
    [
      'slListItemContent',
      '<ul slList><li slListItem><button slListItemContent @>Invoice</button></li></ul>',
    ],
    [
      'slNavigationMenuTrigger',
      '<nav slNavigationMenu><ul slNavigationMenuList><li slNavigationMenuItem value="a"><button slNavigationMenuTrigger @>Products</button></li></ul></nav>',
    ],
    [
      'slTopNavigationTrigger',
      '<header slTopNavigation><nav slTopNavigationNav><ul slTopNavigationList><li slTopNavigationItem value="a"><button slTopNavigationTrigger @>Fleet</button></li></ul></nav></header>',
    ],
    [
      'slPromptComposerAttach',
      '<form slPromptComposer><button slPromptComposerAttach @></button></form>',
    ],
    [
      'slPromptComposerDictate',
      '<form slPromptComposer><button slPromptComposerDictate @></button></form>',
    ],
    [
      'slPromptComposerSubmit',
      '<form slPromptComposer defaultValue="Hello"><textarea slPromptComposerInput></textarea><button slPromptComposerSubmit @></button></form>',
    ],
    [
      'slSideNavigationTrigger',
      '<nav slSideNavigation><ul slSideNavigationList><li slSideNavigationItem value="a"><button slSideNavigationTrigger @>Reports</button></li></ul></nav>',
    ],
    [
      'slStepperNext',
      '<div slStepper><ol slStepperList><li slStepperStep label="One"></li><li slStepperStep label="Two"></li></ol><button slStepperNext @>Next</button></div>',
    ],
    [
      'slStepperPrevious',
      '<div slStepper [defaultStep]="1"><ol slStepperList><li slStepperStep label="One"></li><li slStepperStep label="Two"></li></ol><button slStepperPrevious @>Back</button></div>',
    ],
    ['slTagBody', '<span slTag><button slTagBody @>Design</button></span>'],
    [
      'slTagRemove',
      '<span slTag removable><span slTagBody>Design</span><button slTagRemove @></button></span>',
    ],
    ['slTagToggle', '<span slTag><button slTagToggle @>Open</button></span>'],
  ];
}

/** Every component and directive the modules above export. */
function directives(): Type<unknown>[] {
  return MODULES.flatMap((module) =>
    Object.values(module).filter(
      (value): value is Type<unknown> =>
        typeof value === 'function' && ('ɵcmp' in value || 'ɵdir' in value),
    ),
  );
}

const MODULES: object[] = [
  actionBar,
  actionSheet,
  alert,
  amount,
  appShell,
  attachment,
  avatar,
  badge,
  breadcrumb,
  buttonGroup,
  carousel,
  cascader,
  chart,
  checkbox,
  checkboxGroup,
  collapsible,
  colorPicker,
  combobox,
  commandPalette,
  contextMenu,
  currencyField,
  dashboardGrid,
  dataGrid,
  dataList,
  dateField,
  datePicker,
  dateRangePicker,
  datetimeField,
  datetimePicker,
  datetimeRangePicker,
  descriptionList,
  detailPanel,
  dialog,
  divider,
  drawer,
  entityPicker,
  eventCalendar,
  fab,
  field,
  fieldGroup,
  filterBar,
  floatingPanel,
  form,
  fullscreen,
  icon,
  imageCropper,
  importExportCenter,
  inlineMessage,
  link,
  list,
  listItem,
  listbox,
  menu,
  message,
  messageScroller,
  multiSelect,
  navigationMenu,
  notificationCenter,
  numberField,
  otpInput,
  page,
  pageHeader,
  pagination,
  phoneField,
  popover,
  progressIndicator,
  promptComposer,
  radioGroup,
  rating,
  relativeTime,
  resultState,
  savedViews,
  section,
  segmentedControl,
  select,
  sideNavigation,
  skeleton,
  slider,
  sparkline,
  splitButton,
  splitter,
  statCard,
  statusIndicator,
  stepper,
  switches,
  tabBar,
  table,
  tableOfContents,
  tabs,
  tag,
  tagsInput,
  textField,
  textarea,
  timeField,
  timePicker,
  timeRangePicker,
  timeline,
  timer,
  toggle,
  toggleGroup,
  toolbar,
  topNavigation,
  tour,
  tracker,
  transfer,
  tree,
  upload,
  wizard,
];

function attributes(): AttributeRow[] {
  return [
    [
      'app-shell-nav',
      'id',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav @></nav><main slAppShellMain ></main><aside slAppShellAside ></aside><button slAppShellNavToggle ></button><button slAppShellAsideToggle ></button></div>',
      '[slAppShellNav]',
    ],
    [
      'app-shell-main',
      'id',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain @></main><aside slAppShellAside ></aside><button slAppShellNavToggle ></button><button slAppShellAsideToggle ></button></div>',
      '[slAppShellMain]',
    ],
    [
      'app-shell-aside',
      'id',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain ></main><aside slAppShellAside @></aside><button slAppShellNavToggle ></button><button slAppShellAsideToggle ></button></div>',
      '[slAppShellAside]',
    ],
    [
      'app-shell-nav-toggle',
      'id',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain ></main><aside slAppShellAside ></aside><button slAppShellNavToggle @></button><button slAppShellAsideToggle ></button></div>',
      '[slAppShellNavToggle]',
    ],
    [
      'app-shell-aside-toggle',
      'id',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain ></main><aside slAppShellAside ></aside><button slAppShellNavToggle ></button><button slAppShellAsideToggle @></button></div>',
      '[slAppShellAsideToggle]',
    ],
    [
      'app-shell-nav-toggle',
      'aria-controls',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain ></main><aside slAppShellAside ></aside><button slAppShellNavToggle @></button><button slAppShellAsideToggle ></button></div>',
      '[slAppShellNavToggle]',
    ],
    [
      'app-shell-aside-toggle',
      'aria-controls',
      'written',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain ></main><aside slAppShellAside ></aside><button slAppShellNavToggle ></button><button slAppShellAsideToggle @></button></div>',
      '[slAppShellAsideToggle]',
    ],
    [
      'app-shell-main',
      'aria-busy',
      'true',
      '<div slAppShell [asideOpen]="true"><nav slAppShellNav ></nav><main slAppShellMain @></main><aside slAppShellAside ></aside><button slAppShellNavToggle ></button><button slAppShellAsideToggle ></button></div>',
      '[slAppShellMain]',
    ],
    [
      'attachment-detail',
      'id',
      'written',
      '<div slAttachment [file]="file()"><a slAttachmentTrigger href="#a"></a><p slAttachmentDetail @>Late</p></div>',
      '[slAttachmentDetail]',
    ],
    [
      'attachment-message',
      'id',
      'written',
      '<div slAttachment [file]="file()"><a slAttachmentTrigger href="#a"></a><p slAttachmentMessage @>Late</p></div>',
      '[slAttachmentMessage]',
    ],
    [
      'attachment-filename',
      'id',
      'written',
      '<div slAttachment [file]="file()"><div slAttachmentContent><span slAttachmentFilename @></span></div><a slAttachmentTrigger href="#a" ></a></div>',
      '[slAttachmentFilename]',
    ],
    [
      'attachment-filename',
      'dir',
      'rtl',
      '<div slAttachment [file]="file()"><div slAttachmentContent><span slAttachmentFilename @></span></div><a slAttachmentTrigger href="#a" ></a></div>',
      '[slAttachmentFilename]',
    ],
    [
      'attachment-trigger',
      'title',
      'written',
      '<div slAttachment [file]="file()"><div slAttachmentContent><span slAttachmentFilename ></span></div><a slAttachmentTrigger href="#a" @></a></div>',
      '[slAttachmentTrigger]',
    ],
    [
      'attachment-trigger',
      'type',
      'submit',
      '<div slAttachment [file]="file()"><button slAttachmentTrigger @></button></div>',
      '[slAttachmentTrigger]',
    ],
    [
      'attachment-action',
      'type',
      'submit',
      '<div slAttachment [file]="file()"><button slAttachmentAction @></button></div>',
      '[slAttachmentAction]',
    ],
    ['attachment-group', 'tabindex', '3', '<div slAttachmentGroup @></div>', '[slAttachmentGroup]'],
    ['checkbox', 'id', 'written', '<button slCheckbox @>Send</button>', '[slCheckbox] input'],
    ['checkbox', 'required', '', '<button slCheckbox @>Send</button>', '[slCheckbox] input'],
    ['switch', 'id', 'written', '<button slSwitch @>Send</button>', '[slSwitch] input'],
    ['switch', 'required', '', '<button slSwitch @>Send</button>', '[slSwitch] input'],
    [
      'radio',
      'id',
      'written',
      '<div slRadioGroup><label slRadio value="a" @>A</label></div>',
      '[slRadio] input',
    ],
    [
      'segment',
      'id',
      'written',
      '<div slSegmentedControl aria-label="Period"><label slSegment value="day" @>Day</label></div>',
      '[slSegment] input',
    ],
    [
      'combobox',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><sl-combobox [items]="items()" @ /></div>',
      'sl-combobox input',
    ],
    [
      'multi-select',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><sl-multi-select [items]="items()" @ /></div>',
      'sl-multi-select [role="combobox"]',
    ],
    [
      'entity-picker',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><sl-entity-picker [items]="[]" @ /></div>',
      'sl-entity-picker [role="combobox"]',
    ],
    [
      'tags-input',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><sl-tags-input @ /></div>',
      'sl-tags-input input',
    ],
    [
      'slider',
      'id',
      'written',
      '<div slSlider aria-label="Volume" [defaultValue]="4" @></div>',
      '[slSlider] input',
    ],
    [
      'command-palette',
      'id',
      'written',
      '<sl-command-palette [items]="[]" @ />',
      'sl-command-palette',
    ],
    [
      'context-menu-trigger',
      'id',
      'written',
      '<div [slContextMenuTriggerFor]="more" @>Row</div><sl-menu #more><button slMenuItem>Copy</button></sl-menu>',
      '[data-ui="context-menu"]',
    ],
    [
      'date-field',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slDateField @></div></div>',
      '[slDateField] [role="group"]',
    ],
    [
      'datetime-field',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slDateTimeField @></div></div>',
      '[slDateTimeField] [role="group"]',
    ],
    [
      'time-field',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slTimeField @></div></div>',
      '[slTimeField] [role="group"]',
    ],
    [
      'description-list-term',
      'id',
      'written',
      '<div slDescriptionList><div slDescriptionListItem><dt slDescriptionListTerm @>Name</dt><dd slDescriptionListAction>Change</dd></div></div>',
      '[slDescriptionListTerm]',
    ],
    [
      'field',
      'id',
      'written',
      '<div slField @><label slFieldLabel>Name</label><input slFieldControl /><span slFieldDescription>Help.</span></div>',
      '[slField]',
    ],
    [
      'field with a select',
      'id',
      'written',
      '<div slField @><label slFieldLabel>Name</label><sl-select [items]="items()" /></div>',
      '[slField]',
    ],
    [
      'field with a checkbox',
      'id',
      'written',
      '<div slField @><label slFieldLabel>Name</label><button slCheckbox>Send</button></div>',
      '[slField]',
    ],
    [
      'upload in a field',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slUpload @></div></div>',
      '[slUpload] input[type="file"]',
    ],
    [
      'checkbox in a field',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><button slCheckbox @>Send</button></div>',
      '[slCheckbox] input',
    ],
    [
      'field-label',
      'id',
      'written',
      '<div slField><label slFieldLabel @>Name</label><div slCheckboxGroup></div></div>',
      '[slFieldLabel]',
    ],
    [
      'field-label',
      'for',
      'written',
      '<div slField><label slFieldLabel @>Name</label></div>',
      '[slFieldLabel]',
    ],
    [
      'field-indicator',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl /><span slFieldIndicator @></span></div>',
      '[slFieldIndicator]',
    ],
    [
      'field-counter',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl /><span slFieldCounter @></span></div>',
      '[slFieldCounter]',
    ],
    [
      'field-action',
      'type',
      'submit',
      '<div slField><label slFieldLabel>Name</label><button slFieldAction @></button></div>',
      '[slFieldAction]',
    ],
    [
      'field-group',
      'id',
      'written',
      '<fieldset slFieldGroup @><legend slFieldGroupLegend>Address</legend></fieldset>',
      '[slFieldGroup]',
    ],
    [
      'field-group-legend',
      'id',
      'written',
      '<fieldset slFieldGroup><legend slFieldGroupLegend @>Address</legend><div slRadioGroup></div></fieldset>',
      '[slFieldGroupLegend]',
    ],
    [
      'field-control',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl @ /></div>',
      '[slFieldControl]',
    ],
    [
      'field-control',
      'aria-invalid',
      'true',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl @ /></div>',
      '[slFieldControl]',
    ],
    [
      'field-control',
      'aria-required',
      'true',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl @ /></div>',
      '[slFieldControl]',
    ],
    [
      'field-control',
      'disabled',
      '',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl @ /></div>',
      '[slFieldControl]',
    ],
    [
      'field-control',
      'readonly',
      '',
      '<div slField><label slFieldLabel>Name</label><input slFieldControl @ /></div>',
      '[slFieldControl]',
    ],
    [
      'text-field-input',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'text-field-input',
      'aria-invalid',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'text-field-input',
      'aria-required',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'text-field-input',
      'readonly',
      '',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'number-field-input',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput @ /></div></div>',
      '[slNumberFieldInput]',
    ],
    [
      'number-field-input',
      'aria-invalid',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput @ /></div></div>',
      '[slNumberFieldInput]',
    ],
    [
      'number-field-input',
      'aria-required',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput @ /></div></div>',
      '[slNumberFieldInput]',
    ],
    [
      'number-field-input',
      'readonly',
      '',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput @ /></div></div>',
      '[slNumberFieldInput]',
    ],
    [
      'currency-field-input',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      '[slCurrencyFieldInput]',
    ],
    [
      'currency-field-input',
      'aria-invalid',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      '[slCurrencyFieldInput]',
    ],
    [
      'currency-field-input',
      'aria-required',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      '[slCurrencyFieldInput]',
    ],
    [
      'currency-field-input',
      'readonly',
      '',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      '[slCurrencyFieldInput]',
    ],
    [
      'otp-input-control',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'otp-input-control',
      'aria-invalid',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'otp-input-control',
      'aria-required',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'otp-input-control',
      'readonly',
      '',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'textarea',
      'id',
      'written',
      '<div slField><label slFieldLabel>Name</label><textarea slTextarea @></textarea></div>',
      '[slTextarea]',
    ],
    [
      'textarea',
      'aria-invalid',
      'true',
      '<div slField><label slFieldLabel>Name</label><textarea slTextarea @></textarea></div>',
      '[slTextarea]',
    ],
    [
      'textarea',
      'aria-required',
      'true',
      '<div slField><label slFieldLabel>Name</label><textarea slTextarea @></textarea></div>',
      '[slTextarea]',
    ],
    [
      'textarea',
      'readonly',
      '',
      '<div slField><label slFieldLabel>Name</label><textarea slTextarea @></textarea></div>',
      '[slTextarea]',
    ],
    [
      'text-field-input',
      'inputmode',
      'numeric',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'text-field-input',
      'autocomplete',
      'email',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'text-field-input',
      'maxlength',
      '7',
      '<div slField><label slFieldLabel>Name</label><div slTextField><input slTextFieldInput @ /></div></div>',
      '[slTextFieldInput]',
    ],
    [
      'number-field-input',
      'inputmode',
      'text',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput @ /></div></div>',
      '[slNumberFieldInput]',
    ],
    [
      'currency-field-input',
      'inputmode',
      'text',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      '[slCurrencyFieldInput]',
    ],
    [
      'currency-field-input',
      'autocomplete',
      'on',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      '[slCurrencyFieldInput]',
    ],
    [
      'otp-input-control',
      'inputmode',
      'text',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'otp-input-control',
      'autocomplete',
      'on',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'otp-input-control',
      'spellcheck',
      'true',
      '<div slField><label slFieldLabel>Name</label><div slOtpInput><input slOtpInputControl @ /></div></div>',
      '[slOtpInputControl]',
    ],
    [
      'textarea',
      'maxlength',
      '7',
      '<div slField><label slFieldLabel>Name</label><textarea slTextarea @></textarea></div>',
      '[slTextarea]',
    ],
    [
      'number-field-input',
      'name',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput @ /></div></div>',
      'input[type="hidden"]',
    ],
    [
      'number-field-input',
      'form',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slNumberField><input slNumberFieldInput name="amount" @ /></div></div>',
      'input[type="hidden"]',
    ],
    [
      'currency-field-input',
      'name',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div></div>',
      'input[type="hidden"]',
    ],
    [
      'currency-field-input',
      'form',
      'written',
      '<div slField><label slFieldLabel>Name</label><div slCurrencyField><input slCurrencyFieldInput currency="USD" name="amount" @ /></div></div>',
      'input[type="hidden"]',
    ],
    [
      'slider',
      'name',
      'written',
      '<div slSlider aria-label="Volume" [defaultValue]="4" @></div>',
      '[slSlider] input',
    ],
    [
      'slider',
      'form',
      'written',
      '<div slSlider aria-label="Volume" [defaultValue]="4" @></div>',
      '[slSlider] input',
    ],
    [
      'slider',
      'aria-invalid',
      'true',
      '<div slSlider aria-label="Volume" [defaultValue]="4" @></div>',
      '[slSlider] [aria-invalid]',
    ],
    [
      'slider',
      'aria-required',
      'true',
      '<div slSlider aria-label="Volume" [defaultValue]="4" @></div>',
      '[slSlider] [aria-required]',
    ],
    [
      'inline-message',
      'id',
      'written',
      '<p slInlineMessage live="polite" @>Saved.</p>',
      '[slInlineMessage]',
    ],
    ['inline-message', 'role', 'note', '<p slInlineMessage @>Saved.</p>', '[slInlineMessage]'],
    [
      'list-section-label',
      'id',
      'written',
      '<div slList><section slListSection><h3 slListSectionLabel @>Today</h3><ul slListSectionList></ul></section></div>',
      '[slListSectionLabel]',
    ],
    [
      'list-section-list',
      'role',
      'group',
      '<div slList><section slListSection><ul slListSectionList @></ul></section></div>',
      '[slListSectionList]',
    ],
    ['list', 'role', 'group', '<ul slList @></ul>', '[slList]'],
    [
      'bubble-content',
      'id',
      'written',
      '<div slBubble><div slBubbleContent @></div></div>',
      '[slBubbleContent]',
    ],
    [
      'message-author',
      'id',
      'written',
      '<article slMessage><div slMessageHeader><span slMessageAuthor @>Ana</span></div></article>',
      '[slMessageAuthor]',
    ],
    [
      'navigation-menu-group-label',
      'id',
      'written',
      '<nav slNavigationMenu><ul slNavigationMenuList><li slNavigationMenuItem value="a"><button slNavigationMenuTrigger>Products</button><div slNavigationMenuContent><div slNavigationMenuGroup><h3 slNavigationMenuGroupLabel @>All</h3></div></div></li></ul></nav>',
      '[slNavigationMenuGroupLabel]',
    ],
    [
      'navigation-menu-link',
      'aria-current',
      'page',
      '<nav slNavigationMenu><a slNavigationMenuLink href="#a" @>A</a></nav>',
      '[slNavigationMenuLink]',
    ],
    [
      'prompt-composer-input',
      'id',
      'written',
      '<form slPromptComposer><textarea slPromptComposerInput @></textarea></form>',
      '[slPromptComposerInput]',
    ],
    [
      'prompt-composer-input',
      'dir',
      'rtl',
      '<form slPromptComposer><textarea slPromptComposerInput @></textarea></form>',
      '[slPromptComposerInput]',
    ],
    [
      'prompt-composer-input',
      'maxlength',
      '7',
      '<form slPromptComposer><textarea slPromptComposerInput @></textarea></form>',
      '[slPromptComposerInput]',
    ],
    [
      'prompt-composer-action',
      'type',
      'submit',
      '<form slPromptComposer><button slPromptComposerAction @></button></form>',
      '[slPromptComposerAction]',
    ],
    [
      'text-field-action',
      'type',
      'submit',
      '<div slTextField><input slTextFieldInput /><button slTextFieldAction @></button></div>',
      '[slTextFieldAction]',
    ],
    [
      'result-state-title',
      'id',
      'written',
      '<section slResultState><div slResultStateTitle @>Sent</div></section>',
      '[slResultStateTitle]',
    ],
    ['result-state', 'tabindex', '3', '<section slResultState @></section>', '[slResultState]'],
    [
      'section',
      'id',
      'written',
      '<section slSection @><h2 slSectionHeading>Orders</h2></section>',
      '[slSection]',
    ],
    [
      'stat-card-label',
      'id',
      'written',
      '<div slStatCard><span slStatCardLabel @>Orders</span></div>',
      '[slStatCardLabel]',
    ],
    ['upload', 'id', 'written', '<div slUpload @></div>', '[slUpload] input[type="file"]'],
    ['action-bar', 'role', 'note', '<div slActionBar aria-label="Bulk" @></div>', '[slActionBar]'],
    ['avatar', 'role', 'note', '<span slAvatar name="Ada" @></span>', '[slAvatar]'],
    ['badge', 'role', 'note', '<span slBadge @>New</span>', '[slBadge]'],
    [
      'button-group',
      'role',
      'note',
      '<div slButtonGroup aria-label="Move" @></div>',
      '[slButtonGroup]',
    ],
    ['checkbox-group', 'role', 'note', '<div slCheckboxGroup @></div>', '[slCheckboxGroup]'],
    ['icon', 'role', 'note', '<span slIcon aria-label="Paid" @></span>', '[slIcon]'],
    ['listbox', 'role', 'note', '<div slListbox aria-label="Place" @></div>', '[slListbox]'],
    ['page', 'role', 'note', '<div slPage @></div>', '[slPage]'],
    ['radio-group', 'role', 'note', '<div slRadioGroup @></div>', '[slRadioGroup]'],
    ['rating', 'role', 'note', '<div slRating @></div>', '[slRating]'],
    [
      'segmented-control',
      'role',
      'note',
      '<div slSegmentedControl @></div>',
      '[slSegmentedControl]',
    ],
    ['divider', 'role', 'note', '<div slDivider @></div>', '[slDivider]'],
    ['split-button', 'role', 'note', '<div slSplitButton @></div>', '[slSplitButton]'],
    ['splitter', 'role', 'note', '<div slSplitter @></div>', '[slSplitter]'],
    [
      'status-indicator',
      'role',
      'note',
      '<span slStatusIndicator live="polite" @>Up</span>',
      '[slStatusIndicator]',
    ],
    ['tag-group', 'role', 'note', '<div slTagGroup @></div>', '[slTagGroup]'],
    ['tag', 'role', 'note', '<span slTag @>New</span>', '[slTag]'],
    ['toggle-group', 'role', 'note', '<div slToggleGroup @></div>', '[slToggleGroup]'],
    ['transfer', 'role', 'note', '<div slTransfer [items]="items()" @></div>', '[slTransfer]'],
    [
      'saved-views',
      'role',
      'note',
      '<sl-saved-views [builtIn]="view" [current]="view" @ />',
      'sl-saved-views',
    ],
    [
      'popover-content',
      'role',
      'note',
      '<ng-container slPopover [defaultOpen]="true"><button slPopoverTrigger>Open</button><ng-template slPopoverLayer><div slPopoverContent @></div></ng-template></ng-container>',
      '[slPopoverContent]',
    ],
    ['splitter', 'tabindex', '3', '<div slSplitter @></div>', '[slSplitter]'],
    ['splitter', 'aria-controls', 'written', '<div slSplitter @></div>', '[slSplitter]'],
    ['alert', 'tabindex', '3', '<div slAlert @></div>', '[slAlert]'],
    [
      'message-scroller-viewport',
      'tabindex',
      '3',
      '<div slMessageScroller><div slMessageScrollerViewport @></div></div>',
      '[slMessageScrollerViewport]',
    ],
    [
      'toggle-group',
      'aria-orientation',
      'vertical',
      '<div slToggleGroup @></div>',
      '[slToggleGroup]',
    ],
    [
      'amount',
      'title',
      'written',
      '<data slAmount [value]="12" currency="USD" @></data>',
      '[slAmount]',
    ],
    [
      'relative-time',
      'title',
      'written',
      '<time slRelativeTime value="2026-01-01T00:00:00Z" @></time>',
      '[slRelativeTime]',
    ],
    [
      'avatar-image',
      'alt',
      'written',
      '<span slAvatar name="Ada"><img slAvatarImage @ /></span>',
      '[slAvatarImage]',
    ],
    [
      'breadcrumb-trigger',
      'type',
      'submit',
      '<nav slBreadcrumb><ol slBreadcrumbList><li slBreadcrumbItem><button slBreadcrumbTrigger @>Orders</button></li></ol></nav>',
      '[slBreadcrumbTrigger]',
    ],
    [
      'breadcrumb-trigger',
      'aria-current',
      'page',
      '<nav slBreadcrumb><ol slBreadcrumbList><li slBreadcrumbItem><button slBreadcrumbTrigger @>Orders</button></li></ol></nav>',
      '[slBreadcrumbTrigger]',
    ],
    [
      'fullscreen-trigger',
      'type',
      'submit',
      '<div slFullscreen><button slFullscreenTrigger @></button></div>',
      '[slFullscreenTrigger]',
    ],
    ['toggle', 'type', 'submit', '<button slToggle @>Bold</button>', '[slToggle]'],
    ['link', 'tabindex', '3', '<a slLink href="#a" @>A</a>', '[slLink]'],
    ['link', 'target', 'written', '<a slLink href="https://a.test" external @>A</a>', '[slLink]'],
    ['link', 'rel', 'help', '<a slLink href="https://a.test" external @>A</a>', '[slLink]'],
    [
      'list-item',
      'aria-current',
      'page',
      '<ul slList><li slListItem @>A</li></ul>',
      '[slListItem]',
    ],
    [
      'side-navigation-link',
      'aria-current',
      'page',
      '<nav slSideNavigation><ul slSideNavigationList><li slSideNavigationItem value="a"><a slSideNavigationLink href="#a" @></a></li></ul></nav>',
      '[slSideNavigationLink]',
    ],
    [
      'top-navigation-link',
      'aria-current',
      'page',
      '<header slTopNavigation><nav slTopNavigationNav><ul slTopNavigationList><li slTopNavigationItem value="a"><a slTopNavigationLink href="#a" @>A</a></li></ul></nav></header>',
      '[slTopNavigationLink]',
    ],
    ['skeleton', 'aria-hidden', 'false', '<span slSkeleton @></span>', '[slSkeleton]'],
    [
      'progress-bar',
      'aria-hidden',
      'false',
      '<div slProgressBar decorative [value]="4" @></div>',
      '[slProgressBar]',
    ],
    [
      'timeline-item',
      'tabindex',
      '3',
      '<div slTimeline mode="feed"><div slTimelineList><article slTimelineItem title="Paid" @></article></div></div>',
      '[slTimelineItem]',
    ],
    ['form', 'novalidate', '', '<form slForm @></form>', '[slForm]'],
  ];
}

function labels(): Row[] {
  const shell = (part: string) =>
    `<div slAppShell [asideOpen]="true"><header slAppShellBanner>${part}</header><main slAppShellMain></main></div>`;
  const slides = (part: string) =>
    `<section slCarousel aria-label="Photos"><div slCarouselViewport><div slCarouselSlide>1</div><div slCarouselSlide>2</div></div>${part}</section>`;
  const header = (part: string) =>
    `<header slPageHeader><div slPageHeaderTitleArea>${part}<h1 slPageHeaderHeading>Orders</h1></div></header>`;
  const navigation = (part: string) => `<header slTopNavigation value="a">${part}</header>`;
  const sheet = (part: string) =>
    `<ng-container slPopover [defaultOpen]="true"><button slPopoverTrigger>Open</button><ng-template slPopoverLayer>${part}</ng-template></ng-container>`;

  return [
    [
      'action-bar-overflow',
      '<div slActionBar aria-label="Bulk"><sl-action-bar-overflow @ /></div>',
      'sl-action-bar-overflow button',
    ],
    ['app-shell-nav', '<div slAppShell><nav slAppShellNav @></nav></div>', '[slAppShellNav]'],
    [
      'app-shell-aside',
      '<div slAppShell [asideOpen]="true"><aside slAppShellAside @></aside></div>',
      '[slAppShellAside]',
    ],
    [
      'app-shell-aside-resizer',
      '<div slAppShell [asideOpen]="true"><aside slAppShellAside><div slAppShellAsideResizer @></div></aside></div>',
      '[slAppShellAsideResizer]',
    ],
    [
      'app-shell-aside-toggle',
      shell('<button slAppShellAsideToggle @></button>'),
      '[slAppShellAsideToggle]',
    ],
    [
      'app-shell-nav-toggle',
      shell('<button slAppShellNavToggle @></button>'),
      '[slAppShellNavToggle]',
    ],
    [
      'attachment-remove',
      '<div slAttachment [file]="file()"><button slAttachmentRemove @></button></div>',
      '[slAttachmentRemove]',
    ],
    ['breadcrumb', '<nav slBreadcrumb @></nav>', '[slBreadcrumb]'],
    ['bubble-typing', '<div slBubble><span slBubbleTyping @></span></div>', '[slBubbleTyping]'],
    ['bubble-retry', '<div slBubble><button slBubbleRetry @></button></div>', '[slBubbleRetry]'],
    [
      'bubble-reactions',
      '<div slBubble><div slBubbleReactions @></div></div>',
      '[slBubbleReactions]',
    ],
    [
      'carousel-viewport',
      '<section slCarousel aria-label="Photos"><div slCarouselViewport @></div></section>',
      '[slCarouselViewport]',
    ],
    ['carousel-previous', slides('<button slCarouselPrevious @></button>'), '[slCarouselPrevious]'],
    ['carousel-next', slides('<button slCarouselNext @></button>'), '[slCarouselNext]'],
    ['carousel-autoplay', slides('<button slCarouselAutoplay @></button>'), '[slCarouselAutoplay]'],
    [
      'carousel-indicator',
      slides('<button slCarouselIndicator [page]="0" @></button>'),
      '[slCarouselIndicator]',
    ],
    ['carousel-indicators', slides('<div slCarouselIndicators @></div>'), '[slCarouselIndicators]'],
    [
      'cascader',
      '<sl-cascader [getChildren]="none" [getKey]="keyOf" [getLabel]="keyOf" [nodes]="items()" @ />',
      'sl-cascader [role="combobox"]',
    ],
    [
      'checkbox-group',
      '<div slField><span slFieldLabel>Days</span><div slCheckboxGroup @></div></div>',
      '[slCheckboxGroup]',
    ],
    ['color-field', '<div slColorField @></div>', '[slColorField] input'],
    ['combobox', '<sl-combobox [items]="items()" @ />', 'sl-combobox input'],
    [
      'dashboard-widget-detail',
      '<div slDashboardGrid aria-label="Day" [defaultLayout]="layout()"><sl-dashboard-widget title="Orders" value="orders"><a slDashboardWidgetDetail href="#a" @></a></sl-dashboard-widget></div>',
      '[slDashboardWidgetDetail]',
    ],
    [
      'dashboard-grid',
      '<div slDashboardGrid [defaultLayout]="layout()" @></div>',
      '[slDashboardGrid] [aria-label="written"], [slDashboardGrid][aria-label="written"]',
    ],
    [
      'data-grid',
      '<sl-data-grid rowKey="id" [columns]="cells()" [rows]="rows()" @ />',
      'sl-data-grid[role], sl-data-grid [role="grid"]',
    ],
    [
      'data-list',
      '<sl-data-list rowKey="id" [columns]="columns()" [rows]="rows()" @ />',
      'sl-data-list ul, sl-data-list [role="list"]',
    ],
    ['date-field', '<div slDateField @></div>', '[slDateField] [role="group"]'],
    ['datetime-field', '<div slDateTimeField @></div>', '[slDateTimeField] [role="group"]'],
    ['detail-panel', '<article slDetailPanel recordKey="1" @></article>', '[slDetailPanel]'],
    [
      'detail-panel-aside',
      '<article slDetailPanel recordKey="1"><aside slDetailPanelAside @></aside></article>',
      '[slDetailPanelAside]',
    ],
    [
      'dialog',
      '<sl-dialog [open]="true" @><header slDialogHeader><h2 slDialogTitle>Email</h2></header></sl-dialog>',
      '[role="dialog"]',
    ],
    [
      'dialog-close',
      '<sl-dialog [open]="true"><button slDialogClose @></button></sl-dialog>',
      '[slDialogClose]',
    ],
    [
      'drawer',
      '<sl-drawer [open]="true" @><header slDrawerHeader><h2 slDrawerTitle>Order</h2></header></sl-drawer>',
      '[role="dialog"]',
    ],
    [
      'drawer-close',
      '<sl-drawer [open]="true"><button slDrawerClose @></button></sl-drawer>',
      '[slDrawerClose]',
    ],
    [
      'drawer-back',
      '<sl-drawer [open]="true"><button slDrawerBack @></button></sl-drawer>',
      '[slDrawerBack]',
    ],
    ['event-calendar', '<div slEventCalendar @></div>', '[slEventCalendar]'],
    [
      'field-help',
      '<div slField><label slFieldLabel>Key</label><button slFieldHelp @>Where to find it.</button></div>',
      '[slFieldHelp]',
    ],
    ['filter-bar', '<div slFilterBar [fields]="fields()" @></div>', '[slFilterBar]'],
    ['icon', '<span slIcon @></span>', '[slIcon]'],
    [
      'import-export-center',
      '<section slImportExportCenter [jobs]="[]" @></section>',
      '[slImportExportCenter]',
    ],
    [
      'message',
      '<article slMessage @><div slMessageHeader><span slMessageAuthor>Ana</span></div></article>',
      '[slMessage]',
    ],
    [
      'message-actions',
      '<article slMessage><div slMessageActions @></div></article>',
      '[slMessageActions]',
    ],
    [
      'message-scroller-viewport',
      '<div slMessageScroller><div slMessageScrollerViewport @></div></div>',
      '[slMessageScrollerViewport]',
    ],
    [
      'message-scroller-jump',
      '<div slMessageScroller><div slMessageScrollerViewport></div><button slMessageScrollerJump @></button></div>',
      '[slMessageScrollerJump]',
    ],
    [
      'multi-select',
      '<sl-multi-select [items]="items()" @ />',
      'sl-multi-select [role="combobox"]',
    ],
    ['navigation-menu', '<nav slNavigationMenu @></nav>', '[slNavigationMenu]'],
    [
      'notification-center',
      '<section slNotificationCenter [items]="[]" @></section>',
      '[slNotificationCenter]',
    ],
    ['page-footer', '<div slPage><footer slPageFooter @></footer></div>', '[slPageFooter]'],
    [
      'page-header-area',
      '<header slPageHeader><div slPageHeaderArea @></div></header>',
      '[slPageHeaderArea]',
    ],
    [
      'page-header-toggle',
      header('<button slPageHeaderToggle @></button>'),
      '[slPageHeaderToggle]',
    ],
    ['page-header-pin', header('<button slPageHeaderPin @></button>'), '[slPageHeaderPin]'],
    ['pagination', '<nav slPagination [pageCount]="3" @></nav>', '[slPagination]'],
    [
      'pagination-first',
      '<nav slPagination [pageCount]="3"><button slPaginationFirst @></button></nav>',
      '[slPaginationFirst]',
    ],
    [
      'pagination-next',
      '<nav slPagination [pageCount]="3"><button slPaginationNext @></button></nav>',
      '[slPaginationNext]',
    ],
    ['phone-field', '<sl-phone-field @ />', 'sl-phone-field input[type="tel"]'],
    [
      'popover-content',
      sheet('<div slPopoverContent @><div slPopoverTitle>Chai</div></div>'),
      '[slPopoverContent]',
    ],
    [
      'popover-close',
      sheet('<div slPopoverContent><button slPopoverClose @></button></div>'),
      '[slPopoverClose]',
    ],
    [
      'progress-bar',
      '<div slField><span slFieldLabel>Upload</span><div slProgressBar [value]="4" @></div></div>',
      '[slProgressBar]',
    ],
    [
      'prompt-composer-attach',
      '<form slPromptComposer><button slPromptComposerAttach @></button></form>',
      '[slPromptComposerAttach]',
    ],
    [
      'prompt-composer-dictate',
      '<form slPromptComposer><button slPromptComposerDictate @></button></form>',
      '[slPromptComposerDictate]',
    ],
    [
      'radio-group',
      '<div slField><span slFieldLabel>Speed</span><div slRadioGroup @></div></div>',
      '[slRadioGroup]',
    ],
    [
      'rating',
      '<div slField><span slFieldLabel>Service</span><div slRating @></div></div>',
      '[slRating]',
    ],
    ['rating-display', '<div slRatingDisplay [value]="4" @></div>', '[slRatingDisplay]'],
    ['saved-views', '<sl-saved-views [builtIn]="view" [current]="view" @ />', 'sl-saved-views'],
    [
      'segment',
      '<div slSegmentedControl aria-label="Period"><label slSegment value="day" @></label></div>',
      '[slSegment] input',
    ],
    [
      'segmented-control',
      '<div slField><span slFieldLabel>Period</span><div slSegmentedControl @></div></div>',
      '[slSegmentedControl]',
    ],
    ['select', '<sl-select [items]="items()" @ />', 'sl-select [role="combobox"]'],
    ['side-navigation', '<nav slSideNavigation @></nav>', '[slSideNavigation]'],
    [
      'slider',
      '<div slSlider [defaultValue]="4" @></div>',
      '[slSlider] [role="slider"], [slSlider] input',
    ],
    ['sparkline', '<span slSparkline [data]="[1, 2]" @></span>', '[slSparkline]'],
    ['stat-card', '<div slStatCard @><span slStatCardLabel>Orders</span></div>', '[slStatCard]'],
    ['stepper-list', '<div slStepper><ol slStepperList @></ol></div>', '[slStepperList]'],
    ['switch', '<button slSwitch @></button>', '[slSwitch] input'],
    ['tab-bar', '<nav slTabBar @></nav>', '[slTabBar]'],
    [
      'table-content',
      '<div slTable [columns]="1"><div slTableContent @></div></div>',
      '[slTableContent] table',
    ],
    [
      'table-of-contents',
      '<nav slTableOfContents label="On this page" [items]="entries()" @></nav>',
      '[slTableOfContents]',
    ],
    ['time-field', '<div slTimeField @></div>', '[slTimeField] [role="group"]'],
    [
      'timeline-list',
      '<div slTimeline label="Activity"><ol slTimelineList @></ol></div>',
      '[slTimelineList]',
    ],
    [
      'toggle-group',
      '<div slField><span slFieldLabel>Period</span><div slToggleGroup @></div></div>',
      '[slToggleGroup]',
    ],
    [
      'toolbar-overflow',
      '<div slToolbar aria-label="Text"><sl-toolbar-overflow @ /></div>',
      'sl-toolbar-overflow button',
    ],
    ['top-navigation-nav', navigation('<nav slTopNavigationNav @></nav>'), '[slTopNavigationNav]'],
    [
      'top-navigation-help',
      navigation('<div slTopNavigationActions><button slTopNavigationHelp @></button></div>'),
      '[slTopNavigationHelp]',
    ],
    [
      'top-navigation-notifications',
      navigation(
        '<div slTopNavigationActions><button slTopNavigationNotifications @></button></div>',
      ),
      '[slTopNavigationNotifications]',
    ],
    [
      'top-navigation-action',
      navigation('<div slTopNavigationActions><button slTopNavigationAction @></button></div>'),
      '[slTopNavigationAction]',
    ],
    [
      'top-navigation-account',
      navigation('<div slTopNavigationActions><button slTopNavigationAccount @></button></div>'),
      '[slTopNavigationAccount]',
    ],
    [
      'action-sheet',
      '<sl-action-sheet [open]="true" @></sl-action-sheet>',
      '[data-part="content"][aria-label], [role="dialog"], [data-part="popup"]',
    ],
    [
      'action-sheet-list',
      '<sl-action-sheet [open]="true"><header slActionSheetHeader><h2 slActionSheetTitle>Share</h2></header><div slActionSheetList @></div></sl-action-sheet>',
      '[slActionSheetList]',
    ],
    ['avatar', '<span slAvatar name="Ada" @></span>', '[slAvatar]'],
    ['chart', '<figure slChart [data]="[]" [series]="[]" @></figure>', 'figure[slChart]'],
    ['divider', '<div slDivider label="Or" @></div>', '[slDivider]'],
    ['entity-picker', '<sl-entity-picker [items]="[]" @ />', 'sl-entity-picker [role="combobox"]'],
    ['fab-back-to-top', '<div slFab><button slFabBackToTop @></button></div>', '[slFabBackToTop]'],
    ['image-cropper', '<div slImageCropper src="a.png" @></div>', '[slImageCropper]'],
    [
      'image-cropper-rotate',
      '<div slImageCropper src="a.png"><button slImageCropperRotate @></button></div>',
      '[slImageCropperRotate]',
    ],
    [
      'image-cropper-flip',
      '<div slImageCropper src="a.png"><button slImageCropperFlip @></button></div>',
      '[slImageCropperFlip]',
    ],
    ['floating-panel', '<section slFloatingPanel [open]="true" @></section>', '[slFloatingPanel]'],
    [
      'floating-panel-close',
      '<section slFloatingPanel [open]="true"><button slFloatingPanelClose @></button></section>',
      '[slFloatingPanelClose]',
    ],
    [
      'listbox-group',
      '<div slListbox aria-label="Place"><div slListboxGroup @></div></div>',
      '[slListboxGroup]',
    ],
    [
      'menu',
      '<button [slMenuTriggerFor]="more">More</button><sl-menu #more [open]="true" @><button slMenuItem>Copy</button></sl-menu>',
      '[role="menu"]',
    ],
    [
      'message-versions',
      '<article slMessage><div slMessageVersions @></div></article>',
      '[slMessageVersions]',
    ],
    [
      'prompt-composer-submit',
      '<form slPromptComposer><button slPromptComposerSubmit @></button></form>',
      '[slPromptComposerSubmit]',
    ],
    [
      'side-navigation-link',
      '<nav slSideNavigation><ul slSideNavigationList><li slSideNavigationItem value="a"><a slSideNavigationLink href="#a" @></a></li></ul></nav>',
      '[slSideNavigationLink]',
    ],
    [
      'table-expander',
      '<div slTable [columns]="1"><div slTableContent><table><tbody slTableBody><tr slTableRow value="a"><th slTableRowHeader><button slTableExpander @></button></th></tr></tbody></table></div></div>',
      '[slTableExpander]',
    ],
    ['timer', '<span slTimer @></span>', 'span[slTimer]'],
    [
      'top-navigation-more',
      navigation('<nav slTopNavigationNav><button slTopNavigationMore @></button></nav>'),
      '[slTopNavigationMore]',
    ],
    [
      'top-navigation-search-toggle',
      navigation('<button slTopNavigationSearchToggle @></button>'),
      '[slTopNavigationSearchToggle]',
    ],
    [
      'top-navigation-search-close',
      navigation('<button slTopNavigationSearchClose @></button>'),
      '[slTopNavigationSearchClose]',
    ],
    ['tree', '<div slTree @></div>', '[slTree] [role="tree"], [slTree][role="tree"]'],
  ];
}

function references(): Row[] {
  const inField = (part: string) => `<div slField><label slFieldLabel>Name</label>${part}</div>`;

  return [
    ['checkbox-group', inField('<div slCheckboxGroup @></div>'), '[slCheckboxGroup]'],
    ['color-field', '<div slColorField @></div>', '[slColorField] input'],
    ['combobox', '<sl-combobox [items]="items()" @ />', 'sl-combobox input'],
    ['combobox-content', '<sl-combobox [items]="items()" [open]="true" @ />', '[role="listbox"]'],
    ['date-field', '<div slDateField @></div>', '[slDateField] [role="group"]'],
    ['datetime-field', '<div slDateTimeField @></div>', '[slDateTimeField] [role="group"]'],
    ['detail-panel', '<article slDetailPanel recordKey="1" @></article>', '[slDetailPanel]'],
    ['entity-picker', '<sl-entity-picker [items]="[]" @ />', 'sl-entity-picker [role="combobox"]'],
    ['icon', '<span slIcon @></span>', '[slIcon]'],
    [
      'import-export-center',
      '<section slImportExportCenter [jobs]="[]" @></section>',
      '[slImportExportCenter]',
    ],
    [
      'list-section-list',
      '<div slList><section slListSection><ul slListSectionList @></ul></section></div>',
      '[slListSectionList]',
    ],
    ['message', '<article slMessage @></article>', '[slMessage]'],
    [
      'multi-select',
      '<sl-multi-select [items]="items()" @ />',
      'sl-multi-select [role="combobox"]',
    ],
    [
      'notification-center',
      '<section slNotificationCenter [items]="[]" @></section>',
      '[slNotificationCenter]',
    ],
    ['phone-field', '<sl-phone-field @ />', 'sl-phone-field input[type="tel"]'],
    ['progress-bar', inField('<div slProgressBar [value]="4" @></div>'), '[slProgressBar]'],
    ['radio-group', inField('<div slRadioGroup @></div>'), '[slRadioGroup]'],
    ['rating', inField('<div slRating @></div>'), '[slRating]'],
    ['segmented-control', inField('<div slSegmentedControl @></div>'), '[slSegmentedControl]'],
    ['select', '<sl-select [items]="items()" @ />', 'sl-select [role="combobox"]'],
    ['slider', '<div slSlider @></div>', '[slSlider] input'],
    ['stat-card', '<div slStatCard @></div>', '[slStatCard]'],
    ['switch', '<button slSwitch @></button>', '[slSwitch] input'],
    [
      'table-of-contents',
      '<nav slTableOfContents [items]="entries()" @></nav>',
      '[slTableOfContents]',
    ],
    ['time-field', '<div slTimeField @></div>', '[slTimeField] [role="group"]'],
    ['timeline-list', '<div slTimeline><ol slTimelineList @></ol></div>', '[slTimelineList]'],
    ['toggle-group', inField('<div slToggleGroup @></div>'), '[slToggleGroup]'],
    ['alert', '<div slAlert @><span slAlertTitle>Paid</span></div>', '[slAlert]'],
    [
      'action-sheet-list',
      '<sl-action-sheet [open]="true"><header slActionSheetHeader><h2 slActionSheetTitle>Share</h2></header><div slActionSheetList @></div></sl-action-sheet>',
      '[slActionSheetList]',
    ],
    [
      'collapsible-panel',
      '<div slCollapsible [defaultOpen]="true"><button slCollapsibleTrigger>Delivery</button><div slCollapsiblePanel @></div></div>',
      '[slCollapsiblePanel]',
    ],
    [
      'drawer-resizer',
      '<sl-drawer [open]="true"><h2 slDrawerTitle>Order</h2><div slDrawerResizer @></div></sl-drawer>',
      '[slDrawerResizer]',
    ],
    ['floating-panel', '<section slFloatingPanel [open]="true" @></section>', '[slFloatingPanel]'],
    ['form-summary', '<form slForm><div slFormSummary @></div></form>', '[slFormSummary]'],
    ['inline-message', '<p slInlineMessage live="polite" @>Saved.</p>', '[slInlineMessage]'],
    [
      'listbox-group',
      '<div slListbox aria-label="Place"><div slListboxGroup label="Pome" @></div></div>',
      '[slListboxGroup]',
    ],
    [
      'result-state',
      '<section slResultState @><div slResultStateTitle>Sent</div></section>',
      '[slResultState]',
    ],
    ['section', '<section slSection @><h2 slSectionHeading>Orders</h2></section>', '[slSection]'],
    [
      'side-navigation-group',
      '<nav slSideNavigation expanded="a"><ul slSideNavigationList><li slSideNavigationItem value="a"><button slSideNavigationTrigger>Reports</button><ul slSideNavigationGroup @></ul></li></ul></nav>',
      '[slSideNavigationGroup]',
    ],
    [
      'stepper-panel',
      '<div slStepper><ol slStepperList><li slStepperStep label="One"><div slStepperPanel @></div></li></ol></div>',
      '[slStepperPanel]',
    ],
    [
      'tab-panel',
      '<div slTabs defaultValue="a"><div slTabList aria-label="Order"><button slTab value="a">A</button></div><div slTabPanel value="a" @></div></div>',
      '[slTabPanel]',
    ],
    ['tag-remove', '<span slTag>Design<button slTagRemove @></button></span>', '[slTagRemove]'],
    [
      'tracker-bar',
      '<div slTracker [items]="[]"><span slTrackerLabel>API</span><div slTrackerBar @></div></div>',
      '[slTrackerBar]',
    ],
    [
      'tree-node',
      '<div slTree aria-label="Files"><li slTreeNode value="a" label="A" @></li></div>',
      '[slTreeNode]',
    ],
  ];
}

function descriptions(): Row[] {
  const inField = (part: string) =>
    `<div slField><label slFieldLabel>Name</label>${part}<span slFieldDescription>Help.</span></div>`;

  return [
    [
      'attachment-trigger',
      '<div slAttachment [file]="file()"><a slAttachmentTrigger href="#a" @></a></div>',
      '[slAttachmentTrigger]',
    ],
    ['checkbox', '<button slCheckbox @>Send</button>', '[slCheckbox] input'],
    ['checkbox-group', inField('<div slCheckboxGroup @></div>'), '[slCheckboxGroup]'],
    [
      'currency-field-input',
      '<div slCurrencyField><input slCurrencyFieldInput currency="USD" @ /></div>',
      '[slCurrencyFieldInput]',
    ],
    ['date-field', '<div slDateField @></div>', '[slDateField] [role="group"]'],
    ['datetime-field', '<div slDateTimeField @></div>', '[slDateTimeField] [role="group"]'],
    [
      'description-list-action',
      '<div slDescriptionList><div slDescriptionListItem><dt slDescriptionListTerm>Name</dt><dd slDescriptionListAction @></dd></div></div>',
      '[slDescriptionListAction]',
    ],
    ['field-control', inField('<input slFieldControl @ />'), '[slFieldControl]'],
    ['field-group', '<fieldset slFieldGroup @></fieldset>', '[slFieldGroup]'],
    [
      'field-help',
      '<div slField><label slFieldLabel>Key</label><button slFieldHelp @>Where.</button></div>',
      '[slFieldHelp]',
    ],
    ['listbox', '<div slListbox aria-label="Place" @></div>', '[slListbox]'],
    [
      'number-field-input',
      '<div slNumberField><input slNumberFieldInput @ /></div>',
      '[slNumberFieldInput]',
    ],
    [
      'otp-input-control',
      '<div slOtpInput><input slOtpInputControl @ /></div>',
      '[slOtpInputControl]',
    ],
    ['radio', '<div slRadioGroup><label slRadio value="a" @>A</label></div>', '[slRadio] input'],
    ['radio-group', inField('<div slRadioGroup @></div>'), '[slRadioGroup]'],
    ['rating', inField('<div slRating @></div>'), '[slRating]'],
    [
      'segment',
      '<div slSegmentedControl aria-label="Period"><label slSegment value="day" @>Day</label></div>',
      '[slSegment] input',
    ],
    ['segmented-control', inField('<div slSegmentedControl @></div>'), '[slSegmentedControl]'],
    [
      'slider',
      '<div slSlider [defaultValue]="4" @></div>',
      '[slSlider] [role="slider"], [slSlider] input',
    ],
    ['switch', '<button slSwitch @></button>', '[slSwitch] input'],
    [
      'text-field-input',
      inField('<div slTextField><input slTextFieldInput @ /></div>'),
      '[slTextFieldInput]',
    ],
    ['textarea', inField('<textarea slTextarea @></textarea>'), '[slTextarea]'],
    ['time-field', '<div slTimeField @></div>', '[slTimeField] [role="group"]'],
    [
      'menu',
      '<button [slMenuTriggerFor]="more">More</button><sl-menu #more [open]="true" @><button slMenuItem>Copy</button></sl-menu>',
      '[role="menu"]',
    ],
    [
      'menu-item',
      '<button [slMenuTriggerFor]="more">More</button><sl-menu #more [open]="true"><button slMenuItem @>Copy</button></sl-menu>',
      '[slMenuItem]',
    ],
    [
      'popover-content',
      '<ng-container slPopover [defaultOpen]="true"><button slPopoverTrigger>Open</button><ng-template slPopoverLayer><div slPopoverContent @></div></ng-template></ng-container>',
      '[slPopoverContent]',
    ],
    [
      'prompt-composer-input',
      '<form slPromptComposer><textarea slPromptComposerInput @></textarea></form>',
      '[slPromptComposerInput]',
    ],
    [
      'tracker-bar',
      '<div slTracker [items]="[]"><span slTrackerSummary>66%</span><div slTrackerBar @></div></div>',
      '[slTrackerBar]',
    ],
    ['tree', '<div slTree aria-label="Files" @></div>', '[slTree] [role="tree"]'],
  ];
}
