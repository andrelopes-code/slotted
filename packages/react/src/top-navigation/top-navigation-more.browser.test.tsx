import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  TopNavigation,
  TopNavigationItem,
  TopNavigationLink,
  TopNavigationList,
  TopNavigationNav,
} from './index';

/**
 * The navigation menu's item rule, as a page that loads that stylesheet after
 * this family's has it last in the layer.
 */
const later = document.createElement('style');
later.textContent =
  '@layer slotted.components { [data-ui-navigation-menu] > [data-part-list] > [data-part-item] { display: flex; } }';

beforeEach(() => {
  document.head.append(later);
});

afterEach(() => {
  cleanup();
  later.remove();
});

/**
 * `more` is hidden while nothing folds. The rule that hid it had the weight of
 * the navigation menu's own item rule, which shows every item, and lost
 * whenever that stylesheet loaded after this one: a wide bar drew `more`,
 * and pressing it opened an empty panel.
 */
describe('more, while nothing folds', () => {
  it('is not drawn, whatever stylesheet loaded last', () => {
    render(
      <div style={{ inlineSize: 1200 }}>
        <TopNavigation defaultValue="dashboard">
          <TopNavigationNav>
            <TopNavigationList>
              <TopNavigationItem value="dashboard">
                <TopNavigationLink href="#dashboard">Dashboard</TopNavigationLink>
              </TopNavigationItem>
              <TopNavigationItem value="orders">
                <TopNavigationLink href="#orders">Orders</TopNavigationLink>
              </TopNavigationItem>
            </TopNavigationList>
          </TopNavigationNav>
        </TopNavigation>
      </div>,
    );
    const item = document.querySelector('[data-part="more"]')!.parentElement!;
    expect(getComputedStyle(item).display).toBe('none');
  });
});
