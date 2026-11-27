import { Component } from '@angular/core';
import { SlProse } from '@slotted/angular/prose';

@Component({
  selector: 'app-prose-elements',
  imports: [SlProse],
  template: `
    <div slProse>
      <h2>Carrier onboarding</h2>
      <p>
        A carrier is <strong>approved</strong> once finance has seen its
        <em>insurance certificate</em>. Read the <a href="#rate-card">rate card</a>, press
        <kbd>Ctrl</kbd> + <kbd>K</kbd> to find a lane, and set <code>pickup_window</code> to the
        agreed hours.
      </p>
      <h3>Documents</h3>
      <ul>
        <li>
          Insurance certificate
          <ul>
            <li>
              Cargo cover of at least 100,000 USD
              <ul>
                <li>Valid until the end of the contract</li>
              </ul>
            </li>
          </ul>
        </li>
        <li>Signed rate card</li>
      </ul>
      <blockquote>
        <p>A shipment without a proof of delivery is not billed.</p>
      </blockquote>
      <pre><code>pnpm run sync-carriers --region=emea</code></pre>
      <table>
        <thead>
          <tr>
            <th>Carrier</th>
            <th>Lane</th>
            <th>Days</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Harbor Freight</td>
            <td>Rotterdam to Lyon</td>
            <td>3</td>
          </tr>
          <tr>
            <td>Alpine Cargo</td>
            <td>Milan to Munich</td>
            <td>2</td>
          </tr>
        </tbody>
      </table>
      <hr />
      <dl>
        <dt>Pickup window</dt>
        <dd>The hours in which the carrier collects at the dock.</dd>
        <dt>Rate card</dt>
        <dd>The price per lane and weight band.</dd>
      </dl>
      <details>
        <summary>What happens after approval?</summary>
        <p>The carrier appears in the booking form on the next sync.</p>
      </details>
    </div>
  `,
})
export class ProseElements {}
