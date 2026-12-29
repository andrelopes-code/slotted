import {
  afterNextRender,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  ViewEncapsulation,
} from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import type {
  BadgeLive,
  BadgeShape,
  BadgeSize,
  BadgeTone,
  BadgeVariant,
} from '@slotted/angular/badge';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlLoader } from '@slotted/angular/progress-indicator';
import { observeFabBadge, observeFabSwap } from '@slotted/core/fab';

import { SlFabButton } from './fab-button';

/**
 * The mark of a button or of an action. In a button it turns into a cross
 * while the actions are open, into the loader while it waits and into a check
 * at the end of a progress; another glyph written in it takes its place in motion.
 */
@Component({
  selector: 'span[slFabIcon]',
  standalone: true,
  imports: [SlGlyph, SlIcon, SlLoader],
  template: `
    <span
      data-face="mark"
      data-part="face"
      data-part-face=""
      [attr.data-shown]="shows('mark') ? '' : null"
      ><ng-content
    /></span>
    @for (face of button?.faces() ?? []; track face) {
      <span
        data-part="face"
        data-part-face=""
        [attr.data-face]="face"
        [attr.data-shown]="shows(face) ? '' : null"
      >
        @if (face === 'wait') {
          <div slLoader decorative></div>
        } @else {
          <span slIcon><svg slGlyph [name]="face === 'cross' ? 'x' : 'check'"></svg></span>
        }
      </span>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'aria-hidden': 'true', 'data-part': 'icon', 'data-part-icon': '' },
})
export class SlFabIcon {
  /** Absent in an action, whose icon has one face. */
  protected readonly button = inject(SlFabButton, { optional: true });

  constructor() {
    observe((native) => observeFabSwap(native).destroy);
  }

  protected shows(face: string) {
    return (this.button?.shown() ?? 'mark') === face;
  }
}

/**
 * One to three words that start with a verb: the name of the button, seen or
 * folded away. Other words take their place in motion, and the width goes with them.
 */
@Component({
  selector: 'span[slFabLabel]',
  standalone: true,
  template: `<span data-face="label" data-part="face" data-part-face=""><ng-content /></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'data-part': 'label', 'data-part-label': '' },
})
export class SlFabLabel {
  constructor() {
    if (inject(SlFabButton, { optional: true }) === null) return;

    observe((native) => observeFabSwap(native, true).destroy);
  }
}

/**
 * A count or a dot on the shoulder of the button. Written after the label, it
 * is read after it: what the number counts is `slVisuallyHidden` content of the
 * badge. A number that grows is told once by a light that leaves the badge.
 */
@Component({
  selector: 'span[slFabBadge]',
  standalone: true,
  imports: [SlBadge],
  /* The space keeps the label and the count two words in the name of the button. */
  template: `&ngsp;<span
      slBadge
      [count]="count()"
      [live]="live()"
      [locale]="locale()"
      [max]="max()"
      [shape]="shape()"
      [showZero]="showZero()"
      [size]="size()"
      [tone]="tone()"
      [variant]="variant()"
      ><ng-content
    /></span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { 'data-part': 'badge', 'data-part-badge': '' },
})
export class SlFabBadge {
  readonly count = input<number | undefined>(undefined);
  /** The largest count written in full; `false` removes the ceiling. */
  readonly max = input<number | false | undefined>(undefined);
  readonly showZero = input(false, { transform: booleanAttribute });
  readonly shape = input<BadgeShape | undefined>(undefined);
  readonly size = input<BadgeSize>('sm');
  readonly tone = input<BadgeTone>('danger');
  readonly variant = input<BadgeVariant>('solid');
  readonly live = input<BadgeLive>('off');
  readonly locale = input<string | undefined>(undefined);

  constructor() {
    observe(observeFabBadge);
  }
}

/**
 * Two to five buttons on one surface, each an `slFabButton` with its icon over
 * its label. Name what they have in common with `aria-label`.
 */
@Directive({
  selector: 'div[slFabGroup]',
  standalone: true,
  host: { 'data-part': 'group', 'data-part-group': '', role: 'group' },
})
export class SlFabGroup {}

/** Watches the element of a part from its first render to its end. */
function observe(watch: (native: HTMLElement) => () => void) {
  const native: HTMLElement = inject(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => destroyRef.onDestroy(watch(native)));
}
