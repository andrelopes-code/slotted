import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CodeBlock } from './index';

const CODE = Array.from({ length: 12 }, (_, index) => `const line${index} = ${index};`).join('\n');

/**
 * The reveal control is flush with the bottom of a rounded block, and the
 * block does not clip. Its hover ground was square: at an 18-pixel radius the
 * two bottom corners of the ground stood outside the block's border. The
 * control takes the block's inner corners in every state.
 */
describe('the reveal control of a folded block', () => {
  it.each(['0px', '6px', '18px', '24px'])('follows the corners of a %s block', (radius) => {
    const { container } = render(
      <div style={{ ['--slotted-code-block-radius' as string]: radius }}>
        <CodeBlock code={CODE} collapseAfter={4} language="ts" />
      </div>,
    );
    const block = container.querySelector('[data-ui="code-block"]')!;
    const reveal = getComputedStyle(container.querySelector('[data-part="reveal"]')!);
    const root = getComputedStyle(block);
    const inner = Math.max(
      0,
      parseFloat(root.borderBottomLeftRadius) - parseFloat(root.borderBottomWidth),
    );

    expect(parseFloat(reveal.borderBottomLeftRadius)).toBeCloseTo(inner, 0);
    expect(parseFloat(reveal.borderBottomRightRadius)).toBeCloseTo(inner, 0);
  });
});
