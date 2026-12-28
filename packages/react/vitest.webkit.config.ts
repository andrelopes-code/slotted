import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// @ts-expect-error -- build tooling, resolved by Node rather than by the package tsconfig
import { coreSourceAliases } from '../../scripts/source-aliases.mjs';

/**
 * The tests whose answer differs between the engines, which run in Chromium too:
 * the order in which the listeners of a window hear a `popstate`, the events of
 * a scroll under a resting mouse, and the clamped texts, whose box WebKit never
 * trims. A configuration of its own, so a
 * run of the other suites asks for no second browser: Playwright's WebKit needs
 * system libraries (`playwright install --with-deps webkit`).
 */
export default defineConfig({
  plugins: [react()],
  resolve: { alias: coreSourceAliases() },
  cacheDir: 'node_modules/.vite/webkit',
  test: {
    include: [
      'src/drawer/drawer-navigation.browser.test.tsx',
      'src/keys-under-pointer.browser.test.tsx',
      'src/test/clamped-text.browser.test.tsx',
    ],
    setupFiles: ['./src/test/setup.browser.ts'],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({
        contextOptions: { hasTouch: true, viewport: { width: 412, height: 915 } },
      }),
      instances: [{ browser: 'webkit' }],
      viewport: { width: 412, height: 915 },
    },
  },
});
