import { observeFabBadge, observeFabSwap } from '@slotted/core/fab';
import { useContext, useEffect, useImperativeHandle, useState } from 'react';

import { Badge } from '../badge';
import { Glyph, Icon } from '../icon';
import { Loader } from '../progress-indicator';
import { FabFacesContext } from './fab-context';
import type { FabFace } from './fab-context';
import type { FabBadgeProps, FabGroupProps, FabIconProps, FabLabelProps } from './fab.types';

/**
 * The mark of a button or of an action. In a button it turns into a cross
 * while the actions are open, into the loader while it waits and into a check
 * at the end of a progress; another glyph written in it takes its place in motion.
 */
export function FabIcon({ children, ref, ...nativeProps }: FabIconProps) {
  const [icon, setIcon] = useState<HTMLSpanElement | null>(null);
  const { faces, shown } = useContext(FabFacesContext);

  useImperativeHandle(ref, () => icon as HTMLSpanElement, [icon]);
  useEffect(() => (icon === null ? undefined : observeFabSwap(icon).destroy), [icon]);

  return (
    <span aria-hidden="true" {...nativeProps} data-part="icon" data-part-icon="" ref={setIcon}>
      <span
        data-face="mark"
        data-part="face"
        data-part-face=""
        data-shown={shown === 'mark' ? '' : undefined}
      >
        {children}
      </span>

      {faces.map((face) => (
        <span
          data-face={face}
          data-part="face"
          data-part-face=""
          data-shown={shown === face ? '' : undefined}
          key={face}
        >
          <FaceArtwork face={face} />
        </span>
      ))}
    </span>
  );
}

function FaceArtwork({ face }: { readonly face: FabFace }) {
  if (face === 'wait') return <Loader decorative />;

  return (
    <Icon>
      <Glyph name={face === 'cross' ? 'x' : 'check'} />
    </Icon>
  );
}

/**
 * One to three words that start with a verb: the name of the button, seen or
 * folded away. Other words take their place in motion, and the width goes with them.
 */
export function FabLabel({ children, ref, ...nativeProps }: FabLabelProps) {
  const [label, setLabel] = useState<HTMLSpanElement | null>(null);

  useImperativeHandle(ref, () => label as HTMLSpanElement, [label]);
  useEffect(() => {
    if (label === null || label.closest('[data-part="button"]') === null) return undefined;

    return observeFabSwap(label, true).destroy;
  }, [label]);

  return (
    <span {...nativeProps} data-part="label" data-part-label="" ref={setLabel}>
      <span data-face="label" data-part="face" data-part-face="">
        {children}
      </span>
    </span>
  );
}

/**
 * A count or a dot on the shoulder of the button. Written after the label, it
 * is read after it: what the number counts is `VisuallyHidden` content of the
 * badge. A number that grows is told once by a light that leaves the badge.
 */
export function FabBadge(props: FabBadgeProps) {
  const [badge, setBadge] = useState<HTMLSpanElement | null>(null);

  useEffect(() => (badge === null ? undefined : observeFabBadge(badge)), [badge]);

  return (
    <>
      {/* The space keeps the label and the count two words in the name of the button. */}{' '}
      <span data-part="badge" data-part-badge="" ref={setBadge}>
        <Badge size="sm" tone="danger" variant="solid" {...props} />
      </span>
    </>
  );
}

/**
 * Two to five buttons on one surface, each a `FabButton` with its icon over
 * its label. Name what they have in common with `aria-label`.
 */
export function FabGroup(props: FabGroupProps) {
  return <div role="group" {...props} data-part="group" data-part-group="" />;
}
