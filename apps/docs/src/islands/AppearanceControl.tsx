import { Paintbrush } from 'lucide-react';

import { Drawer, DrawerTrigger } from '@slotted/react/drawer';
import { Icon } from '@slotted/react/icon';

import AppearancePanel from './AppearancePanel';
import { useDock } from './use-dock';
import '../styles/customize-button.css';

const BUBBLES = [1, 2, 3, 4, 5, 6, 7];

/**
 * The header's door to the appearance inspector: a drawer at the end that
 * leaves the page live and undimmed under it, since the page is the preview.
 * `scrimFrom` at 1 keeps the scrim off a panel narrower than the viewport.
 * It opens in a dock under the site header, so the header stays in view.
 */
export default function AppearanceControl() {
  const dock = useDock('docs-appearance-dock');

  return (
    <Drawer
      container={dock}
      side="end"
      modal={false}
      outsidePress="none"
      initialFocus={false}
      scrimFrom={1}
    >
      <DrawerTrigger
        render={(props) => (
          <button {...props} type="button" className="docs-customize" aria-label="Customize">
            {BUBBLES.map((bubble) => (
              <span key={bubble} className="docs-customize-bubble" aria-hidden="true" />
            ))}
            <span className="docs-customize-label">
              <Icon size="sm">
                <Paintbrush strokeWidth={1.75} />
              </Icon>
              <span className="docs-customize-label--text">Customize</span>
            </span>
          </button>
        )}
      />
      <AppearancePanel />
    </Drawer>
  );
}
