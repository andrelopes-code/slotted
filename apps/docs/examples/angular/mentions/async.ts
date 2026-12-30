import { Component, computed, signal } from '@angular/core';
import { filterMentions } from '@slotted/core/mentions';
import type { MentionItem } from '@slotted/core/mentions';
import { SlField, SlFieldDescription, SlFieldLabel } from '@slotted/angular/field';
import { SlMentions } from '@slotted/angular/mentions';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlTextarea } from '@slotted/angular/textarea';

const first = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Felix', 'Gabriela', 'Hugo'];
const last = ['Lima', 'Costa', 'Mendes', 'Rocha', 'Teixeira'];
const directory: MentionItem[] = first.flatMap((given, row) =>
  last.map((family, column) => ({
    id: `user:${row * 10 + column}`,
    label: `${given} ${family}`,
    description: `Branch ${((row + column) % 6) + 1} · ext. ${4100 + row * 10 + column}`,
    avatar: '',
  })),
);

@Component({
  selector: 'app-mentions-async',
  imports: [SlField, SlFieldDescription, SlFieldLabel, SlMentions, SlStack, SlSwitch, SlTextarea],
  template: `
    <div slStack [gap]="4">
      <div slField>
        <label slFieldLabel>Escalation</label>
        <sl-mentions [sources]="sources()">
          <textarea slTextarea rows="3"></textarea>
        </sl-mentions>
        <span slFieldDescription
          >Each query asks the company directory, which answers in 700 ms.</span
        >
      </div>
      <span slSwitch [(checked)]="offline"> Directory offline </span>
    </div>
  `,
})
export class MentionsAsync {
  protected readonly offline = signal(false);
  protected readonly sources = computed(() => {
    const offline = this.offline();

    return [
      {
        trigger: '@',
        search: (query: string, { signal: abort }: { signal: AbortSignal }) =>
          new Promise<MentionItem[]>((resolve, reject) => {
            const timer = setTimeout(() => {
              if (offline) reject(new Error('The directory is offline'));
              else resolve(filterMentions(directory, query).slice(0, 8));
            }, 700);
            abort.addEventListener('abort', () => clearTimeout(timer));
          }),
      },
    ];
  });
}
