import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlHeadingLevel } from '@slotted/angular/typography';

@Component({
  selector: 'app-typography-outline',
  imports: [SlHeading, SlHeadingLevel, SlStack],
  template: `
    <div slStack [gap]="2">
      <h1 slHeading>Northwind</h1>
      <ng-container slHeadingLevel>
        <h2 slHeading>Operations</h2>
        <ng-container slHeadingLevel>
          <h3 slHeading>Fulfillment</h3>
          <ng-container slHeadingLevel>
            <h4 slHeading>Outbound</h4>
            <ng-container slHeadingLevel>
              <h5 slHeading>Dock 4</h5>
              <ng-container slHeadingLevel>
                <h6 slHeading>Late pickups</h6>
              </ng-container>
            </ng-container>
          </ng-container>
        </ng-container>
      </ng-container>
    </div>
  `,
})
export class TypographyOutline {}
