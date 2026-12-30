import type { MentionSource } from '@slotted/core/mentions';
import { cleanup, render } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';

import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '../prompt-composer';
import { Textarea } from '../textarea';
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

/** A source of commands in a controlled composer: the pick runs an action and the field is left empty. */
describe('a command behind a slash', () => {
  it('runs once, writes no name, and leaves the field ready for the next one', async () => {
    const run = vi.fn();
    const onMentions = vi.fn();
    render(<Commands onMentions={onMentions} run={run} />);
    const field = document.querySelector('textarea')!;
    field.focus();

    for (const count of [1, 2]) {
      await userEvent.keyboard('/as');
      await vi.waitFor(() => expect(options()).toEqual(['assign']));
      await userEvent.keyboard('{Enter}');

      await vi.waitFor(() => expect(field.value).toBe(''));
      expect(run).toHaveBeenCalledTimes(count);
      expect(options()).toEqual([]);
      expect(document.activeElement).toBe(field);
    }
    expect(onMentions.mock.calls.map(([value]) => value as string)).not.toContain('/assign ');
  });

  it('opens nothing after the first character of the text', async () => {
    render(<Commands onMentions={vi.fn()} run={vi.fn()} />);
    document.querySelector('textarea')!.focus();

    await userEvent.keyboard('3 /as');

    expect(options()).toEqual([]);
  });

  it('opens at the caret when its source arrives, and closes when the source goes', async () => {
    const list = (sources: readonly MentionSource[]) => (
      <Mentions sources={sources}>
        <Textarea aria-label="Message" />
      </Mentions>
    );
    const { rerender } = render(list([]));
    document.querySelector('textarea')!.focus();
    await userEvent.keyboard('/');
    expect(options()).toEqual([]);

    rerender(list([{ trigger: '/', items: COMMANDS }]));
    await vi.waitFor(() => expect(options()).toEqual(['assign', 'close']));

    rerender(list([]));
    await vi.waitFor(() => expect(options()).toEqual([]));
  });
});

const COMMANDS = [
  { id: 'assign', label: 'assign' },
  { id: 'close', label: 'close' },
];

interface CommandsProps {
  readonly onMentions: (value: string) => void;
  readonly run: (id: string) => void;
}

function Commands({ onMentions, run }: CommandsProps) {
  const [value, setValue] = useState('');

  return (
    <PromptComposer value={value} onValueChange={setValue}>
      <Mentions
        sources={[
          {
            trigger: '/',
            at: 'start',
            items: COMMANDS,
            onSelect: (item, request) => {
              request.cancel();
              setValue('');
              run(item.id);
            },
          },
        ]}
        onValueChange={onMentions}
      >
        <PromptComposerInput aria-label="Message" />
      </Mentions>
    </PromptComposer>
  );
}

function options(): string[] {
  return [...document.querySelectorAll('[role="option"]')].map((row) => row.textContent ?? '');
}

function tints(): number {
  return document.querySelectorAll('[data-ui="mentions"] [data-part="mark"]').length;
}

function posted(): string {
  return document.querySelector<HTMLInputElement>('input[name="message"]')!.value;
}
