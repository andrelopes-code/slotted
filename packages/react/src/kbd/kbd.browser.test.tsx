import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Kbd } from './kbd';
import { Shortcut } from './shortcut';

/**
 * A theme that re-tints the tone tokens inside a region keeps key caps opaque
 * through the family's own surface token.
 */
describe('the surface of a key cap', () => {
  const cap = () => document.querySelector('[data-ui="kbd"]') as HTMLElement;

  it('reads --slotted-kbd-surface ahead of the tone token in the soft variant', () => {
    render(
      <div style={{ '--slotted-tone-secondary-surface': 'rgb(1 2 3 / 0.2)' } as never}>
        <div style={{ '--slotted-kbd-surface': 'rgb(250, 240, 230)' } as never}>
          <Kbd variant="soft">K</Kbd>
        </div>
      </div>,
    );
    expect(getComputedStyle(cap()).backgroundColor).toBe('rgb(250, 240, 230)');
  });

  it('keeps the tone token when the family token is absent', () => {
    render(
      <div style={{ '--slotted-tone-secondary-surface': 'rgb(1, 2, 3)' } as never}>
        <Kbd variant="soft">K</Kbd>
      </div>,
    );
    expect(getComputedStyle(cap()).backgroundColor).toBe('rgb(1, 2, 3)');
  });

  it('reads --slotted-kbd-border-color and --slotted-kbd-color in every variant that draws them', () => {
    render(
      <div
        style={
          {
            '--slotted-kbd-border-color': 'rgb(10, 20, 30)',
            '--slotted-kbd-color': 'rgb(40, 50, 60)',
          } as never
        }
      >
        <Kbd variant="outline">K</Kbd>
      </div>,
    );
    const style = getComputedStyle(cap());
    expect(style.borderTopColor).toBe('rgb(10, 20, 30)');
    expect(style.borderBottomColor).toBe('rgb(10, 20, 30)');
    expect(style.color).toBe('rgb(40, 50, 60)');
  });
});

const FACES = `
  @font-face { font-family: 'Top Heavy'; src: local('Liberation Sans');
    ascent-override: 125%; descent-override: 15%; line-gap-override: 0%; }
  @font-face { font-family: 'Bottom Heavy'; src: local('Liberation Sans');
    ascent-override: 70%; descent-override: 55%; line-gap-override: 0%; }
  @font-face { font-family: 'Wide Gap'; src: local('Liberation Sans');
    line-gap-override: 40%; }
`;

/**
 * A key written into a sentence is a proportion of the sentence, and it is
 * meant to leave the line where the sentence put it. In a face whose ascent
 * and descent are not the usual pair the box stood past the line's own
 * extent: a 16-pixel sentence on 24-pixel lines grew to 26.3 pixels around
 * one key in a face with a tall ascent. The key's legend stays on the
 * sentence's baseline, and the line keeps its height, in every face.
 */
describe('a key inside a sentence', () => {
  it.each(
    [
      'Liberation Sans',
      'Liberation Mono',
      'Liberation Serif',
      'Top Heavy',
      'Bottom Heavy',
      'Wide Gap',
    ].flatMap((font) =>
      ([13, 16, 24] as const).flatMap((size) =>
        (['key', 'shortcut'] as const).map((kind) => ({ font, kind, size })),
      ),
    ),
  )('keeps the line and the baseline: $font $size px, $kind', async ({ font, kind, size }) => {
    const style = document.createElement('style');
    style.textContent = `${FACES} [data-probe] { font-family: '${font}'; --slotted-font-family-mono: '${font}'; --slotted-control-font-family: '${font}'; }`;
    document.head.append(style);
    await document.fonts.load(`${size}px '${font}'`, 'HEH');

    const { container } = render(
      <div data-probe="" style={{ fontSize: size, lineHeight: 1.5 }}>
        <p style={{ margin: 0 }}>Press to search</p>
        <p style={{ margin: 0 }}>
          Press
          <span data-sentence="" style={{ display: 'inline-block' }} />{' '}
          {kind === 'key' ? (
            <Kbd size="inherit">
              K<span data-legend="" style={{ display: 'inline-block' }} />
            </Kbd>
          ) : (
            <Shortcut keys="mod+k" platform="windows" size="inherit" />
          )}{' '}
          to search
        </p>
      </div>,
    );
    const [plain, written] = [...container.querySelectorAll('p')].map(
      (line) => line.getBoundingClientRect().height,
    ) as [number, number];
    style.remove();

    expect(written).toBeCloseTo(plain, 0);
    if (kind === 'key') {
      const sentence = container.querySelector('[data-sentence]')!.getBoundingClientRect().bottom;
      const legend = container.querySelector('[data-legend]')!.getBoundingClientRect().bottom;
      expect(Math.abs(legend - sentence)).toBeLessThanOrEqual(1);
    }
  });
});
