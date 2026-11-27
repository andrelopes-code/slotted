import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField } from '@slotted/react/filter-bar';

const REGIONS = [
  { label: 'EMEA', value: 'emea' },
  { label: 'North America', value: 'na' },
  { label: 'Asia Pacific', value: 'apac' },
];

const STATUSES = [
  { label: 'Paid', value: 'paid' },
  { label: 'Pending', value: 'pending' },
  { label: 'Overdue', value: 'overdue' },
  { label: 'Refunded', value: 'refunded' },
];

const FIELDS: FilterBarField[] = [
  {
    defaultValue: setFilter(['emea']),
    icon: 'circle',
    key: 'region',
    kind: 'set',
    label: 'Region',
    options: REGIONS,
    required: true,
  },
  { icon: 'circle', key: 'status', kind: 'set', label: 'Status', options: STATUSES },
];

const VALUE: FilterGroup = {
  join: 'and',
  rules: [{ field: 'region', filter: setFilter(['emea']) }],
};

export default function FilterBarRequiredExample() {
  return <FilterBar defaultValue={VALUE} fields={FIELDS} />;
}
