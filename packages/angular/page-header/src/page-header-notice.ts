import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

/** The tone of a notice: the weight of what waits on the record. */
export type PageHeaderNoticeTone =
  'neutral' | 'accent' | 'secondary' | 'info' | 'success' | 'warning' | 'danger';

/**
 * What waits on the record — a difference to resolve, an overdue item, a
 * closed record to reopen — under the title row, across the title area, and
 * only while it waits. On the consumer's own button or link, with its label
 * projected at the start, its value at the end and a chevron after it. It
 * stays drawn in a narrow header, where the marks are not.
 */
@Component({
  selector: '[slPageHeaderNotice]',
  standalone: true,
  imports: [SlGlyph, SlIcon],
  template: `<span data-part="notice-label" data-part-notice-label=""><ng-content /></span>
    @if (value() !== undefined) {
      {{ ' ' }}<span data-part="notice-value" data-part-notice-value="">{{ value() }}</span>
    }
    <span slIcon directional><svg slGlyph name="chevron-right"></svg></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-part': 'notice',
    'data-part-notice': '',
    '[attr.data-tone]': 'tone()',
  },
})
export class SlPageHeaderNotice {
  /** A figure at the end, in tabular figures: the amount, the count, the date. */
  readonly value = input<string | undefined>(undefined);
  readonly tone = input<PageHeaderNoticeTone>('warning');
}
