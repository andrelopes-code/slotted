import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { watchScrollEdges } from '@slotted/core/extent';

/**
 * The band of chosen chips at the top of the list says which of its edges
 * has more (`data-scrollable`), and the stylesheet fades the chips into it.
 */
@Directive({ selector: '[data-part-chosen]', standalone: true })
export class SlMultiSelectChosenBand {
  constructor() {
    const stop = watchScrollEdges(inject<ElementRef<HTMLElement>>(ElementRef).nativeElement);
    inject(DestroyRef).onDestroy(stop);
  }
}
