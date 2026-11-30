import { Tab, TabList, TabPanel, Tabs } from '@slotted/react/tabs';

import AppearanceActions from './AppearanceActions';
import AppearanceCustomize from './AppearanceCustomize';
import AppearancePresets from './AppearancePresets';
import { useAppearance } from './use-appearance';

interface AppearancePanelProps {
  onClose: () => void;
}

/** The appearance inspector: presets, then every seed and scale, applied to the whole site. */
export default function AppearancePanel({ onClose }: AppearancePanelProps) {
  const { appearance, change, replace } = useAppearance();

  return (
    <aside id="docs-appearance" className="docs-appearance" aria-label="Appearance">
      <header className="docs-appearance-top">
        <h2>Appearance</h2>
        <AppearanceActions appearance={appearance} onReplace={replace} onClose={onClose} />
      </header>

      <Tabs
        defaultValue="presets"
        fit="equal"
        size="sm"
        variant="contained"
        render={(props) => <div {...props} className="docs-appearance-tabs" />}
      >
        <TabList aria-label="Appearance views">
          <Tab value="presets">Presets</Tab>
          <Tab value="customize">Customize</Tab>
        </TabList>
        <TabPanel
          value="presets"
          render={(props) => <div {...props} className="docs-appearance-body" />}
        >
          <AppearancePresets value={appearance} onChoose={replace} />
        </TabPanel>
        <TabPanel
          value="customize"
          render={(props) => <div {...props} className="docs-appearance-body" />}
        >
          <AppearanceCustomize appearance={appearance} onChange={change} />
        </TabPanel>
      </Tabs>
    </aside>
  );
}
