import { Component, EnvironmentInjector, PLATFORM_ID, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { SlCheckbox } from '@slotted/angular/checkbox';
import { SlField, SlFieldControl, SlFieldDescription } from '@slotted/angular/field';
import { getPortalContainer, setPortalContainer } from '@slotted/core/portal';
import type { PositionerOptions } from '@slotted/core/positioner';

const { positioned, noted } = vi.hoisted(() => ({
  positioned: [] as PositionerOptions[],
  noted: [] as { element: Element; x: number }[],
}));

/* The positioner as it is, with the options and the notes it is handed recorded. */
vi.mock('@slotted/core/positioner', async (actual) => {
  const real = await actual<typeof import('@slotted/core/positioner')>();
  return Object.assign({}, real, {
    createPositioner(...args: Parameters<typeof real.createPositioner>) {
      positioned.push(args[2] ?? {});
      return real.createPositioner(...args);
    },
    notePointer(...args: Parameters<typeof real.notePointer>) {
      if (args[1].type !== 'pointerleave') noted.push({ element: args[0], x: args[1].clientX });
      real.notePointer(...args);
    },
  });
});

import contract from '../../../../specs/components/tooltip/contract.json';
import { SlTooltip } from './tooltip';
import type { TooltipChangeRequest } from './public-api';
import { provideSlottedPortalContainer, provideTooltipDefaults } from './tooltip-defaults';
import {
  SlTooltipArrow,
  SlTooltipContent,
  SlTooltipLayer,
  SlTooltipTrigger,
} from './tooltip-parts';

@Component({
  standalone: true,
  imports: [SlTooltip, SlTooltipTrigger, SlTooltipLayer, SlTooltipContent, SlTooltipArrow],
  template: `
    <ng-container
      slTooltip
      [(open)]="open"
      [describes]="describes()"
      [whenClipped]="whenClipped()"
      [disabled]="disabled()"
      [openDelay]="openDelay()"
      [closeDelay]="closeDelay()"
      [size]="size()"
      [arrow]="arrow()"
      (openChangeRequest)="record($event)"
    >
      <button slTooltipTrigger type="button">Save draft</button>
      <ng-template slTooltipLayer>
        <div slTooltipContent>Saves without publishing</div>
        <div slTooltipArrow></div>
      </ng-template>
    </ng-container>
  `,
})
class Host {
  readonly open = signal(false);
  readonly describes = signal<'description' | 'label' | 'none'>('description');
  readonly whenClipped = signal(false);
  readonly disabled = signal(false);
  readonly openDelay = signal(0);
  readonly closeDelay = signal(0);
  readonly size = signal<'sm' | 'md'>('md');
  readonly arrow = signal(true);
  readonly reasons: string[] = [];

  /** Typed with the binding's own name for the request, as a consumer writes it. */
  record(request: TooltipChangeRequest) {
    this.reasons.push(request.reason);
  }
}

const layer = () => document.querySelector('[data-ui="tooltip"]');
const hint = () => document.querySelector('[role="tooltip"]');

function trigger(fixture: ComponentFixture<unknown>): HTMLButtonElement {
  return fixture.nativeElement.querySelector('button');
}

/**
 * The positioner measures asynchronously, so settling takes two passes: one for
 * the template, one for the frame the measurement lands in.
 */
async function settle(fixture: ComponentFixture<unknown>) {
  fixture.detectChanges();
  await fixture.whenStable();
  await new Promise((resolve) => setTimeout(resolve, 0));
  fixture.detectChanges();
  await fixture.whenStable();
}

@Component({
  standalone: true,
  imports: [SlTooltip, SlTooltipTrigger, SlTooltipLayer, SlTooltipContent],
  template: `
    <ng-container slTooltip [(open)]="open">
      <button
        slTooltipTrigger
        type="button"
        aria-labelledby="own-name"
        [attr.aria-describedby]="note()"
      >
        Save draft
      </button>
      <ng-template slTooltipLayer>
        <div slTooltipContent>Saves without publishing</div>
      </ng-template>
    </ng-container>
  `,
})
class Written {
  readonly open = signal(false);
  readonly note = signal('own-note');
}

@Component({
  standalone: true,
  imports: [
    SlCheckbox,
    SlField,
    SlFieldControl,
    SlFieldDescription,
    SlTooltip,
    SlTooltipContent,
    SlTooltipLayer,
    SlTooltipTrigger,
  ],
  template: `
    <div slField>
      <ng-container slTooltip [(open)]="open">
        <input slFieldControl slTooltipTrigger aria-describedby="own-note" />
        <ng-template slTooltipLayer><div slTooltipContent>Nine digits</div></ng-template>
      </ng-container>
      <span slFieldDescription>As on the invoice.</span>
    </div>
    <ng-container slTooltip [(open)]="open">
      <button slCheckbox slTooltipTrigger [attr.aria-describedby]="note()">Send</button>
      <ng-template slTooltipLayer><div slTooltipContent>By email</div></ng-template>
    </ng-container>
  `,
})
class Controls {
  readonly open = signal(false);
  readonly note = signal('own-note');
}

describe('SlTooltip', () => {
  let fixture: ComponentFixture<Host>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Host] }).compileComponents();
    fixture = TestBed.createComponent(Host);
    await settle(fixture);
  });

  it('builds no layer at all until it is opened', () => {
    expect(layer()).toBeNull();
  });

  /**
   * The stylesheet selects the arrow as a direct child of the layer, so an
   * arrow written inside the content is an unstyled div — which is what the
   * first rendered reference page showed, and no offline test could see.
   */
  it('keeps the arrow beside the content rather than inside it', async () => {
    fixture.componentInstance.open.set(true);
    await settle(fixture);

    const arrow = document.querySelector('[data-part="arrow"]');
    expect(arrow?.parentElement).toBe(layer() as HTMLElement);
  });

  /**
   * `arrow` is an axis of the contract, and React draws no arrow under
   * `false`. The arrow part is written by the consumer inside the template, so
   * the layer is what has to leave it out.
   */
  it('draws no arrow under arrow false, and draws it again under true', async () => {
    fixture.componentInstance.arrow.set(false);
    fixture.componentInstance.open.set(true);
    await settle(fixture);
    expect(layer()).not.toBeNull();
    expect(document.querySelector('[data-part="arrow"]')).toBeNull();

    fixture.componentInstance.arrow.set(true);
    await settle(fixture);
    expect(document.querySelector('[data-part="arrow"]')?.parentElement).toBe(
      layer() as HTMLElement,
    );
  });

  it('renders the anatomy the contract declares', async () => {
    fixture.componentInstance.open.set(true);
    await settle(fixture);

    expect(layer()?.getAttribute('data-part')).toBe('root');
    expect(hint()?.getAttribute('data-part')).toBe('content');
    expect(document.querySelector('[data-part="arrow"]')).not.toBeNull();
    expect(contract.members.tooltip.parts).toEqual(['root', 'content', 'arrow']);
  });

  it('opens on hover and closes when the pointer leaves', async () => {
    trigger(fixture).dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await settle(fixture);
    expect(layer()).not.toBeNull();

    trigger(fixture).dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
    await settle(fixture);
    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('writes aria-describedby while open, and aria-labelledby under label', async () => {
    fixture.componentInstance.open.set(true);
    await settle(fixture);
    expect(trigger(fixture).getAttribute('aria-describedby')).toBe(hint()?.id);

    fixture.componentInstance.describes.set('label');
    await settle(fixture);
    expect(trigger(fixture).getAttribute('aria-labelledby')).toBe(hint()?.id);
    expect(trigger(fixture).getAttribute('aria-describedby')).toBeNull();
  });

  it('leaves the descriptions of a control that is its trigger as they were', async () => {
    const page = TestBed.createComponent(Controls);
    await settle(page);
    const native = page.nativeElement as HTMLElement;
    const input = native.querySelector('input[slFieldControl]')!;
    const box = native.querySelector('[slCheckbox] input')!;
    const before = [input, box].map((control) => control.getAttribute('aria-describedby'));
    expect(before).toEqual([expect.stringMatching(/^own-note \S+$/), 'own-note']);

    for (let turn = 0; turn < 2; turn += 1) {
      page.componentInstance.open.set(true);
      await settle(page);
      page.componentInstance.open.set(false);
      await settle(page);
    }

    expect([input, box].map((control) => control.getAttribute('aria-describedby'))).toEqual(before);
  });

  it('keeps the name and the description the consumer wrote on the trigger', async () => {
    const written = TestBed.createComponent(Written);
    await settle(written);
    const button = trigger(written);
    expect(button.getAttribute('aria-labelledby')).toBe('own-name');
    expect(button.getAttribute('aria-describedby')).toBe('own-note');

    written.componentInstance.open.set(true);
    await settle(written);
    expect(button.getAttribute('aria-describedby')).toBe(`own-note ${hint()?.id}`);

    written.componentInstance.open.set(false);
    await settle(written);
    expect(button.getAttribute('aria-labelledby')).toBe('own-name');
    expect(button.getAttribute('aria-describedby')).toBe('own-note');
  });

  /**
   * The hint over a name cut by its box, and nothing over a name that fits. The
   * measurement is taken when the hint would open rather than watched, so the
   * same trigger answers differently after its column is dragged wider.
   */
  it('opens over a cut name alone under whenClipped', async () => {
    const measure = (element: Element, sizes: { client: number; scroll: number }) => {
      Object.defineProperty(element, 'clientWidth', { configurable: true, value: sizes.client });
      Object.defineProperty(element, 'scrollWidth', { configurable: true, value: sizes.scroll });
    };

    fixture.componentInstance.whenClipped.set(true);
    await settle(fixture);
    /* jsdom does not expand the `overflow` shorthand, so the axis is written. */
    trigger(fixture).style.overflowX = 'hidden';

    measure(trigger(fixture), { client: 120, scroll: 120 });
    trigger(fixture).dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await settle(fixture);
    expect(layer()).toBeNull();

    measure(trigger(fixture), { client: 48, scroll: 120 });
    trigger(fixture).dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await settle(fixture);
    expect(hint()?.textContent).toBe('Saves without publishing');
  });

  /**
   * A hint that repeats words the trigger already carries — the full name of a
   * column whose header is clipped — is read twice under either reference.
   */
  it('references nothing and hides the hint under none', async () => {
    fixture.componentInstance.describes.set('none');
    fixture.componentInstance.open.set(true);
    await settle(fixture);
    expect(trigger(fixture).getAttribute('aria-describedby')).toBeNull();
    expect(trigger(fixture).getAttribute('aria-labelledby')).toBeNull();
    expect(hint()?.getAttribute('aria-hidden')).toBe('true');
  });

  /**
   * Under `label` the layer is the trigger's accessible name, so it has to be
   * in the document before anyone opens it.
   */
  it('keeps the layer mounted while it is the accessible name', async () => {
    fixture.componentInstance.describes.set('label');
    await settle(fixture);

    expect(hint()).not.toBeNull();
    expect(layer()?.hasAttribute('data-open')).toBe(false);
  });

  it('carries the reason on every transition, and can be refused', async () => {
    fixture.componentInstance.open.set(true);
    await settle(fixture);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await settle(fixture);

    expect(fixture.componentInstance.reasons).toContain('escape');
    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('never opens while it is disabled', async () => {
    fixture.componentInstance.disabled.set(true);
    fixture.componentInstance.open.set(true);
    await settle(fixture);
    expect(layer()).toBeNull();
  });

  /**
   * A rail hint is disabled while the navigation is expanded and enabled in the
   * rail. A hover while disabled has to leave nothing behind, or every hint
   * hovered in the expanded navigation appears at once when it collapses.
   */
  it('keeps no open state from a hover while disabled, once it is enabled again', async () => {
    fixture.componentInstance.disabled.set(true);
    await settle(fixture);

    trigger(fixture).dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse' }));
    await settle(fixture);
    trigger(fixture).dispatchEvent(new PointerEvent('pointerleave', { pointerType: 'mouse' }));
    await settle(fixture);

    fixture.componentInstance.disabled.set(false);
    await settle(fixture);
    expect(layer()).toBeNull();
    expect(fixture.componentInstance.open()).toBe(false);
    expect(trigger(fixture).hasAttribute('data-open')).toBe(false);
  });

  it('drops its open state when it becomes disabled', async () => {
    fixture.componentInstance.open.set(true);
    await settle(fixture);
    expect(layer()).not.toBeNull();

    fixture.componentInstance.disabled.set(true);
    await settle(fixture);
    fixture.componentInstance.disabled.set(false);
    await settle(fixture);
    expect(fixture.componentInstance.open()).toBe(false);
  });

  it('paints the axes the stylesheet reads', async () => {
    fixture.componentInstance.size.set('sm');
    fixture.componentInstance.open.set(true);
    await settle(fixture);

    expect(layer()?.getAttribute('data-size')).toBe('sm');
    expect(layer()?.getAttribute('data-variant')).toBe('inverse');
    expect(layer()?.getAttribute('data-align')).toBe('center');
    expect(layer()?.hasAttribute('data-hoverable')).toBe(true);
  });

  it('opens and closes from the instance the template can reach', async () => {
    const directive = fixture.debugElement.children[0]?.injector.get(SlTooltip);
    directive?.show();
    await settle(fixture);
    expect(fixture.componentInstance.open()).toBe(true);

    directive?.hide();
    await settle(fixture);
    expect(fixture.componentInstance.open()).toBe(false);
  });
});

@Component({
  standalone: true,
  imports: [SlTooltip, SlTooltipTrigger, SlTooltipLayer, SlTooltipContent],
  template: `
    <ng-container slTooltip defaultOpen>
      <button slTooltipTrigger type="button">Save draft</button>
      <ng-template slTooltipLayer>
        <div slTooltipContent>Saves without publishing</div>
      </ng-template>
    </ng-container>
  `,
})
class OpenHost {}

/** The contract's uncontrolled state, as `slSwitch` and `sl-dialog` take theirs. */
describe('defaultOpen', () => {
  it('starts an uncontrolled tooltip open, and it still closes', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [OpenHost] }).compileComponents();
    const fixture = TestBed.createComponent(OpenHost);
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();

    expect(hint()?.textContent).toBe('Saves without publishing');
    expect(contract.stateModel.open.uncontrolled).toBe('defaultOpen');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('button')?.hasAttribute('data-open'),
    ).toBe(false);
    fixture.destroy();
  });
});

