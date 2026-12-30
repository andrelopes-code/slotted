import { Component, signal } from '@angular/core';
import { SlMentions } from '@slotted/angular/mentions';
import {
  SlPromptComposer,
  SlPromptComposerFooter,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import type { MentionSource } from '@slotted/core/mentions';

const commands = [
  { id: 'assign', label: 'assign', description: 'Take this conversation' },
  { id: 'snooze', label: 'snooze', description: 'Bring it back tomorrow at 9:00' },
  { id: 'close', label: 'close', description: 'Mark it as answered' },
];

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

const outcomes: Record<string, string> = {
  assign: 'The conversation is yours.',
  snooze: 'The conversation comes back tomorrow at 9:00.',
  close: 'The conversation is marked as answered.',
};

@Component({
  selector: 'app-mentions-commands',
  imports: [
    SlMentions,
    SlPromptComposer,
    SlPromptComposerFooter,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <form slPromptComposer>
        <sl-mentions [sources]="sources">
          <textarea
            slPromptComposerInput
            [(value)]="value"
            aria-label="Reply"
            placeholder="Reply, or type / for a command"
          ></textarea>
        </sl-mentions>
        <div slPromptComposerFooter>
          <button slPromptComposerSubmit></button>
        </div>
      </form>

      <p slText role="status" size="sm" tone="muted">{{ outcome() }}</p>
    </div>
  `,
})
export class MentionsCommands {
  protected readonly value = signal('');
  protected readonly outcome = signal('No command ran yet.');

  protected readonly sources: MentionSource[] = [
    {
      trigger: '/',
      at: 'start',
      items: commands,
      onSelect: (item, request) => {
        request.cancel();
        this.value.set('');
        this.outcome.set(outcomes[item.id] ?? '');
      },
    },
    { trigger: '@', items: team },
  ];
}
