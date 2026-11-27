import { Component, DestroyRef, inject, signal } from '@angular/core';
import { SlLink } from '@slotted/angular/link';
import { SlMarkdown, SlMarkdownEmpty } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-markdown-states',
  imports: [SlLink, SlMarkdown, SlMarkdownEmpty, SlStack, SlText],
  template: `
    <div slStack [gap]="5">
      <p slText size="sm" tone="muted">loading</p>
      <div slMarkdown loading size="md" [tree]="null"></div>

      <p slText size="sm" tone="muted">empty</p>
      <div slMarkdown size="md" [tree]="null">
        <span slMarkdownEmpty>
          No handover notes yet. <a slLink href="#new-note">Write the first one</a>.
        </span>
      </div>

      <p slText size="sm" tone="muted">error with retryable</p>
      <div
        slMarkdown
        retryable
        size="md"
        [loading]="loading()"
        [status]="failed() ? 'error' : 'ready'"
        [tree]="null"
        (retry)="retry()"
      ></div>
    </div>
  `,
})
export class MarkdownStates {
  protected readonly failed = signal(true);
  protected readonly loading = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected retry(): void {
    this.failed.set(false);
    this.loading.set(true);
    this.timer = setTimeout(() => {
      this.loading.set(false);
      this.failed.set(true);
    }, 1500);
  }
}
