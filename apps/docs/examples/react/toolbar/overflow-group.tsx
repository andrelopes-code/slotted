import { Button } from '@slotted/react/button';
import { MenuItem } from '@slotted/react/menu';
import {
  Toolbar,
  ToolbarGroup,
  ToolbarItem,
  ToolbarOverflow,
  ToolbarSeparator,
} from '@slotted/react/toolbar';

const label = (hidden: number) => `Show ${hidden} hidden actions`;

export default function ToolbarOverflowGroup() {
  return (
    <Toolbar aria-label="Sales report" overflow="menu" variant="outline">
      <ToolbarItem>
        <Button tone="accent">Generate</Button>
      </ToolbarItem>
      <ToolbarSeparator />
      <ToolbarGroup
        aria-label="Period"
        counterpart={
          <>
            <MenuItem>Day</MenuItem>
            <MenuItem>Week</MenuItem>
            <MenuItem>Month</MenuItem>
            <MenuItem>Quarter</MenuItem>
          </>
        }
      >
        <Button variant="ghost">Day</Button>
        <Button variant="ghost">Week</Button>
        <Button variant="ghost">Month</Button>
        <Button variant="ghost">Quarter</Button>
      </ToolbarGroup>
      <ToolbarOverflow label={label} />
    </Toolbar>
  );
}
