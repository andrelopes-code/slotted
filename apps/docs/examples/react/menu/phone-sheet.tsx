import { Button } from '@slotted/react/button';
import {
  Menu,
  MenuContent,
  MenuDefaultsProvider,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from '@slotted/react/menu';

export default function MenuPhoneSheet() {
  return (
    <MenuDefaultsProvider presentation="auto">
      <Menu>
        <MenuTrigger
          render={(props) => (
            <Button {...props} tone="secondary" variant="outline">
              Order SO-10482
            </Button>
          )}
        />
        <MenuContent>
          <MenuItem>View order</MenuItem>
          <MenuItem>Duplicate</MenuItem>
          <MenuItem>Print packing slip</MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger">Cancel order…</MenuItem>
        </MenuContent>
      </Menu>
    </MenuDefaultsProvider>
  );
}
