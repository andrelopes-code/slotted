import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Upload } from './upload';
import type { UploadFile } from './upload.types';

const SENDING: UploadFile = {
  key: 'dock-photo:4100000',
  name: 'dock-photo-pallet-6.jpg',
  size: 4_100_000,
  type: '',
  kind: 'image',
  status: 'uploading',
  loaded: 2_542_000,
  total: 4_100_000,
  attempts: 1,
};

/* The bar was the row's bottom edge, laid over the border from one side to the
   other, where nothing else in the row stands. It is content now: inside the
   row's inset on both sides and at the bottom, under the name and the status,
   in the list layout, the narrow one and the grid. */
describe.each([
  ['list', 480, 'list'],
  ['narrow list', 320, 'list'],
  ['grid', 480, 'grid'],
] as const)('the progress bar of a file being sent, in the %s layout', (_, width, layout) => {
  it('stands inside the row inset, under the row content', () => {
    const { container } = render(
      <div style={{ inlineSize: width }}>
        <Upload defaultFiles={[SENDING]} label="Documents" layout={layout} multiple />
      </div>,
    );
    const item = container.querySelector<HTMLElement>('[data-part-item]')!;
    const bar = container.querySelector('[data-part-progress]')!.getBoundingClientRect();
    const body = container.querySelector('[data-part-item] [data-part-body]')!;
    const box = item.getBoundingClientRect();
    const style = getComputedStyle(item);
    const inset = (side: 'Left' | 'Right' | 'Bottom') =>
      parseFloat(style[`border${side}Width`]) + parseFloat(style[`padding${side}`]);

    expect(bar.left).toBeCloseTo(box.left + inset('Left'), 0);
    expect(bar.right).toBeCloseTo(box.right - inset('Right'), 0);
    expect(bar.bottom).toBeCloseTo(box.bottom - inset('Bottom'), 0);
    expect(bar.top).toBeGreaterThanOrEqual(body.getBoundingClientRect().bottom);
  });
});
