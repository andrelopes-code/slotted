import { Avatar } from '@slotted/react/avatar';
import { Button } from '@slotted/react/button';
import { CommandPalette, CommandPaletteTrigger } from '@slotted/react/command-palette';
import type { CommandPaletteItem } from '@slotted/react/command-palette';
import { Kbd } from '@slotted/react/kbd';

const customers: CommandPaletteItem[] = [
  { id: 'alfreds', label: 'Alfreds Futterkiste', description: 'Berlin' },
  { id: 'ana', label: 'Ana Trujillo Emparedados', description: 'Mexico City' },
  { id: 'antonio', label: 'Antonio Moreno Taqueria', description: 'Mexico City' },
  { id: 'horn', label: 'Around the Horn', description: 'London' },
  { id: 'berglunds', label: 'Berglunds snabbköp', description: 'Luleå' },
];

export default function CommandPaletteCompositionExample() {
  return (
    <CommandPalette
      hotkey="/"
      items={customers}
      messages={{ input: 'Search customers', label: 'Customers', placeholder: 'Search customers…' }}
      renderItem={(item, state) => (
        <>
          <span data-part="icon">
            <Avatar name={item.label} size="xs" />
          </span>
          <span data-part="label">{state.label}</span>
          {item.description === undefined ? null : (
            <span data-part="description">{item.description}</span>
          )}
        </>
      )}
    >
      <CommandPaletteTrigger
        render={(props) => (
          <Button {...props} tone="secondary" variant="outline">
            Search customers <Kbd size="sm">/</Kbd>
          </Button>
        )}
      />
    </CommandPalette>
  );
}
