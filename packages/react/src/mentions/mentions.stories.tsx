import { filterMentions, parseMentions } from '@slotted/core/mentions';
import type { MentionItem } from '@slotted/core/mentions';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';

import { CodeBlock } from '../code-block';
import { Field, FieldDescription, FieldLabel } from '../field';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '../prompt-composer';
import { Stack } from '../stack';
import { Switch } from '../switch';
import { Textarea } from '../textarea';
import { Text } from '../typography';
import { Mentions } from './mentions';
import { REACT_MENTIONS_DOCS, REACT_MENTIONS_TOKENS } from './mentions.docs';

const team: MentionItem[] = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:18', label: 'Andrea Santos', description: 'Treasury', avatar: '' },
  { id: 'user:21', label: 'Anita Duarte', description: 'Logistics', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

const orders: MentionItem[] = [
  { id: 'order:1042', label: 'NW-1042', description: 'Alfreds Futterkiste · $4,820.00' },
  { id: 'order:1043', label: 'NW-1043', description: 'Ernst Handel · $12,310.50' },
  {
    id: 'order:1047',
    label: 'NW-1047',
    description: 'Quick-Stop Markets · $918.20',
    disabled: true,
  },
  { id: 'order:1051', label: 'NW-1051', description: 'Rattlesnake Canyon · $2,145.00' },
];

const commands: MentionItem[] = [
  { id: 'assign', label: 'assign', description: 'Take this conversation' },
  { id: 'snooze', label: 'snooze', description: 'Bring it back tomorrow at 9:00' },
  { id: 'close', label: 'close', description: 'Mark it as answered' },
];

const warehouses: MentionItem[] = Array.from({ length: 200 }, (_, index) => ({
  id: `site:${String(index + 1)}`,
  label:
    index === 0
      ? 'Northwind Cross-Dock and Bonded Customs Warehouse, Port of Santos Terminal 4'
      : `Site ${String(index + 1).padStart(3, '0')}`,
  description: `Region ${String((index % 9) + 1)} · ${String(1200 + index * 7)} pallets`,
}));

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(REACT_MENTIONS_DOCS.mentions.scenes, {
    playground: Playground,
    comment: Comment,
    triggers: Triggers,
    async: Async,
    empty: Empty,
    prompt: Prompt,
    commands: Commands,
    value: Value,
    long: Long,
    states: States,
    rtl: Rtl,
  }) as never;

const meta = {
  title: 'Components/Mentions',
  component: Mentions,
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Mentions',
        description: 'Names and slash commands in a textarea.',
        framework: 'React',
        ...REACT_MENTIONS_DOCS.mentions,
        tokens: REACT_MENTIONS_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
  args: { children: null, sources: [] },
} satisfies Meta<typeof Mentions>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  parameters: scenario('playground'),
  render: () => (
    <Mentions sources={[{ trigger: '@', items: team }]}>
      <Textarea aria-label="Comment" rows={4} />
    </Mentions>
  ),
};

export const Comment: Story = {
  parameters: scenario('comment'),
  render: () => (
    <Field>
      <FieldLabel>Comment on invoice NW-1042</FieldLabel>
      <Mentions
        defaultValue="@[Carla Mendes](user:33) the freight line is billed twice. "
        sources={[{ trigger: '@', items: team }]}
      >
        <Textarea rows={4} />
      </Mentions>
      <FieldDescription>Type @ to mention a teammate.</FieldDescription>
    </Field>
  ),
};

export const Triggers: Story = {
  parameters: scenario('triggers'),
  render: () => (
    <Field>
      <FieldLabel>Handover note</FieldLabel>
      <Mentions
        sources={[
          { trigger: '@', items: team },
          { trigger: '#', items: orders },
        ]}
      >
        <Textarea rows={4} />
      </Mentions>
      <FieldDescription>@ for a person, # for an order.</FieldDescription>
    </Field>
  ),
};

export const Async: Story = {
  parameters: scenario('async'),
  render: function Render() {
    const [offline, setOffline] = useState(false);
    const sources = useMemo(
      () => [
        {
          trigger: '@',
          search: (query: string, { signal }: { signal: AbortSignal }) =>
            new Promise<MentionItem[]>((resolve, reject) => {
              const timer = setTimeout(() => {
                if (offline) reject(new Error('The directory is offline'));
                else resolve(filterMentions(team, query));
              }, 700);
              signal.addEventListener('abort', () => clearTimeout(timer));
            }),
        },
      ],
      [offline],
    );

    return (
      <Stack gap={4}>
        <Field>
          <FieldLabel>Escalation</FieldLabel>
          <Mentions sources={sources}>
            <Textarea rows={3} />
          </Mentions>
        </Field>
        <Switch checked={offline} onCheckedChange={setOffline}>
          Directory offline
        </Switch>
      </Stack>
    );
  },
};

