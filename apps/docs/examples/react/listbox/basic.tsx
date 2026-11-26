import {
  Listbox,
  ListboxIndicator,
  ListboxLabel,
  ListboxMeta,
  ListboxOption,
} from '@slotted/react/listbox';

const WAREHOUSES = [
  { id: 'reno', name: 'Reno', open: 214 },
  { id: 'memphis', name: 'Memphis', open: 387 },
  { id: 'columbus', name: 'Columbus', open: 149 },
  { id: 'savannah', name: 'Savannah', open: 92 },
  { id: 'tacoma', name: 'Tacoma', open: 61 },
];

export default function ListboxBasic() {
  return (
    <Listbox aria-label="Warehouse" defaultValue="memphis">
      {WAREHOUSES.map((warehouse) => (
        <ListboxOption key={warehouse.id} value={warehouse.id}>
          <ListboxIndicator />
          <ListboxLabel>{warehouse.name}</ListboxLabel>
          <ListboxMeta>{warehouse.open}</ListboxMeta>
        </ListboxOption>
      ))}
    </Listbox>
  );
}
