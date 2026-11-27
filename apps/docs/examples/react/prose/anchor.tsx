import { Prose, ProseAnchor } from '@slotted/react/prose';

export default function ProseAnchorExample() {
  return (
    <Prose>
      <h2 id="prose-anchor-returns">
        Returns
        <ProseAnchor href="#prose-anchor-returns" aria-label="Link to Returns">
          #
        </ProseAnchor>
      </h2>
      <p>A customer has 30 days from delivery to start a return.</p>
      <h3 id="prose-anchor-refunds">
        Refunds
        <ProseAnchor href="#prose-anchor-refunds" aria-label="Link to Refunds">
          #
        </ProseAnchor>
      </h3>
      <p>The refund is issued to the original payment method within five business days.</p>
    </Prose>
  );
}
