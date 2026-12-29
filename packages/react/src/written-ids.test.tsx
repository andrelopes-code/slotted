import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { AppShell, AppShellAside, AppShellMain, AppShellNav, AppShellNavToggle } from './app-shell';
import { Cascader } from './cascader';
import { Checkbox } from './checkbox';
import { CheckboxGroup } from './checkbox-group';
import { Combobox, ComboboxInput } from './combobox';
import { CurrencyField } from './currency-field';
import { DateField } from './date-field';
import { DatePicker } from './date-picker';
import { DateRangePicker } from './date-range-picker';
import { DateTimeField } from './datetime-field';
import { DateTimePicker } from './datetime-picker';
import { DateTimeRangePicker } from './datetime-range-picker';
import {
  DescriptionList,
  DescriptionListAction,
  DescriptionListItem,
  DescriptionListTerm,
} from './description-list';
import { EntityPicker } from './entity-picker';
import {
  Field,
  FieldControl,
  FieldCounter,
  FieldDescription,
  FieldIndicator,
  FieldLabel,
} from './field';
import { Bubble, BubbleContent, Message, MessageAuthor, MessageHeader } from './message';
import { MultiSelect, MultiSelectControl } from './multi-select';
import { NavigationMenu, NavigationMenuGroup, NavigationMenuGroupLabel } from './navigation-menu';
import { NumberField } from './number-field';
import { OtpInput } from './otp-input';
import { PhoneField } from './phone-field';
import { PromptComposer, PromptComposerInput } from './prompt-composer';
import { ResultState, ResultStateTitle } from './result-state';
import { Select, SelectTrigger } from './select';
import { Slider } from './slider';
import { StatCard, StatCardLabel } from './stat-card';
import { Switch } from './switch';
import { TagsInput } from './tags-input';
import { TextField } from './text-field';
import { Textarea } from './textarea';
import { TimeField } from './time-field';
import { TimePicker } from './time-picker';
import { TimeRangePicker } from './time-range-picker';
import { Upload } from './upload';

type Row = readonly [part: string, element: ReactElement];

/**
 * An `id` the page writes on a part wins over the one the component derives, and everything that
 * points at the part follows it: a label that kept the derived one would name nothing.
 */
describe('an id written on a part', () => {
  afterEach(() => vi.restoreAllMocks());

  it.each(controls())('names the control for its label: %s', (_, control) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);

    const { container } = render(
      <Field>
        <FieldLabel>Name</FieldLabel>
        {control}
      </Field>,
    );

    const label = container.querySelector<HTMLLabelElement>('label[data-part="label"]')!;
    expect(label.htmlFor).toBe('written');
    expect(document.querySelectorAll('[id="written"]')).toHaveLength(1);
    expect(dangling()).toEqual([]);
    expect(warn).not.toHaveBeenCalled();
  });

  it.each(composites())(
    'leaves the label on the control when none is written: %s',
    (_, control) => {
      const { container } = render(
        <Field>
          <FieldLabel>Name</FieldLabel>
          {control}
          <FieldDescription>Help</FieldDescription>
        </Field>,
      );

      const label = container.querySelector<HTMLLabelElement>('label[data-part="label"]')!;
      const help = document.querySelector('[data-ui="inline-message"]')!;
      expect(document.querySelectorAll(`[id="${label.htmlFor}"]`)).toHaveLength(1);
      /* A name written in `aria-label` hides the one a `label` gives. */
      const named = `[aria-labelledby~="${label.id}"], [id="${label.htmlFor}"]:not([aria-label])`;
      expect(document.querySelector(named)).toBeInTheDocument();
      expect(document.querySelector(`[aria-describedby~="${help.id}"]`)).toBeInTheDocument();
      expect(dangling()).toEqual([]);
    },
  );

  it.each(parts())('is the one the others point at: %s', (_, part) => {
    render(part);

    expect(document.querySelectorAll('[id="written"]')).toHaveLength(1);
    expect(dangling()).toEqual([]);
  });

  it('is the one of the control that is on the page', () => {
    const field = (id: string) => (
      <Field>
        <FieldLabel>Name</FieldLabel>
        <TextField id={id} key={id} />
      </Field>
    );
    const { container, rerender } = render(field('first'));

    rerender(field('second'));

    expect(container.querySelector('label')!.htmlFor).toBe('second');
  });

  it('goes back to the derived one when the page takes it away', () => {
    const field = (id?: string) => (
      <Field id="email">
        <FieldLabel>Email</FieldLabel>
        <TextField id={id} />
      </Field>
    );
    const { container, rerender } = render(field('written'));

    rerender(field());

    expect(container.querySelector('label')!.htmlFor).toBe('email-control');
    expect(dangling()).toEqual([]);
  });
});

