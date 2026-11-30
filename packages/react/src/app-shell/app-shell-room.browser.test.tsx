import { render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { AppShell } from './app-shell';
import {
  AppShellAside,
  AppShellAsideBody,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
} from './app-shell-parts';

afterEach(() => document.body.replaceChildren());

/**
 * Above 600 pixels the pane stood beside the content whatever that left: a
 * 670-pixel shell with its navigation and a pane gave the content 130 pixels.
 * The pane stands beside the content while the two hold its width and the
 * content's minimum, and lays over the content otherwise.
 */
describe('the room the content keeps beside the pane', () => {
  it.each([
    [670, 'overlay'],
    [1280, 'inline'],
  ] as const)('a %i-pixel shell lays the pane %s', async (width, mode) => {
    render(
      <div style={{ inlineSize: width, blockSize: 500 }}>
        <AppShell defaultAsideOpen>
          <AppShellNav>
            <AppShellNavBody>Orders</AppShellNavBody>
          </AppShellNav>
          <AppShellMain>
            <p>Shipments</p>
          </AppShellMain>
          <AppShellAside>
            <AppShellAsideBody>
              <p>SH-3102</p>
            </AppShellAsideBody>
          </AppShellAside>
        </AppShell>
      </div>,
    );
    const root = () => document.querySelector<HTMLElement>('[data-ui="app-shell"]')!;
    const main = () => document.querySelector('[data-part="main"]')!.getBoundingClientRect();

    await waitFor(() => expect(root().getAttribute('data-aside-mode')).toBe(mode));
    const minimum = 20 * parseFloat(getComputedStyle(document.documentElement).fontSize);

    expect(main().width).toBeGreaterThanOrEqual(minimum);
  });
});
