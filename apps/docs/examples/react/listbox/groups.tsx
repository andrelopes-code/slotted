import {
  Listbox,
  ListboxGroup,
  ListboxIndicator,
  ListboxLabel,
  ListboxOption,
} from '@slotted/react/listbox';

export default function ListboxGroups() {
  return (
    <Listbox aria-label="Shipping service" defaultValue="ground">
      <ListboxGroup label="Parcel">
        <ListboxOption value="ground">
          <ListboxIndicator />
          <ListboxLabel>Ground</ListboxLabel>
        </ListboxOption>
        <ListboxOption value="two-day">
          <ListboxIndicator />
          <ListboxLabel>Two-day</ListboxLabel>
        </ListboxOption>
        <ListboxOption value="overnight">
          <ListboxIndicator />
          <ListboxLabel>Overnight</ListboxLabel>
        </ListboxOption>
      </ListboxGroup>
      <ListboxGroup label="Freight" columns={2}>
        <ListboxOption value="ltl">
          <ListboxIndicator />
          <ListboxLabel>LTL</ListboxLabel>
        </ListboxOption>
        <ListboxOption value="full-truckload">
          <ListboxIndicator />
          <ListboxLabel>Full truckload</ListboxLabel>
        </ListboxOption>
        <ListboxOption value="intermodal">
          <ListboxIndicator />
          <ListboxLabel>Intermodal</ListboxLabel>
        </ListboxOption>
        <ListboxOption value="air-freight">
          <ListboxIndicator />
          <ListboxLabel>Air freight</ListboxLabel>
        </ListboxOption>
      </ListboxGroup>
    </Listbox>
  );
}
