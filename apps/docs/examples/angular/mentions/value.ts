import { Component, computed, signal } from '@angular/core';
import { parseMentions } from '@slotted/core/mentions';
import { SlCodeBlock } from '@slotted/angular/code-block';
import { SlField, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlStack } from '@slotted/angular/stack';
import { SlTextarea } from '@slotted/angular/textarea';
import { SlText } from '@slotted/angular/typography';

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

@Component({
  selector: 'app-mentions-value',
  imports: [SlCodeBlock, SlField, SlFieldLabel, SlMentions, SlStack, SlText, SlTextarea],
  template: `
    <div slStack [gap]="3">
      <div slField>
        <label slFieldLabel>Reply</label>
        <sl-mentions [sources]="sources" [(value)]="value">
          <textarea slTextarea rows="3"></textarea>
        </sl-mentions>
      </div>
      <div slCodeBlock [code]="value()" language="text" title="value" [wrap]="true"></div>
      <p slText size="sm" tone="muted">
        Notifies {{ mentioned().length === 0 ? 'nobody' : mentioned().join(', ') }}
      </p>
    </div>
  `,
})
export class MentionsValue {
  protected readonly sources = [{ trigger: '@', items: team }];
  protected readonly value = signal(
    'Thanks @[Ana Lima](user:12), please loop in @[Bruno Costa](user:27).',
  );
  protected readonly mentioned = computed(() =>
    parseMentions(this.value(), ['@']).flatMap((part) =>
      part.kind === 'mention' ? [part.id] : [],
    ),
  );
}
