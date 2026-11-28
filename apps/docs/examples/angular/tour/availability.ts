import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlSwitch } from '@slotted/angular/switch';
import { SlTour, type TourStep } from '@slotted/angular/tour';

@Component({
  selector: 'app-tour-availability',
  imports: [SlButton, SlInline, SlStack, SlSwitch, SlTour],
  template: `
    <div slStack [gap]="4">
      <span
        slSwitch
        labelPlacement="start"
        [checked]="owner()"
        (checkedChange)="owner.set($event.value)"
      >
        Signed in as the account owner
      </span>
      <div slInline [gap]="3">
        <button slButton id="tour-availability-orders" tone="secondary" variant="outline">
          Orders
        </button>
        <button slButton id="tour-availability-billing" tone="secondary" variant="outline">
          Billing
        </button>
        <button slButton id="tour-availability-team" tone="secondary" variant="outline">
          Team
        </button>
      </div>
      <div slInline [gap]="3">
        <button slButton (click)="open.set(true)">Start tour</button>
      </div>
      <sl-tour [steps]="steps" [(open)]="open" />
    </div>
  `,
})
export class TourAvailability {
  protected readonly open = signal(false);
  protected readonly owner = signal(false);

  protected readonly steps: TourStep[] = [
    {
      id: 'orders',
      target: '#tour-availability-orders',
      title: 'Orders',
      description: 'Every order from every channel, newest first.',
    },
    {
      id: 'billing',
      target: '#tour-availability-billing',
      title: 'Invoices and plans',
      description: 'Only owners see billing. Change the plan or download an invoice here.',
      when: () => this.owner(),
    },
    {
      id: 'team',
      target: '#tour-availability-team',
      title: 'Team',
      description: 'Invite colleagues and set what each of them can do.',
    },
  ];
}
