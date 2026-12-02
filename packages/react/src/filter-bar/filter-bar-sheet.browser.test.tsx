import { render } from '@testing-library/react';
import { PT_BR } from '@slotted/core/i18n/pt-BR';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { SlottedProvider } from '../i18n';
import { FilterBar } from './index';
import type { FilterBarField } from './index';

const FIELDS: FilterBarField[] = [{ key: 'a', kind: 'set', label: 'A', options: [] }];

afterEach(async () => {
  await page.viewport(412, 915);
});

describe('the match sentence in the builder sheet', () => {
  it.each(['en-US', 'pt-BR'] as const)(
    'stands its words above a full-width control (%s)',
    async (locale) => {
      await page.viewport(393, 852);
      render(
        <SlottedProvider catalogs={{ 'pt-BR': PT_BR }} locale={locale}>
          <FilterBar defaultOpen fields={FIELDS} presentation="builder" />
        </SlottedProvider>,
      );

      await expect.poll(() => document.querySelector('[data-part="join"]')).toBeTruthy();
      const join = document.querySelector<HTMLElement>('[data-part="join"]')!;
      const label = join.querySelector<HTMLElement>('[data-part="join-label"]');
      const control = join.querySelector<HTMLElement>('[data-ui-segmented-control]')!;

      expect(label).not.toBeNull();
      expect(label!.getClientRects()).toHaveLength(1);
      expect(label!.scrollWidth).toBeLessThanOrEqual(label!.clientWidth);
      expect(label!.getBoundingClientRect().bottom).toBeLessThanOrEqual(
        control.getBoundingClientRect().top,
      );
      expect(
        Math.abs(control.getBoundingClientRect().width - join.clientWidth),
      ).toBeLessThanOrEqual(1);

      const [first, second] = [...control.querySelectorAll('[data-part="item"]')].map(
        (item) => item.getBoundingClientRect().width,
      );
      expect(Math.abs(first! - second!)).toBeLessThanOrEqual(1);
    },
  );
});
