import type { ReactNode } from 'react';

import { Glyph, Icon } from '../icon';
import { VisuallyHidden } from '../visually-hidden';
import type { StatCardDirection } from './stat-card.types';

export interface DeltaRunProps {
  trend: StatCardDirection;
  /** The direction word a screen reader hears before the number. */
  word: string;
  children: ReactNode;
}

/**
 * What a delta holds, on a card or on its own: one glyph for a rise and a
 * fall, turned over by the sheet for a fall, `minus` for no change, the
 * direction word, and the change.
 */
export function DeltaRun({ trend, word, children }: DeltaRunProps) {
  return (
    <>
      <span aria-hidden="true" data-part="indicator" data-part-indicator="">
        <Icon directional={trend !== 'flat'}>
          <Glyph name={trend === 'flat' ? 'minus' : 'trending-up'} />
        </Icon>
      </span>
      <VisuallyHidden>{word} </VisuallyHidden>
      {children}
    </>
  );
}
