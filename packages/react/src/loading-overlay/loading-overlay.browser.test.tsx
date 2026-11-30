import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LoadingOverlay } from './index';

/**
 * A page overlay is a fixed box over the whole viewport from the moment it
 * mounts, waiting or not. The wash dropped its pointer events at rest, but the
 * root under it kept them, so an idle overlay took every click on the page.
 */
describe('a page overlay at rest', () => {
  it('lets a click through to the page under it', () => {
    render(
      <>
        <button
          data-under=""
          style={{ position: 'fixed', insetBlockStart: 10, insetInlineStart: 10 }}
        >
          Close March period
        </button>
        <LoadingOverlay loading={false} scope="page" />
      </>,
    );

    const under = document.elementFromPoint(20, 20);

    expect(under?.closest('[data-under]')).not.toBeNull();
  });

  it('takes the click while it waits', () => {
    render(
      <>
        <button
          data-under=""
          style={{ position: 'fixed', insetBlockStart: 10, insetInlineStart: 10 }}
        >
          Close March period
        </button>
        <LoadingOverlay loading scope="page" />
      </>,
    );

    const under = document.elementFromPoint(20, 20);

    expect(under?.closest('[data-ui="loading-overlay"]')).not.toBeNull();
  });
});
