import { Field, FieldLabel } from '@slotted/react/field';
import {
  Select,
  SelectContent,
  SelectDefaultsProvider,
  SelectItem,
  type SelectOption,
  SelectTrigger,
  SelectValue,
} from '@slotted/react/select';

const WAREHOUSES: SelectOption[] = [
  { value: 'atl', label: 'Atlanta, GA' },
  { value: 'chi', label: 'Chicago, IL' },
  { value: 'dal', label: 'Dallas, TX' },
  { value: 'den', label: 'Denver, CO' },
  { value: 'lax', label: 'Los Angeles, CA' },
  { value: 'mia', label: 'Miami, FL' },
  { value: 'nyc', label: 'New York, NY' },
  { value: 'phx', label: 'Phoenix, AZ' },
  { value: 'sea', label: 'Seattle, WA' },
];

export default function SelectPhoneSheet() {
  return (
    <SelectDefaultsProvider presentation="auto">
      <Field>
        <FieldLabel>Ship from</FieldLabel>
        <Select defaultValue="chi" items={WAREHOUSES}>
          <SelectTrigger>
            <SelectValue placeholder="Choose a warehouse" />
          </SelectTrigger>
          <SelectContent>
            {WAREHOUSES.map((warehouse) => (
              <SelectItem key={warehouse.value} value={warehouse.value}>
                {warehouse.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
    </SelectDefaultsProvider>
  );
}
