import { DestroyRef, Directive, inject, signal } from '@angular/core';
import { SlToastService } from '@slotted/angular/toast';

import { injectFabClearance } from './fab-clearance';

/**
 * What an application would hold for the demonstrations of the reference page:
 * an upload, a refresh, the toasts of one scene and the room of its button.
 */
@Directive({
  selector: '[slFabDemo]',
  standalone: true,
  exportAs: 'slFabDemo',
  providers: [SlToastService],
})
export class SlFabDemo {
  readonly clearance = injectFabClearance();
  readonly loading = signal(false);
  readonly progress = signal<number | null>(null);

  private readonly toasts = inject(SlToastService);
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  upload() {
    this.progress.set(0);
    this.timer = setInterval(() => {
      this.progress.update((current) => Math.min(100, (current ?? 0) + 5));
      if (this.progress() === 100) clearInterval(this.timer);
    }, 150);
  }

  refresh() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2400);
  }

  say(title: string) {
    this.toasts.show({ title });
  }
}
