import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import { Cascader } from './index';
import type { CascaderLayoutAxis, CascaderPresentation } from './cascader.types';

/**
 * A cascader on a phone opened its columns under the trigger, narrower than a
 * thumb's reach. It is the sheet every picker rises in: one level per screen,
 * a way back to the level above, and Done for a multiple choice.
 */
describe('the tree of a cascader on a phone', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('is a modal sheet named by the label, one level at a time, the tree holding focus', async () => {
    render(<Regions />);

    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const heading = document.getElementById(panel.getAttribute('aria-labelledby')!)!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(layer()!.dataset['layout']).toBe('drill');
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(heading.textContent).toBe('Region');
    expect(document.activeElement).toBe(panel.querySelector('[role="tree"]'));
    expect(panel.querySelectorAll('[data-part="column"]')).toHaveLength(1);
    expect(panel.querySelector('[data-part="back"]')).toBeNull();
    expect(panel.querySelector('[data-part="footer"]')).toBeNull();
    expect(Math.round(panel.getBoundingClientRect().top)).toBe(64);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(393);
  });

  it('drills one level at a time whatever layout the anchored layer takes', async () => {
    render(<Regions layout="columns" />);
    await open();

    expect(layer()!.dataset['layout']).toBe('drill');
  });

  it('goes down a level on a press and back up by the way back, the sheet standing still', async () => {
    render(<Regions />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const top = panel.getBoundingClientRect().top;

    await userEvent.click(node('Region 2'));
    await vi.waitFor(() => expect(node('Region 2 / Site 1')).toBeDefined());
    const back = panel.querySelector<HTMLElement>('[data-part="back"]')!;

    expect(back.getAttribute('aria-label')).toBe('Back to All');
    expect(back.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(Math.abs(panel.getBoundingClientRect().top - top)).toBeLessThanOrEqual(1);

    await tap(back);
    await vi.waitFor(() => expect(node('Region 1')).toBeDefined());

    expect(panel.querySelector('[data-part="back"]')).toBeNull();
  });

  it('closes on the choice of a leaf, and gives focus back to the trigger', async () => {
    const onValueChange = vi.fn();
    render(<Regions onValueChange={onValueChange} />);
    await open();

    await userEvent.click(node('Region 2'));
    await vi.waitFor(() => expect(node('Region 2 / Site 3')).toBeDefined());
    await userEvent.click(node('Region 2 / Site 3'));
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));

    expect(onValueChange).toHaveBeenLastCalledWith('r2-s3', expect.anything());
    expect(document.activeElement).toBe(trigger());
  });

  it('keeps the sheet of a multiple cascader open, and Done leaves it', async () => {
    render(<Regions multiple />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;

    await userEvent.click(node('Region 1'));
    await vi.waitFor(() => expect(node('Region 1 / Site 1')).toBeDefined());
    await userEvent.click(node('Region 1 / Site 1'));

    expect(layer()!.hasAttribute('data-open')).toBe(true);

    const done = panel.querySelector<HTMLElement>('[data-part="footer"] button')!;

    expect(done.textContent).toBe('Done');
    expect(Math.round(done.closest('[data-part="footer"]')!.getBoundingClientRect().bottom)).toBe(
      852,
    );

    await tap(done);
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open') ?? false).toBe(false));
  });

  it('heads the sheet with a search field the keyboard rises on only at a touch', async () => {
    render(<Regions search />);
    await open();
    const panel = layer()!.querySelector<HTMLElement>('[data-sheet-panel]')!;
    const field = panel.querySelector<HTMLInputElement>('[data-part="search-input"]')!;

    expect(field.closest('[data-part="header"]')).not.toBeNull();
    expect(document.activeElement).not.toBe(field);

    await tap(field);
    await userEvent.keyboard('Site 4');
    await vi.waitFor(() => expect(node('Region 3 / Site 4')).toBeDefined());

    /* An answer keeps the height of a node, however much of the sheet it leaves empty. */
    expect(node('Region 3 / Site 4')!.getBoundingClientRect().height).toBeLessThanOrEqual(56);

    await userEvent.keyboard('{Escape}');

    expect(field.value).toBe('');
    expect(layer()!.hasAttribute('data-open')).toBe(true);
  });

  it.each([
    ['presentation="popover" on a phone', 'popover', 393],
    ['no presentation on a wide screen', undefined, 1024],
  ] as const)('is the anchored layer with %s', async (_, presentation, width) => {
    await page.viewport(width, 852);
    render(<Regions presentation={presentation} />);

    await userEvent.click(trigger());
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));

    expect(layer()!.dataset['presentation']).toBe('popover');
    expect(layer()!.querySelector('[data-part="backdrop"], [data-sheet-panel]')).toBeNull();
  });
});

interface Place {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Place[];
}

const REGIONS: readonly Place[] = Array.from({ length: 6 }, (_, region) => ({
  id: `r${String(region + 1)}`,
  name: `Region ${String(region + 1)}`,
  children: Array.from({ length: 5 }, (__, site) => ({
    id: `r${String(region + 1)}-s${String(site + 1)}`,
    name: `Region ${String(region + 1)} / Site ${String(site + 1)}`,
  })),
}));

interface RegionsProps {
  layout?: CascaderLayoutAxis;
  multiple?: boolean;
  onValueChange?: (value: unknown, details: unknown) => void;
  presentation?: CascaderPresentation | undefined;
  search?: boolean;
}

function Regions({
  layout = 'auto',
  multiple = false,
  onValueChange,
  presentation,
  search = false,
}: RegionsProps) {
  return (
    <Field>
      <FieldLabel>Region</FieldLabel>
      <Cascader
        getChildren={(place: Place) => place.children}
        getKey={(place: Place) => place.id}
        getLabel={(place: Place) => place.name}
        layout={layout}
        nodes={REGIONS}
        onValueChange={(value, details) => onValueChange?.(value, details)}
        search={search}
        selectionMode={multiple ? 'multiple' : 'single'}
        {...(presentation === undefined ? {} : { presentation })}
      />
    </Field>
  );
}

const trigger = () => document.querySelector<HTMLElement>('[data-part="trigger"]')!;
const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="cascader"][data-part="positioner"]');
const node = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="treeitem"]')].find(
    (candidate) => candidate.querySelector('[data-part="label"]')?.textContent === name,
  )!;

/** A finger on the trigger, as a phone opens it. */
async function open() {
  await tap(trigger());
  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  await settle();
}

async function settle() {
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}

async function tap(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const point = {
    x: (frame?.left ?? 0) + box.left + Math.min(20, box.width / 2),
    y: (frame?.top ?? 0) + box.top + box.height / 2,
  };
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