export const Empty: Story = {
  parameters: scenario('empty'),
  render: () => (
    <Field>
      <FieldLabel>Request approval</FieldLabel>
      <Mentions sources={[{ trigger: '@', items: team.slice(0, 2) }]}>
        <Textarea rows={3} />
      </Mentions>
      <FieldDescription>Type @zed to see a query with no match.</FieldDescription>
    </Field>
  ),
};

export const Prompt: Story = {
  parameters: scenario('prompt'),
  render: () => (
    <PromptComposer>
      <Mentions
        sources={[
          { trigger: '@', items: team },
          { trigger: '#', items: orders },
        ]}
      >
        <PromptComposerInput aria-label="Message" placeholder="Ask @Ana about #NW-1042" />
      </Mentions>
      <PromptComposerFooter>
        <PromptComposerSubmit />
      </PromptComposerFooter>
    </PromptComposer>
  ),
};

export const Commands: Story = {
  parameters: scenario('commands'),
  render: function Render() {
    const [value, setValue] = useState('');
    const [ran, setRan] = useState('nothing yet');

    return (
      <Stack gap={3}>
        <PromptComposer value={value} onValueChange={setValue}>
          <Mentions
            sources={[
              {
                trigger: '/',
                at: 'start',
                items: commands,
                onSelect: (item, request) => {
                  request.cancel();
                  setValue('');
                  setRan(item.label);
                },
              },
              { trigger: '@', items: team },
            ]}
          >
            <PromptComposerInput aria-label="Reply" placeholder="Reply, or type / for a command" />
          </Mentions>
          <PromptComposerFooter>
            <PromptComposerSubmit />
          </PromptComposerFooter>
        </PromptComposer>
        <Text role="status" size="sm" tone="muted">
          Last command: {ran}
        </Text>
      </Stack>
    );
  },
};

export const Value: Story = {
  parameters: scenario('value'),
  render: function Render() {
    const [value, setValue] = useState(
      'Thanks @[Ana Lima](user:12), please loop in @[Bruno Costa](user:27).',
    );
    const mentioned = parseMentions(value, ['@']).flatMap((part) =>
      part.kind === 'mention' ? [part.id] : [],
    );

    return (
      <Stack gap={3}>
        <Field>
          <FieldLabel>Reply</FieldLabel>
          <Mentions
            sources={[{ trigger: '@', items: team }]}
            value={value}
            onValueChange={setValue}
          >
            <Textarea rows={3} />
          </Mentions>
        </Field>
        <CodeBlock code={value} language="text" title="value" wrap />
        <Text size="sm" tone="muted">
          Notifies {mentioned.length === 0 ? 'nobody' : mentioned.join(', ')}
        </Text>
      </Stack>
    );
  },
};

export const Long: Story = {
  parameters: scenario('long'),
  render: () => (
    <Field>
      <FieldLabel>Transfer instructions</FieldLabel>
      <Mentions sources={[{ trigger: '@', items: warehouses }]}>
        <Textarea rows={3} />
      </Mentions>
    </Field>
  ),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () => (
    <Stack gap={4}>
      <Field readOnly>
        <FieldLabel>Approval note</FieldLabel>
        <Mentions defaultValue={NOTE} sources={[{ trigger: '@', items: team }]}>
          <Textarea rows={2} />
        </Mentions>
      </Field>
      <Field disabled>
        <FieldLabel>Archived note</FieldLabel>
        <Mentions defaultValue={NOTE} sources={[{ trigger: '@', items: team }]}>
          <Textarea rows={2} />
        </Mentions>
      </Field>
    </Stack>
  ),
};

export const Rtl: Story = {
  parameters: scenario('rtl'),
  render: () => (
    <div dir="rtl">
      <Field>
        <FieldLabel>Branch note</FieldLabel>
        <Mentions
          defaultValue="@[Ana Lima](user:12) confirms the Cairo stock count. "
          sources={[{ trigger: '@', items: team }]}
        >
          <Textarea dir="auto" rows={3} />
        </Mentions>
      </Field>
    </div>
  ),
};

const NOTE = 'Approved by @[Ana Lima](user:12); @[Carla Mendes](user:33) books the carrier.';
