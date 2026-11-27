import { Component } from '@angular/core';
import { SlProse, SlProseFootnotes } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-footnotes',
  imports: [SlProse, SlProseFootnotes],
  template: `
    <div slProse>
      <p>
        Margins for the quarter held at 31%<sup><a href="#prose-fn-1" id="prose-fnref-1">1</a></sup
        >, and freight cost fell for the second quarter running<sup
          ><a href="#prose-fn-2" id="prose-fnref-2">2</a></sup
        >.
      </p>
      <section slProseFootnotes>
        <ol>
          <li id="prose-fn-1">
            Gross margin after returns, excluding wholesale.
            <a href="#prose-fnref-1">Back to the text</a>
          </li>
          <li id="prose-fn-2">
            Measured per shipped kilogram. <a href="#prose-fnref-2">Back to the text</a>
          </li>
        </ol>
      </section>
    </div>
  `,
})
export class ProseFootnotesExample {}
