import { TableOfContents } from '@slotted/react/table-of-contents';

const items = [
  { id: 'lm-eligibility', label: 'Eligibility' },
  { id: 'lm-process', label: 'Return process' },
  { id: 'lm-refunds', label: 'Refunds' },
];

export default function TableOfContentsLandmark() {
  return (
    <nav aria-label="Returns policy">
      <TableOfContents
        defaultValue="lm-process"
        items={items}
        label="In this policy"
        landmark={false}
      />
    </nav>
  );
}
