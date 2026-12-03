import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import { MultiSelect } from './multi-select';
import { MultiSelectItem } from './multi-select-items';
import { MultiSelectContent, MultiSelectControl } from './multi-select-parts';
import type { MultiSelectPresentation } from './multi-select.types';

const CUSTOMERS = ['Alfreds Futterkiste', 'Berglunds snabbköp', 'Blauer See Delikatessen'];

interface CustomersProps {
  readonly loading: boolean;
  readonly presentation?: MultiSelectPresentation;
  readonly customers: readonly string[];
}

function Customers({ customers, loading, presentation = 'popover' }: CustomersProps) {
  return (
    <Field>
      <FieldLabel>Customers</FieldLabel>
      <MultiSelect
        loading={loading}
        messages={{ loading: 'Searching customers…' }}
        presentation={presentation}
      >
        <MultiSelectControl />
        <MultiSelectContent>
          {customers.map((name) => (
            <MultiSelectItem key={name} value={name}>
              {name}
            </MultiSelectItem>
          ))}
        </MultiSelectContent>
      </MultiSelect>
    </Field>
  );
}

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="multi-select"][data-part="positioner"]');
const rows = () => [...layer()!.querySelectorAll<HTMLElement>('[data-part="placeholder"] > *')];
const options = () => [...layer()!.querySelectorAll<HTMLElement>('[role="option"]')];
const status = () => layer()!.querySelector<HTMLElement>('[data-part="status"]')!;
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

/** A press on the control: a mouse anchored, a finger on a phone, as each opens it. */
async function open(by: 'finger' | 'mouse') {
  const control = document.querySelector<HTMLElement>('[data-part="input"]')!;

  if (by === 'mouse') await userEvent.click(control);
  else await touch(control);

  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  await new Promise((resolve) => setTimeout(resolve, 300));
}

async function touch(control: HTMLElement) {
  const box = control.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const point = {
    x: (frame?.left ?? 0) + box.left + Math.min(20, box.width / 2),
    y: (frame?.top ?? 0) + box.top + box.height / 2,
  };
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

/**
 * A multi-select searching a source drew the options of the last query, three
 * rows of a wait and the sentence of the wait, all at once.
 */
describe('a multi-select waiting for its options', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it.each([
    ['anchored', 'popover', 1024, 'mouse'],
    ['in a sheet', 'auto', 390, 'finger'],
  ] as const)(
    'draws the first answer as rows where the options will stand, %s',
    async (_, presentation, width, by) => {
      await page.viewport(width, 844);
      const view = render(<Customers customers={[]} loading presentation={presentation} />);
      await open(by);
      const waiting = boxes(rows());
      const bar = rows()[0]!.querySelector<HTMLElement>('[data-ui="skeleton"]')!;
      const barStart = Math.round(bar.getBoundingClientRect().left);

      expect(rows()).toHaveLength(3);
      expect(layer()!.querySelector('[data-part="empty"]')).toBeNull();
      expect(status().textContent).toBe('Searching customers…');
      expect(status().getBoundingClientRect().height).toBeLessThanOrEqual(1);

      view.rerender(
        <Customers customers={CUSTOMERS} loading={false} presentation={presentation} />,
      );
      await vi.waitFor(() => expect(options()).toHaveLength(3));
      await new Promise((resolve) => setTimeout(resolve, 300));

      expect(boxes(options())).toEqual(waiting);
      expect(
        Math.round(
          options()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left,
        ),
      ).toBe(barStart);
    },
  );

  it('keeps the options of the last answer while the next one travels', async () => {
    await page.viewport(390, 844);
    render(<Customers customers={CUSTOMERS} loading presentation="auto" />);
    await open('finger');

    expect(options()).toHaveLength(3);
    expect(rows()).toHaveLength(0);
    expect(layer()!.querySelector('[data-part="search-icon"] [data-ui="spinner"]')).not.toBeNull();
  });
});
