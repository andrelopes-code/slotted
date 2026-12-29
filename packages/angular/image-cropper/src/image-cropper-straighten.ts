import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  linkedSignal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { createCropRuler, RULER_REACH, straightenAngle } from '@slotted/core/image-cropper';

import { injectImageCropperParts } from './image-cropper-context';

const STEPS: Readonly<Record<string, number>> = {
  ArrowDown: -1,
  ArrowLeft: -1,
  ArrowRight: 1,
  ArrowUp: 1,
};

/**
 * Levels a picture that leans: a ruler of degrees dragged under a needle, up to
 * 45 each way. A native range holds the value and the keys.
 */
@Component({
  selector: '[slImageCropperStraighten]',
  standalone: true,
  template: `
    <input
      #range
      type="range"
      [attr.aria-label]="cropper.t('straighten')"
      [attr.aria-valuetext]="text()"
      [disabled]="cropper.disabled()"
      [max]="reach"
      [min]="-reach"
      [step]="0.1"
      [value]="angle()"
      (input)="lean(range.valueAsNumber, $event)"
      (keydown)="onKeyDown($event)"
    />
    <span aria-hidden="true" data-part="angle" data-part-angle="">{{ text() }}</span>
    <div
      #ruler
      aria-hidden="true"
      data-part="ruler"
      data-part-ruler=""
      (dblclick)="lean(0, $event)"
    >
      <div data-part="track" data-part-track="">
        <div #scale data-part="scale" data-part-scale=""></div>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    'data-part': 'straighten',
    'data-part-straighten': '',
    '[attr.data-leaning]': "angle() === 0 ? null : ''",
    '[style.--slotted-image-cropper-lean]': 'angle()',
  },
})
export class SlImageCropperStraighten {
  protected readonly cropper = injectImageCropperParts();
  protected readonly reach = RULER_REACH;
  private readonly ruler = viewChild.required<ElementRef<HTMLElement>>('ruler');
  private readonly scale = viewChild.required<ElementRef<HTMLElement>>('scale');

  private readonly rotation = computed(() => this.cropper.value()?.rotation ?? 0);
  protected readonly angle = linkedSignal<number, number>({
    source: this.rotation,
    computation: (rotation, before) => straightenAngle(rotation, before?.value ?? 0),
  });
  protected readonly text = computed(() =>
    this.cropper.t('angle', { degrees: Math.round(this.angle()) }),
  );

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const destroy = createCropRuler({
        ruler: this.ruler().nativeElement,
        scale: this.scale().nativeElement,
        getAngle: () => this.angle(),
        isDisabled: () => this.cropper.disabled(),
        onAngle: (next, event) =>
          this.cropper
            .controller()
            ?.turnTo(this.turned(next), { reason: 'pointer', event, follow: true }),
        onRelease: (event) => this.cropper.controller()?.release({ reason: 'pointer', event }),
      });
      destroyRef.onDestroy(destroy);
    });
  }

  protected lean(next: number, event: Event) {
    const held = Math.min(Math.max(next, -RULER_REACH), RULER_REACH);
    this.cropper.controller()?.turnTo(this.turned(held), { reason: 'keyboard', event });
  }

  protected onKeyDown(event: KeyboardEvent) {
    const by = STEPS[event.key];
    if (by === undefined) return;

    event.preventDefault();
    this.lean(this.angle() + by * (event.shiftKey ? 5 : 1), event);
  }

  /** The angle of the whole picture when the ruler reads this one. */
  private turned(angle: number): number {
    return this.rotation() - this.angle() + angle;
  }
}