/**
 * Under `label` the layer is the trigger's accessible name and is built before
 * it opens, so it is built on the server too. Angular's server document is not
 * the page: the layer stays where the template wrote it, as React's server
 * markup has it, and nothing is moved into a portal there.
 */
describe('on the server', () => {
  it('builds the naming layer in place and names the trigger', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Host],
      providers: [{ provide: PLATFORM_ID, useValue: 'server' }],
    }).compileComponents();

    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.describes.set('label');
    await settle(fixture);

    const host = fixture.nativeElement as HTMLElement;
    const content = host.querySelector('[role="tooltip"]');
    expect(content?.parentElement?.getAttribute('data-ui')).toBe('tooltip');
    expect(trigger(fixture).getAttribute('aria-labelledby')).toBe(content?.id);
    expect(document.querySelector('[data-slotted-portal] [data-ui="tooltip"]')).toBeNull();
    fixture.destroy();
  });
});

describe('provideTooltipDefaults', () => {
  it('sets the defaults once, and the instance still wins', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Host],
      providers: [provideTooltipDefaults({ variant: 'surface', size: 'sm' })],
    }).compileComponents();

    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.open.set(true);
    await settle(fixture);

    expect(layer()?.getAttribute('data-variant')).toBe('surface');
    expect(layer()?.getAttribute('data-size')).toBe('md');
  });
});

