import { render } from '@testing-library/react';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';

import { Combobox } from './combobox';
import { ComboboxItem } from './combobox-items';
import { ComboboxContent, ComboboxInput } from './combobox-parts';

const CARRIERS = ['DHL Express', 'FedEx Ground', 'UPS Standard'];

interface CarriersProps {
  readonly carriers: readonly string[];
  readonly loading: boolean;
}

function Carriers({ carriers, loading }: CarriersProps) {
  return (
    <Combobox loading={loading} messages={{ loading: 'Searching carriers…' }}>
      <ComboboxInput aria-label="Carrier" />
      <ComboboxContent aria-label="Carrier">
        {carriers.map((name) => (
          <ComboboxItem key={name} value={name}>
            {name}
          </ComboboxItem>
        ))}
      </ComboboxContent>
    </Combobox>
  );
}

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="combobox"][data-part="positioner"]');
const rows = () => [...layer()!.querySelectorAll<HTMLElement>('[data-part="placeholder"] > *')];
const options = () => [...layer()!.querySelectorAll<HTMLElement>('[role="option"]')];
const status = () => layer()!.querySelector<HTMLElement>('[data-part="status"]')!;
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

async function open() {
  await userEvent.click(document.querySelector<HTMLElement>('[data-part="input"]')!);
  await userEvent.keyboard('{ArrowDown}');
  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  await new Promise((resolve) => setTimeout(resolve, 300));
}

/**
 * A combobox searching a source drew the options of the last query, three rows
 * of a wait and the sentence of the wait, all at once.
 */
describe('a combobox waiting for its options', () => {
  it('draws the first answer as rows where the options will stand', async () => {
    const view = render(<Carriers carriers={[]} loading />);
    await open();
    const waiting = boxes(rows());
    const barStart = Math.round(
      rows()[0]!.querySelector('[data-ui="skeleton"]')!.getBoundingClientRect().left,
    );

    expect(rows()).toHaveLength(3);
    expect(layer()!.querySelector('[data-part="empty"]')).toBeNull();
    expect(status().textContent).toBe('Searching carriers…');
    expect(status().getBoundingClientRect().height).toBeLessThanOrEqual(1);

    view.rerender(<Carriers carriers={CARRIERS} loading={false} />);
    await vi.waitFor(() => expect(options()).toHaveLength(3));
    await new Promise((resolve) => setTimeout(resolve, 300));

    expect(boxes(options())).toEqual(waiting);
    expect(
      Math.round(options()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left),
    ).toBe(barStart);
  });

  it('keeps the options of the last answer while the next one travels', async () => {
    render(<Carriers carriers={CARRIERS} loading />);
    await open();

    expect(options()).toHaveLength(3);
    expect(rows()).toHaveLength(0);
    expect(document.querySelector('[data-part="busy"][data-ui="spinner"]')).not.toBeNull();
  });
});
