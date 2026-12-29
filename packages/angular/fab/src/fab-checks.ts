import { isDevMode } from '@angular/core';

const reported = new Set<string>();

/** In development, one `console.error` per message the first time a part is written in a way nobody can use. */
export function reportFab(wrong: boolean, message: string): void {
  if (!isDevMode() || !wrong || reported.has(message)) return;

  reported.add(message);
  console.error(message);
}
