import { Component, computed, signal } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import type { MarkdownTaskChange } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import type { MarkdownNode } from '@slotted/core/markdown';

const TASKS = [
  'Confirm the pickup window',
  'Print the packing list',
  'Attach the customs forms',
  'Release the order',
];

@Component({
  selector: 'app-markdown-tasks',
  imports: [SlMarkdown, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <p slText size="sm" tone="muted">With editableTasks</p>
      <div slMarkdown editableTasks size="md" [tree]="tree()" (taskChange)="toggle($event)"></div>

      <p slText size="sm" tone="muted">Without editableTasks</p>
      <div slMarkdown size="md" [tree]="tree()"></div>
    </div>
  `,
})
export class MarkdownTasks {
  protected readonly done = signal([true, false, false, false]);
  protected readonly tree = computed<MarkdownNode>(() => ({
    type: 'root',
    children: [
      {
        type: 'list',
        ordered: false,
        spread: false,
        children: TASKS.map((task, index) => ({
          type: 'listItem',
          checked: this.done()[index] ?? false,
          spread: false,
          children: [{ type: 'paragraph', children: [{ type: 'text', value: task }] }],
        })),
      },
    ],
  }));

  protected toggle({ index, checked }: MarkdownTaskChange): void {
    this.done.update((current) =>
      current.map((value, position) => (position === index ? checked : value)),
    );
  }
}