function controls(): Row[] {
  const items = [{ label: 'One', value: '1' }];

  return [
    ['Checkbox', <Checkbox id="written">Send</Checkbox>],
    [
      'Combobox',
      <Combobox items={items}>
        <ComboboxInput id="written" />
      </Combobox>,
    ],
    ['CurrencyField', <CurrencyField currency="USD" id="written" />],
    ['DateField', <DateField id="written" />],
    ['DateTimeField', <DateTimeField id="written" />],
    ['EntityPicker', <EntityPicker id="written" items={[]} />],
    ['FieldControl', <FieldControl id="written" />],
    [
      'MultiSelect',
      <MultiSelect items={items}>
        <MultiSelectControl id="written" />
      </MultiSelect>,
    ],
    ['NumberField', <NumberField id="written" />],
    ['OtpInput', <OtpInput id="written" />],
    [
      'PromptComposerInput',
      <PromptComposer>
        <PromptComposerInput id="written" />
      </PromptComposer>,
    ],
    [
      'SelectTrigger',
      <Select items={items}>
        <SelectTrigger id="written" />
      </Select>,
    ],
    ['Slider', <Slider defaultValue={4} id="written" />],
    ['Switch', <Switch id="written">Send</Switch>],
    ['TagsInput', <TagsInput id="written" />],
    ['TextField', <TextField id="written" />],
    ['Textarea', <Textarea id="written" />],
    ['TimeField', <TimeField id="written" />],
    ['Upload', <Upload id="written" />],
  ];
}

/** Controls made of other controls, whose own ids stay inside. */
function composites(): Row[] {
  return [
    [
      'Cascader',
      <Cascader getChildren={() => undefined} getKey={String} getLabel={String} nodes={['a']} />,
    ],
    ['DatePicker', <DatePicker />],
    ['DateRangePicker', <DateRangePicker />],
    ['DateTimePicker', <DateTimePicker />],
    ['DateTimeRangePicker', <DateTimeRangePicker />],
    ['PhoneField', <PhoneField />],
    ['TimePicker', <TimePicker />],
    ['TimeRangePicker', <TimeRangePicker />],
  ];
}

function parts(): Row[] {
  const shell = (nav?: string, main?: string, aside?: string) => (
    <AppShell asideOpen>
      <AppShellNavToggle />
      <AppShellNav id={nav} />
      <AppShellMain id={main} />
      <AppShellAside id={aside} />
    </AppShell>
  );

  return [
    ['AppShellNav', shell('written')],
    ['AppShellMain', shell(undefined, 'written')],
    ['AppShellAside', shell(undefined, undefined, 'written')],
    [
      'FieldLabel',
      <Field>
        <FieldLabel id="written">Name</FieldLabel>
        <CheckboxGroup />
      </Field>,
    ],
    [
      'FieldIndicator',
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldIndicator id="written">New</FieldIndicator>
        <TextField />
      </Field>,
    ],
    [
      'FieldCounter',
      <Field>
        <FieldLabel>Name</FieldLabel>
        <FieldCounter id="written">2</FieldCounter>
        <TextField />
      </Field>,
    ],
    [
      'MessageAuthor',
      <Message>
        <MessageHeader>
          <MessageAuthor id="written">Ana</MessageAuthor>
        </MessageHeader>
      </Message>,
    ],
    [
      'BubbleContent',
      <Bubble maxLines={2}>
        <BubbleContent id="written">Hello</BubbleContent>
      </Bubble>,
    ],
    [
      'NavigationMenuGroupLabel',
      <NavigationMenu>
        <NavigationMenuGroup>
          <NavigationMenuGroupLabel id="written">All</NavigationMenuGroupLabel>
        </NavigationMenuGroup>
      </NavigationMenu>,
    ],
    [
      'ResultStateTitle',
      <ResultState>
        <ResultStateTitle id="written">Sent</ResultStateTitle>
      </ResultState>,
    ],
    [
      'StatCardLabel',
      <StatCard>
        <StatCardLabel id="written">Orders</StatCardLabel>
      </StatCard>,
    ],
    [
      'DescriptionListTerm',
      <DescriptionList>
        <DescriptionListItem>
          <DescriptionListTerm id="written">Name</DescriptionListTerm>
          <DescriptionListAction>Change</DescriptionListAction>
        </DescriptionListItem>
      </DescriptionList>,
    ],
  ];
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
  const controlled = [...document.querySelectorAll('[data-part="nav-toggle"]')].map((toggle) =>
    toggle.getAttribute('aria-controls')!,
  );

  return [...described, ...labels, ...links, ...controlled].filter(
    (id) => document.getElementById(id) === null,
  );
}