/** The provider names the element every overlay renders into, tooltip or not. */
describe('provideSlottedPortalContainer', () => {
  it('names the container at bootstrap, before any tooltip renders', async () => {
    const outlet = document.createElement('div');
    document.body.append(outlet);

    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      providers: [provideSlottedPortalContainer(() => outlet)],
    }).compileComponents();
    TestBed.inject(EnvironmentInjector);

    expect(getPortalContainer()).toBe(outlet);

    setPortalContainer(null);
    outlet.remove();
  });

  it('names an element the first render draws', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Shell],
      providers: [provideSlottedPortalContainer(() => document.getElementById('shell-overlays'))],
    }).compileComponents();

    const fixture = TestBed.createComponent(Shell);
    await settle(fixture);

    expect(getPortalContainer()?.id).toBe('shell-overlays');

    fixture.destroy();
    setPortalContainer(null);
  });

  it('renders the layer into the element it names', async () => {
    const outlet = document.createElement('div');
    outlet.id = 'overlays';
    document.body.append(outlet);

    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [Host],
      providers: [provideSlottedPortalContainer(() => outlet)],
    }).compileComponents();

    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.open.set(true);
    await settle(fixture);

    expect(layer()).not.toBeNull();
    expect(outlet.contains(layer())).toBe(true);

    fixture.destroy();
    setPortalContainer(null);
    outlet.remove();
  });
});

