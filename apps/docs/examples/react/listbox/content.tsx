import { Glyph, Icon } from '@slotted/react/icon';
import {
  Listbox,
  ListboxDescription,
  ListboxIcon,
  ListboxLabel,
  ListboxMeta,
  ListboxOption,
} from '@slotted/react/listbox';

export default function ListboxContent() {
  return (
    <Listbox aria-label="Warehouse document" indicator="none" defaultValue="pick-lists">
      <ListboxOption value="pick-lists">
        <ListboxIcon>
          <Icon>
            <Glyph name="inbox" />
          </Icon>
        </ListboxIcon>
        <ListboxLabel>Pick lists</ListboxLabel>
        <ListboxDescription>Orders grouped by aisle</ListboxDescription>
        <ListboxMeta>42</ListboxMeta>
      </ListboxOption>
      <ListboxOption value="packing-slips">
        <ListboxIcon>
          <Icon>
            <Glyph name="file-text" />
          </Icon>
        </ListboxIcon>
        <ListboxLabel>Packing slips</ListboxLabel>
        <ListboxDescription>Printed at the pack station</ListboxDescription>
        <ListboxMeta>118</ListboxMeta>
      </ListboxOption>
      <ListboxOption value="return-labels">
        <ListboxIcon>
          <Icon>
            <Glyph name="rotate-ccw" />
          </Icon>
        </ListboxIcon>
        <ListboxLabel>Return labels</ListboxLabel>
        <ListboxDescription>Prepaid, valid for 30 days</ListboxDescription>
        <ListboxMeta>9</ListboxMeta>
      </ListboxOption>
      <ListboxOption value="customs-forms">
        <ListboxIcon>
          <Icon>
            <Glyph name="file-spreadsheet" />
          </Icon>
        </ListboxIcon>
        <ListboxLabel>Customs forms</ListboxLabel>
        <ListboxDescription>International parcels only</ListboxDescription>
        <ListboxMeta>17</ListboxMeta>
      </ListboxOption>
    </Listbox>
  );
}
