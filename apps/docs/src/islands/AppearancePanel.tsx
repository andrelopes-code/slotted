import {
  DrawerBody,
  DrawerClose,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
} from '@slotted/react/drawer';
import { Tab, TabList, TabPanel, Tabs } from '@slotted/react/tabs';

import AppearanceActions from './AppearanceActions';
import AppearanceCustomize from './AppearanceCustomize';
import AppearancePresets from './AppearancePresets';
import { useAppearance } from './use-appearance';

interface AppearancePanelProps {
  /** Whether the panel is a sheet from the bottom, which carries a grip to move it by. */
  sheet: boolean;
}

/** The appearance inspector: presets, then every seed and scale, applied to the whole site. */
export default function AppearancePanel({ sheet }: AppearancePanelProps) {
  const { appearance, change, replace } = useAppearance();

  return (
    <DrawerPanel className="docs-appearance">
      {sheet && <DrawerResizer />}
      <DrawerHeader>
        <DrawerTitle>Appearance</DrawerTitle>
        <AppearanceActions appearance={appearance} onReplace={replace} />
        <DrawerClose />
      </DrawerHeader>

      <DrawerBody inset="none">
        <Tabs
          defaultValue="presets"
          fit="equal"
          size="sm"
          render={(props) => <div {...props} className="docs-appearance-tabs" />}
        >
          <TabList
            aria-label="Appearance views"
            render={(props) => <div {...props} className="docs-appearance-tablist" />}
          >
            <Tab value="presets">Presets</Tab>
            <Tab value="customize">Customize</Tab>
          </TabList>
          <TabPanel value="presets">
            <AppearancePresets value={appearance} onChoose={replace} />
          </TabPanel>
          <TabPanel value="customize">
            <AppearanceCustomize appearance={appearance} onChange={change} />
          </TabPanel>
        </Tabs>
      </DrawerBody>
    </DrawerPanel>
  );
}