@Component({
  standalone: true,
  imports: [SlTooltip, SlTooltipTrigger, SlTooltipLayer, SlTooltipContent, SlTooltipArrow],
  template: `
    <div style="padding: 80px 0 0 20px">
      <ng-container slTooltip [followPointer]="follow()" [openDelay]="0">
        <div slTooltipTrigger tabindex="0" style="inline-size: 360px; block-size: 40px">
          Throughput, March
        </div>
        <ng-template slTooltipLayer>
          <div slTooltipContent>1,284 orders</div>
          <div slTooltipArrow></div>
        </ng-template>
      </ng-container>
    </div>
  `,
})
class Following {
  readonly follow = signal<boolean | 'x' | 'y' | 'entry'>('x');
}

/**
 * A trigger as wide as a row of a chart has no small point to stand a hint
 * against. Under `followPointer` the trigger notes the pointer and the layer
 * asks the positioner to follow it; where the hint then stands is the core's
 * and is measured in the React browser suite, since these specs lay nothing out.
 */
describe('followPointer', () => {
  it('notes the pointer on the trigger and hands the positioner its mode', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [Following] }).compileComponents();
    const fixture = TestBed.createComponent(Following);
    await settle(fixture);
    const target = fixture.nativeElement.querySelector('[slTooltipTrigger]') as HTMLElement;
    const at = (x: number) => ({ pointerType: 'mouse', clientX: x, clientY: 20 });

    target.dispatchEvent(new PointerEvent('pointerenter', at(300)));
    target.dispatchEvent(new PointerEvent('pointermove', at(80)));
    await settle(fixture);

    expect(positioned.at(-1)?.follow).toBe('x');
    expect(noted.at(-1)).toEqual({ element: target, x: 80 });
    fixture.destroy();
  });

  it('notes no move under entry, and follows nothing by default', async () => {
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [Following] }).compileComponents();
    const fixture = TestBed.createComponent(Following);
    fixture.componentInstance.follow.set('entry');
    await settle(fixture);
    const target = fixture.nativeElement.querySelector('[slTooltipTrigger]') as HTMLElement;
    noted.length = 0;

    target.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse', clientX: 300 }));
    target.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', clientX: 80 }));
    await settle(fixture);

    expect(noted.map((note) => note.x)).toEqual([300]);
    expect(positioned.at(-1)?.follow).toBe('entry');

    fixture.componentInstance.follow.set(false);
    await settle(fixture);
    expect(positioned.at(-1)?.follow).toBeUndefined();
    fixture.destroy();
  });
});

@Component({
  standalone: true,
  template: `<div id="shell-overlays"></div>`,
})
class Shell {}
