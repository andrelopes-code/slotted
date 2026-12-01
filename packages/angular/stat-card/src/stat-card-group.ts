import { computed, Directive, input } from '@angular/core';
import { injectPageSizeClass } from '@slotted/angular/page';

/** How a group draws its figures: by the page's size class, or always one form. */
export type StatCardGroupForm = 'auto' | 'grid' | 'panel';

/**
 * A page's figures, drawn by the page's size class. `auto` is a grid of the
 * tiles each card draws on a desk, and one panel of rows in the compact size
 * class, led by the first figure in danger, else in warning, else the first.
 * The cards keep their markup: the stylesheet draws each as a tile or a row.
 */
@Directive({
  selector: '[slStatCardGroup]',
  standalone: true,
  exportAs: 'slStatCardGroup',
  host: {
    'data-ui': 'stat-card',
    'data-ui-stat-card': '',
    'data-part': 'root',
    'data-part-root': '',
    'data-variant': 'group',
    '[attr.data-form]': 'resolvedForm()',
  },
})
export class SlStatCardGroup {
  /** `auto`: the panel in the compact size class, the grid otherwise. */
  readonly form = input<StatCardGroupForm>('auto');

  private readonly sizeClass = injectPageSizeClass();

  readonly resolvedForm = computed(() => {
    const form = this.form();
    if (form !== 'auto') return form;

    return this.sizeClass() === 'compact' ? 'panel' : 'grid';
  });
}
