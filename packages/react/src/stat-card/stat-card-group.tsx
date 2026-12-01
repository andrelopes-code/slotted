import { keyedProps } from '@slotted/core/selector-key';
import '@slotted/styles/stat-card/stat-card.css';

import { usePageSizeClass } from '../page/use-page-size-class';
import type { StatCardGroupProps, StatCardGroupRootProps } from './stat-card.types';

/**
 * A page's figures, drawn by the page's size class. `auto` is a grid of the
 * tiles each card draws on a desk, and one panel of rows in the compact size
 * class, led by the first figure in danger, else in warning, else the first.
 * The cards keep their markup: the stylesheet draws each as a tile or a row.
 */
export function StatCardGroup({
  children,
  form = 'auto',
  render,
  ...nativeProps
}: StatCardGroupProps) {
  const sizeClass = usePageSizeClass();
  const compactForm = sizeClass === 'compact' ? 'panel' : 'grid';
  const resolved = form === 'auto' ? compactForm : form;

  const rootProps: StatCardGroupRootProps = keyedProps({
    ...nativeProps,
    children,
    'data-form': resolved,
    'data-part': 'root',
    'data-ui': 'stat-card',
    'data-variant': 'group',
  });

  return render === undefined ? <div {...rootProps} /> : render(rootProps);
}
