import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Stepper, StepperList, StepperStep } from './index';

afterEach(cleanup);

/**
 * A row of steps whose names take several lines. The label could break at any
 * letter, so six long names in a 672-pixel row fell to one-letter columns;
 * each marker sat in the middle of its own label's block, so the markers and
 * the connectors between them stood at six different heights.
 */
describe('a row of steps with long names', () => {
  function steps() {
    render(
      <div style={{ inlineSize: 760 }}>
        <Stepper defaultStep={1} messages={{ label: 'Quarter close' }}>
          <StepperList>
            <StepperStep
              complete
              description="Signed 3 April"
              label="Intercompany reconciliation"
            />
            <StepperStep label="Accruals" />
            <StepperStep description="14 open items" label="Foreign currency revaluation" />
            <StepperStep label="Sign-off" />
          </StepperList>
        </Stepper>
      </div>,
    );
  }

  it('keeps every word whole', () => {
    steps();
    for (const label of document.querySelectorAll<HTMLElement>('[data-part="label"]')) {
      const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent ?? '';
        for (const match of text.matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(node, match.index);
          range.setEnd(node, match.index + match[0].length);
          const lines = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));
          expect(lines.size, match[0]).toBe(1);
        }
      }
    }
  });

  it('stands every marker and connector on one line, beside the first line of its label', () => {
    steps();
    const center = (element: Element) => {
      const rect = element.getBoundingClientRect();
      return rect.top + rect.height / 2;
    };
    const markers = [...document.querySelectorAll('[data-part="marker"]')].map(center);
    const separators = [...document.querySelectorAll('[data-part="separator"]')]
      .filter((element) => element.getBoundingClientRect().width > 0)
      .map(center);

    for (const value of [...markers, ...separators])
      expect(Math.abs(value - markers[0]!)).toBeLessThan(0.75);
    expect(markers.length).toBe(4);
    expect(separators.length).toBe(3);
  });
});
