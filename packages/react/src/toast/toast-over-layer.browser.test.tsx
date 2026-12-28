import { act, render, screen } from '@testing-library/react';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Dialog, DialogBody, DialogContent, DialogTitle } from '../dialog';
import { Drawer, DrawerBody, DrawerPanel } from '../drawer';
import { animationsEnd } from '../test/animations';
import type { ToastAttach } from './index';
import { createToaster, ToasterProvider, ToastRegion } from './index';

/**
 * A message answers what the reader did inside a modal layer, so it stands over
 * every layer: it is pressed, reached and announced while the rest of the page
 * is inert, and using it closes nothing.
 */
describe.each<[string, ToastAttach]>([
  ['in a portal', 'portal'],
  ['inside the root of the application', 'viewport'],
])('a toast %s over an open modal drawer', (_, attach) => {
  let toaster = createToaster();

  afterEach(() => {
    act(() => toaster.clear());
    toaster = createToaster();
  });

  describe.each([
    ['before', false],
    ['after', true],
  ])('shown %s the drawer opens', (__, late) => {
    it('runs its action on a press, and the drawer stays open', async () => {
      const { undo, onOpenChange } = await openWithToast({ late });

      await userEvent.click(action());

      expect(undo).toHaveBeenCalledTimes(1);
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(drawer().isConnected).toBe(true);
    });

    it('takes the focus and keeps it, and gives it to the drawer when it leaves', async () => {
      await openWithToast({ late });

      act(() => action().focus());
      await frames(3);
      expect(document.activeElement).toBe(action());

      await userEvent.click(message()!.querySelector('[data-part="close"]')!);
      await vi.waitFor(() => expect(message()).toBeNull());

      expect(drawer().contains(document.activeElement)).toBe(true);
    });

    it('is reached by F6, and gives the focus back to the control it came from', async () => {
      const { onOpenChange } = await openWithToast({ late });
      const inside = screen.getByRole('button', { name: 'Archive' });
      act(() => inside.focus());

      await userEvent.keyboard('{F6}');
      const reached = document.activeElement === message();
      await userEvent.keyboard('{Escape}');
      await vi.waitFor(() => expect(message()).toBeNull());

      expect(reached).toBe(true);
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(document.activeElement).toBe(inside);
    });

    it('is announced: no ancestor of a live region is inert, and no panel hides it', async () => {
      await openWithToast({ late });

      const regions = [...document.querySelectorAll('[data-slotted-live-announcer] [aria-live]')];

      expect(regions).toHaveLength(2);
      expect(regions.map((region) => region.closest('[inert]'))).toEqual([null, null]);
      /* WebKit takes everything outside such a node out of the accessibility tree. */
      expect(document.querySelector('[aria-modal="true"]')).toBeNull();
      await vi.waitFor(() =>
        expect(regions.map((region) => region.textContent).join('')).toContain('Archived'),
      );
    });

    it('leaves the rest of the page inert', async () => {
      await openWithToast({ late });

      act(() => page().focus());

      expect(page().closest('[inert]')).not.toBeNull();
      expect(document.activeElement).not.toBe(page());
    });

    it('holds over a dialog that is over the drawer, and Escape closes only the dialog', async () => {
      const { undo, onOpenChange, onDialogChange } = await openWithToast({ late, dialog: true });

      await userEvent.click(action());
      expect(undo).toHaveBeenCalledTimes(1);
      expect(onDialogChange).not.toHaveBeenCalled();
      expect(page().closest('[inert]')).not.toBeNull();

      act(() => screen.getByRole('button', { name: 'Confirm' }).focus());
      await userEvent.keyboard('{Escape}');

      expect(onDialogChange).toHaveBeenCalledTimes(1);
      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });

  it('leaves a part of the page that arrives under the drawer inert', async () => {
    const { rerender } = await openWithToast({ late: false });

    rerender({ route: 'second' });
    await frames(2);

    expect(page().textContent).toBe('Page of second');
    expect(page().closest('[inert]')).not.toBeNull();
  });

  async function openWithToast({ late, dialog = false }: { late: boolean; dialog?: boolean }) {
    const undo = vi.fn();
    const onOpenChange = vi.fn();
    const onDialogChange = vi.fn();
    const show = () =>
      act(() => {
        toaster.show({
          title: 'Archived',
          duration: 0,
          actions: (
            <button onClick={undo} type="button">
              Undo
            </button>
          ),
        });
      });
    const screenOf = ({ open, route = 'first' }: { open: boolean; route?: string }) => (
      <ToasterProvider value={toaster}>
        <ToastRegion attach={attach} placement="top" />
        <main key={route}>
          <button type="button">Page of {route}</button>
        </main>
        <Drawer onOpenChange={onOpenChange} open={open} side="bottom" size="content">
          <DrawerPanel aria-label="Filters">
            <DrawerBody>
              <button type="button">Archive</button>
            </DrawerBody>
          </DrawerPanel>
        </Drawer>
        <Dialog onOpenChange={onDialogChange} open={open && dialog}>
          <DialogContent>
            <DialogTitle>Sure</DialogTitle>
            <DialogBody>
              <button type="button">Confirm</button>
            </DialogBody>
          </DialogContent>
        </Dialog>
      </ToasterProvider>
    );

    const view = render(screenOf({ open: false }));
    if (!late) show();
    view.rerender(screenOf({ open: true }));
    await settled();
    if (late) show();
    await settled();

    return {
      undo,
      onOpenChange,
      onDialogChange,
      rerender: ({ route }: { route: string }) => view.rerender(screenOf({ open: true, route })),
    };
  }
});

const message = () => document.querySelector<HTMLElement>('[data-ui="toast"] [data-part="item"]');
const action = () => screen.getByText('Undo');
const drawer = () => document.querySelector<HTMLElement>('[role="dialog"][aria-label="Filters"]')!;
const page = () => screen.getByText(/^Page of/);

/** The entries of the drawer and of the message are over. */
async function settled(): Promise<void> {
  await frames(2);
  await animationsEnd();
}

async function frames(count: number): Promise<void> {
  for (let frame = 0; frame < count; frame += 1)
    await new Promise((resolve) => requestAnimationFrame(resolve));
}
