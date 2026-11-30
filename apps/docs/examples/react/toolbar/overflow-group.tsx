import { Button } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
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
        <Button start={<Glyph name="trending-up" />} tone="accent" variant="solid">
          Generate
        </Button>
      </ToolbarItem>
      <ToolbarSeparator />
      <ToolbarGroup
        aria-label="Period"
        counterpart={
          <>
            <MenuItem>Week</MenuItem>
            <MenuItem>Month</MenuItem>
          </>
        }
      >
        <Button>Week</Button>
        <Button>Month</Button>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup
        aria-label="Export"
        counterpart={
          <>
            <MenuItem>Export to Excel</MenuItem>
            <MenuItem>Export to PDF</MenuItem>
          </>
        }
      >
        <Button start={<Glyph name="file-spreadsheet" />}>Excel</Button>
        <Button start={<Glyph name="file-text" />}>PDF</Button>
      </ToolbarGroup>
      <ToolbarOverflow label={label} />
    </Toolbar>
  );
}
