import { Markdown } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';

const RATES = `| Carrier | Pickups | Cost per pallet |
| :--- | :---: | ---: |
| Northwind Freight | 12 | $48.00 |
| Harbor Line | 7 | $52.50 |
| Coastal Express | 3 | $61.25 |`;

const LANES = `| Lane | Origin | Destination | Transit | Carrier | Service | Cost per pallet |
| --- | --- | --- | ---: | --- | --- | ---: |
| 1042 | Santos | Rotterdam | 18 days | Harbor Line | Ocean, consolidated | $214.00 |
| 1043 | Santos | Hamburg | 19 days | Coastal Express | Ocean, full container | $231.50 |`;

export default function MarkdownTables() {
  return (
    <Stack gap={5}>
      <Markdown size="md" source={RATES} />
      <Markdown size="md" source={LANES} />
    </Stack>
  );
}
