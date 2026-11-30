import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Tour } from './tour';
import type { TourHandle, TourStep } from './tour.types';

afterEach(() => document.body.replaceChildren());

const steps: TourStep[] = [
  { id: 'filters', target: '#filters', title: 'Narrow it down' },
  { id: 'export', target: '#export', title: 'Export what you see' },
];

const root = () => document.querySelector<HTMLElement>('[data-ui="tour"]');
const part = (name: string) =>
  document.querySelector<HTMLElement>(`[data-ui="tour"] [data-part="${name}"]`);

/**
 * The step shown last outlived the close. Reopened on it, the card was staged
 * on a frame already placed against the same target, so the placement that
 * marks it ready never ran again: the cutout was drawn, and the card stayed at
 * opacity 0 until Escape.
 */
describe('a tour reopened on the step it closed on', () => {
  it.each([
    ['finished with Done', 'next'],
    ['closed with Close', 'close'],
  ] as const)('draws its card again once %s', async (_, ending) => {
    const tour = { current: null as TourHandle | null };
    render(
      <>
        <button id="filters" type="button">
          Filters
        </button>
        <button id="export" type="button">
          Export
        </button>
        <Tour ref={(node) => void (tour.current = node)} steps={steps} />
      </>,
    );
    act(() => tour.current?.start('export'));
    await waitFor(() => expect(part('surface')).toHaveAttribute('data-ready'));
    fireEvent.click(part(ending)!);
    await waitFor(() => expect(root()).toBeNull());

    act(() => tour.current?.start('export'));

    await waitFor(() => expect(part('title')?.textContent).toBe('Export what you see'));
    await waitFor(() => expect(part('surface')).toHaveAttribute('data-ready'), { timeout: 3000 });
    expect(getComputedStyle(part('surface')!).opacity).toBe('1');
  });
});
