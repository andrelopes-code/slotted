import { signal } from '@angular/core';
import { filterMentions, parseMentions } from '@slotted/core/mentions';
import type { MentionItem, MentionSource } from '@slotted/core/mentions';
import { bindScenes, createReferencePage, scenario } from '@slotted/storybook-workbench';
import type { ReferenceScene } from '@slotted/storybook-workbench';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { SlCodeBlock } from '@slotted/angular/code-block';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlTextarea } from '@slotted/angular/textarea';
import { SlText } from '@slotted/angular/typography';

import { SlMentions } from './mentions';
import { ANGULAR_MENTIONS_DOCS, ANGULAR_MENTIONS_TOKENS } from './mentions.docs';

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

const DATA = {
  people: [{ trigger: '@', items: team }],
  both: [
    { trigger: '@', items: team },
    { trigger: '#', items: orders },
  ],
  approvers: [{ trigger: '@', items: team.slice(0, 2) }],
  sites: [{ trigger: '@', items: warehouses }],
  comment: '@[Carla Mendes](user:33) the freight line is billed twice. ',
  note: 'Approved by @[Ana Lima](user:12); @[Carla Mendes](user:33) books the carrier.',
  branch: '@[Ana Lima](user:12) confirms the Cairo stock count. ',
};

const referenceScenes = (): readonly ReferenceScene[] =>
  bindScenes(ANGULAR_MENTIONS_DOCS.mentions.scenes, {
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

const meta: Meta = {
  title: 'Components/Mentions',
  component: SlMentions,
  decorators: [
    moduleMetadata({
      imports: [
        SlCodeBlock,
        SlField,
        SlFieldDescription,
        SlFieldLabel,
        SlMentions,
        SlPromptComposer,
        SlPromptComposerFooter,
        SlPromptComposerInput,
        SlPromptComposerSubmit,
        SlStack,
        SlSwitch,
        SlText,
        SlTextarea,
      ],
    }),
  ],
  parameters: {
    controls: { disable: true },
    docs: {
      page: createReferencePage({
        title: 'Mentions',
        description: 'Names and slash commands in a textarea.',
        framework: 'Angular',
        ...ANGULAR_MENTIONS_DOCS.mentions,
        tokens: ANGULAR_MENTIONS_TOKENS,
        scenes: referenceScenes,
      }),
    },
  },
};

export default meta;
type Story = StoryObj;

const story = (template: string, props: Record<string, unknown> = {}) => ({
  props: { ...DATA, ...props },
  template,
});

export const Playground: Story = {
  parameters: scenario('playground'),
  render: () =>
    story(`<sl-mentions [sources]="people">
      <textarea slTextarea aria-label="Comment" rows="4"></textarea>
    </sl-mentions>`),
};

export const Comment: Story = {
  parameters: scenario('comment'),
  render: () =>
    story(`<div slField>
      <label slFieldLabel>Comment on invoice NW-1042</label>
      <sl-mentions [defaultValue]="comment" [sources]="people">
        <textarea slTextarea rows="4"></textarea>
      </sl-mentions>
      <span slFieldDescription>Type &#64; to mention a teammate.</span>
    </div>`),
};

export const Triggers: Story = {
  parameters: scenario('triggers'),
  render: () =>
    story(`<div slField>
      <label slFieldLabel>Handover note</label>
      <sl-mentions [sources]="both">
        <textarea slTextarea rows="4"></textarea>
      </sl-mentions>
      <span slFieldDescription>&#64; for a person, # for an order.</span>
    </div>`),
};

export const Async: Story = {
  parameters: scenario('async'),
  render: () => {
    const offline = signal(false);
    const sources = [
      {
        trigger: '@',
        search: (query: string, { signal: abort }: { signal: AbortSignal }) =>
          new Promise<MentionItem[]>((resolve, reject) => {
            const timer = setTimeout(() => {
              if (offline()) reject(new Error('The directory is offline'));
              else resolve(filterMentions(team, query));
            }, 700);
            abort.addEventListener('abort', () => clearTimeout(timer));
          }),
      },
    ];

    return story(
      `<div slStack [gap]="4">
        <div slField>
          <label slFieldLabel>Escalation</label>
          <sl-mentions [sources]="sources">
            <textarea slTextarea rows="3"></textarea>
          </sl-mentions>
        </div>
        <span slSwitch [(checked)]="offline">
          Directory offline
        </span>
      </div>`,
      { offline, sources },
    );
  },
};

export const Empty: Story = {
  parameters: scenario('empty'),
  render: () =>
    story(`<div slField>
      <label slFieldLabel>Request approval</label>
      <sl-mentions [sources]="approvers">
        <textarea slTextarea rows="3"></textarea>
      </sl-mentions>
      <span slFieldDescription>Type &#64;zed to see a query with no match.</span>
    </div>`),
};

export const Prompt: Story = {
  parameters: scenario('prompt'),
  render: () =>
    story(`<form slPromptComposer>
      <sl-mentions [sources]="both">
        <textarea slPromptComposerInput aria-label="Message" placeholder="Ask &#64;Ana about #NW-1042"></textarea>
      </sl-mentions>
      <div slPromptComposerFooter>
        <button slPromptComposerSubmit></button>
      </div>
    </form>`),
};

export const Commands: Story = {
  parameters: scenario('commands'),
  render: () => {
    const value = signal('');
    const ran = signal('nothing yet');
    const sources: MentionSource[] = [
      {
        trigger: '/',
        at: 'start',
        items: commands,
        onSelect: (item, request) => {
          request.cancel();
          value.set('');
          ran.set(item.label);
        },
      },
      { trigger: '@', items: team },
    ];

    return story(
      `<div slStack [gap]="3">
        <form slPromptComposer>
          <sl-mentions [sources]="sources">
            <textarea slPromptComposerInput [(value)]="value" aria-label="Reply" placeholder="Reply, or type / for a command"></textarea>
          </sl-mentions>
          <div slPromptComposerFooter>
            <button slPromptComposerSubmit></button>
          </div>
        </form>
        <p slText role="status" size="sm" tone="muted">Last command: {{ ran() }}</p>
      </div>`,
      { value, ran, sources },
    );
  },
};

export const Value: Story = {
  parameters: scenario('value'),
  render: () => {
    const value = signal('Thanks @[Ana Lima](user:12), please loop in @[Bruno Costa](user:27).');
    const mentioned = () =>
      parseMentions(value(), ['@']).flatMap((part) => (part.kind === 'mention' ? [part.id] : []));

    return story(
      `<div slStack [gap]="3">
        <div slField>
          <label slFieldLabel>Reply</label>
          <sl-mentions [sources]="people" [(value)]="value">
            <textarea slTextarea rows="3"></textarea>
          </sl-mentions>
        </div>
        <div slCodeBlock [code]="value()" language="text" title="value" [wrap]="true"></div>
        <p slText size="sm" tone="muted">
          Notifies {{ mentioned().length === 0 ? 'nobody' : mentioned().join(', ') }}
        </p>
      </div>`,
      { value, mentioned },
    );
  },
};

export const Long: Story = {
  parameters: scenario('long'),
  render: () =>
    story(`<div slField>
      <label slFieldLabel>Transfer instructions</label>
      <sl-mentions [sources]="sites">
        <textarea slTextarea rows="3"></textarea>
      </sl-mentions>
    </div>`),
};

export const States: Story = {
  parameters: scenario('states'),
  render: () =>
    story(`<div slStack [gap]="4">
      <div slField readOnly>
        <label slFieldLabel>Approval note</label>
        <sl-mentions [defaultValue]="note" [sources]="people">
          <textarea slTextarea rows="2"></textarea>
        </sl-mentions>
      </div>
      <div slField disabled>
        <label slFieldLabel>Archived note</label>
        <sl-mentions [defaultValue]="note" [sources]="people">
          <textarea slTextarea rows="2"></textarea>
        </sl-mentions>
      </div>
    </div>`),
};

export const Rtl: Story = {
  parameters: scenario('rtl'),
  render: () =>
    story(`<div dir="rtl">
      <div slField>
        <label slFieldLabel>Branch note</label>
        <sl-mentions [defaultValue]="branch" [sources]="people">
          <textarea slTextarea dir="auto" rows="3"></textarea>
        </sl-mentions>
      </div>
    </div>`),
};
