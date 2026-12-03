import { describe, expect, it } from 'vitest';

import { listViewport } from './list-viewport';

describe('listViewport', () => {
  it('is the list’s own scroll when the list scrolls on its own', () => {
    const list = element({ top: 0, bottom: 300 });
    Object.defineProperties(list, {
      clientHeight: { value: 300 },
      scrollTop: { value: 120 },
    });

    expect(listViewport(list, null)).toEqual({ offset: 120, size: 300 });
  });

  it('is the layer less the header and the footer in a sheet', () => {
    const { list, scroller } = sheet({ listTop: -400, headerBottom: 120, footerTop: 780 });

    expect(listViewport(list, scroller)).toEqual({ offset: 520, size: 660 });
  });

  it('starts at the list’s top while the list is below the header', () => {
    const { list, scroller } = sheet({ listTop: 200, headerBottom: 190, footerTop: 780 });

    expect(listViewport(list, scroller)).toEqual({ offset: 0, size: 580 });
  });

  it('answers for where the panel is going while it is still rising', () => {
    const { list, scroller } = sheet({ listTop: 820, headerBottom: 720, footerTop: null });
    list.parentElement!.style.transform = 'matrix(1, 0, 0, 1, 0, 600)';

    expect(listViewport(list, scroller)).toEqual({ offset: 0, size: 632 });
  });

  it('reads a three-dimensional matrix the same way', () => {
    const { list, scroller } = sheet({ listTop: 820, headerBottom: 720, footerTop: null });
    list.parentElement!.style.transform =
      'matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 600, 0, 1)';

    expect(listViewport(list, scroller)).toEqual({ offset: 0, size: 632 });
  });

  it('runs to the foot of the layer without a footer', () => {
    const { list, scroller } = sheet({ listTop: -100, headerBottom: 120, footerTop: null });

    expect(listViewport(list, scroller)).toEqual({ offset: 220, size: 732 });
  });
});

interface SheetBoxes {
  readonly listTop: number;
  readonly headerBottom: number;
  readonly footerTop: number | null;
}

function sheet({ listTop, headerBottom, footerTop }: SheetBoxes) {
  const scroller = element({ top: 0, bottom: 852 });
  const panel = document.createElement('div');
  const header = element({ top: headerBottom - 100, bottom: headerBottom });
  const list = element({ top: listTop, bottom: listTop + 3000 });
  header.dataset['part'] = 'header';
  panel.append(header, list);
  if (footerTop !== null) {
    const footer = element({ top: footerTop, bottom: footerTop + 72 });
    footer.dataset['part'] = 'footer';
    panel.append(footer);
  }

  return { list, scroller };
}

function element(box: { top: number; bottom: number }): HTMLElement {
  const node = document.createElement('div');
  node.getBoundingClientRect = () => DOMRect.fromRect({ y: box.top, height: box.bottom - box.top });

  return node;
}
