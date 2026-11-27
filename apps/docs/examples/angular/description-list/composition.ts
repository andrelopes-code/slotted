import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlCard, SlCardBody, SlCardHeader } from '@slotted/angular/card';
import {
  provideDescriptionListDefaults,
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlLink } from '@slotted/angular/link';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-description-list-composition',
  imports: [
    SlBadge,
    SlCard,
    SlCardBody,
    SlCardHeader,
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlHeading,
    SlLink,
    SlStack,
    SlText,
  ],
  providers: [provideDescriptionListDefaults({ termWidth: '10rem', variant: 'ruled' })],
  template: `
    <div slCard>
      <div slCardHeader>
        <h2 slHeading size="md">Meridian Packaging</h2>
        <p slText size="sm" tone="muted">Supplier account</p>
      </div>
      <div slCardBody>
        <div slStack [gap]="6">
          <div slDescriptionList>
            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Status</dt>
              <dd slDescriptionListDescription>
                <span slBadge tone="success" variant="soft">Active</span>
              </dd>
            </div>

            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Compliance review</dt>
              <dd slDescriptionListDescription>
                <span slBadge tone="warning" variant="soft">Due 30 April</span>
              </dd>
            </div>

            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Portal</dt>
              <dd slDescriptionListDescription>
                <a slLink href="#supplier-portal">meridian.example/portal</a>
              </dd>
            </div>
          </div>

          <div slDescriptionList variant="plain">
            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Payment terms</dt>
              <dd slDescriptionListDescription>Net 30</dd>
            </div>

            <div slDescriptionListItem>
              <dt slDescriptionListTerm>Currency</dt>
              <dd slDescriptionListDescription>EUR</dd>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class DescriptionListCompositionExample {}
