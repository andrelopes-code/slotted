import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';

import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '../prompt-composer';
import { Mentions } from './mentions';

afterEach(cleanup);

/** The composer empties its field itself, and a field the application writes fires no input event. */
describe('a message sent with a mention', () => {
  it('leaves no tint over the empty field, and no name in the value it posts', async () => {
    render(
      <PromptComposer>
        <Mentions name="message" sources={[{ trigger: '@', items: [{ id: 'u1', label: 'Ana' }] }]}>
          <PromptComposerInput aria-label="Message" />
        </Mentions>
        <PromptComposerFooter>
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>,
    );
    const field = document.querySelector('textarea')!;
    field.focus();
    await userEvent.keyboard('@an');
    await vi.waitFor(() => expect(document.querySelector('[role="option"]')).not.toBeNull());
    await userEvent.keyboard('{Enter}');
    expect(tints()).toBe(1);
    expect(posted()).toBe('@[Ana](u1) ');

    await userEvent.keyboard('{Enter}');

    await vi.waitFor(() => expect(field.value).toBe(''));
    await vi.waitFor(() => expect(tints()).toBe(0));
    expect(posted()).toBe('');
  });
});

function tints(): number {
  return document.querySelectorAll('[data-ui="mentions"] [data-part="mark"]').length;
}

function posted(): string {
  return document.querySelector<HTMLInputElement>('input[name="message"]')!.value;
}
