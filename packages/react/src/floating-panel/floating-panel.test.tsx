import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { FloatingPanel } from './floating-panel';
import {
  FloatingPanelClose,
  FloatingPanelHandle,
  FloatingPanelTitle,
} from './floating-panel-parts';
import type { FloatingPanelProps } from './floating-panel.types';

function Page({ onOpenChange }: Pick<FloatingPanelProps, 'onOpenChange'>) {
  const [open, setOpen] = useState(true);
  return (
    <FloatingPanel
      onOpenChange={(next, request) => {
        onOpenChange(next, request);
        if (!request.cancelled) setOpen(next);
      }}
      open={open}
    >
      <FloatingPanelHandle>
        <FloatingPanelTitle>Calculator</FloatingPanelTitle>
        <FloatingPanelClose />
      </FloatingPanelHandle>
    </FloatingPanel>
  );
}

const panel = () => screen.queryByRole('region', { name: 'Calculator' });
const close = () => screen.getByRole('button', { name: 'Close' });

describe('FloatingPanel', () => {
  it('asks to close with the reason, and stays when the request is refused', () => {
    const asked: unknown[] = [];
    const onOpenChange = vi.fn<FloatingPanelProps['onOpenChange']>((open, request) => {
      asked.push([open, request.previous, request.reason]);
      if (request.reason === 'escape') request.cancel();
    });
    render(<Page onOpenChange={onOpenChange} />);
    close().focus();

    fireEvent.keyDown(close(), { key: 'Escape' });
    expect(panel()).not.toBeNull();
    expect(close()).toHaveFocus();

    fireEvent.click(close());
    expect(panel()).toBeNull();
    expect(asked).toEqual([
      [false, true, 'escape'],
      [false, true, 'dismiss'],
    ]);
  });
});
