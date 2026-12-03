import { Paintbrush } from 'lucide-react';

import { Drawer, DrawerTrigger } from '@slotted/react/drawer';
import { Icon } from '@slotted/react/icon';

import AppearancePanel from './AppearancePanel';
import { useDock } from './use-dock';
import { useMediaQuery } from './use-media-query';
import '../styles/customize-button.css';

const BUBBLES = [1, 2, 3, 4, 5, 6, 7];

/** The site's phone layout, the width under which the header drops its labels. */
const PHONE_QUERY = '(max-width: 39.99rem)';

/** The first stop keeps the top of the page, the preview, in view; the second fills the dock. */
const SHEET_STOPS = [0.7, 1];

/**
 * The header's door to the appearance inspector: a drawer at the end that
 * leaves the page live and undimmed under it, since the page is the preview.
 * On a phone it is a sheet from the bottom that opens at the first stop.
 * `scrimFrom` at 1 keeps the scrim off a panel smaller than the dock.
 * It opens in a dock under the site header, so the header stays in view.
 */
export default function AppearanceControl() {
  const dock = useDock('docs-appearance-dock');
  const sheet = useMediaQuery(PHONE_QUERY);

  return (
    <Drawer
      /* The drawer reads `defaultExtent` once, so a change of layout mounts a new one. */
      key={sheet ? 'sheet' : 'side'}
      container={dock}
      side={sheet ? 'bottom' : 'end'}
      snapPoints={sheet ? SHEET_STOPS : undefined}
      defaultExtent={sheet ? SHEET_STOPS[0] : undefined}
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
      <AppearancePanel sheet={sheet} />
    </Drawer>
  );
}
