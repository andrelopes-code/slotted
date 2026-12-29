import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';

import { Collapsible, CollapsibleMore, CollapsiblePanel } from './collapsible';
import {
  SideNavigation,
  SideNavigationItem,
  SideNavigationList,
  SideNavigationTrigger,
} from './side-navigation';

/** A button the page turned off is off, whatever the component around it allows. */
it('keeps the end of a peeking panel disabled', () => {
  render(
    <Collapsible peek="4rem">
      <CollapsiblePanel>Delivery</CollapsiblePanel>
      <CollapsibleMore disabled>Show more</CollapsibleMore>
    </Collapsible>,
  );

  expect(screen.getByRole('button', { name: 'Show more' })).toBeDisabled();
});

it('keeps the trigger of a navigation row disabled', () => {
  render(
    <SideNavigation>
      <SideNavigationList>
        <SideNavigationItem value="reports">
          <SideNavigationTrigger disabled>Reports</SideNavigationTrigger>
        </SideNavigationItem>
      </SideNavigationList>
    </SideNavigation>,
  );

  expect(screen.getByRole('button', { name: 'Reports' })).toBeDisabled();
});
