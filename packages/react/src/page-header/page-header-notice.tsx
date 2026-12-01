import { keyedProps } from '@slotted/core/selector-key';

import { Glyph, Icon } from '../icon';
import type { PageHeaderNoticeProps, PageHeaderNoticeRootProps } from './page-header.types';

/**
 * What waits on the record — a difference to resolve, an overdue item, a
 * closed record to reopen — under the title row, across the title area, and
 * only while it waits. A button by default, with its label at the start, its
 * value at the end and a chevron after it; `render` makes it a router's link.
 * It stays drawn in a narrow header, where the marks are not.
 */
export function PageHeaderNotice({
  children,
  ref,
  render,
  tone = 'warning',
  type = 'button',
  value,
  ...nativeProps
}: PageHeaderNoticeProps) {
  const rootProps: PageHeaderNoticeRootProps = keyedProps({
    ...nativeProps,
    children: (
      <>
        <span {...keyedProps({ 'data-part': 'notice-label' })}>{children}</span>
        {value === undefined ? null : (
          <>
            {' '}
            <span {...keyedProps({ 'data-part': 'notice-value' })}>{value}</span>
          </>
        )}
        <Icon directional>
          <Glyph name="chevron-right" />
        </Icon>
      </>
    ),
    'data-part': 'notice',
    'data-tone': tone,
  });
  if (render !== undefined) return render(rootProps);

  return <button {...rootProps} ref={ref} type={type} />;
}
