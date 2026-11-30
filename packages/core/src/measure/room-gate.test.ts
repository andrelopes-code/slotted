import { describe, expect, it, vi } from 'vitest';

import { createRoomGate } from './room-gate';

function box(width: number): Element {
  const node = document.createElement('div');
  node.getBoundingClientRect = () => new DOMRect(0, 0, width, 10);

  return node;
}

describe('the room a content keeps beside a region', () => {
  it('is short when the content and the region beside it hold less than the need', () => {
    const onChange = vi.fn();
    const content = box(130);
    const pane = box(280);

    const gate = createRoomGate({
      content: () => content,
      beside: () => pane,
      need: () => 600,
      watch: [],
      onChange,
    });

    expect(gate.cramped()).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('counts the room the region took once it stands over the content instead', () => {
    const content = box(410);

    const gate = createRoomGate({
      content: () => content,
      beside: () => null,
      need: () => 600,
      watch: [],
      onChange: () => {},
    });

    expect(gate.cramped()).toBe(true);
  });

  it('is not short with room, nor before the content is laid out', () => {
    const wide = createRoomGate({
      content: () => box(700),
      beside: () => box(280),
      need: () => 600,
      watch: [],
      onChange: () => {},
    });
    const unlaid = createRoomGate({
      content: () => box(0),
      beside: () => null,
      need: () => 600,
      watch: [],
      onChange: () => {},
    });

    expect(wide.cramped()).toBe(false);
    expect(unlaid.cramped()).toBe(false);
  });
});
