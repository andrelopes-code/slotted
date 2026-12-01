import { Check, Copy, Dices, RotateCcw } from 'lucide-react';

import { DrawerActions } from '@slotted/react/drawer';

import { DEFAULT_APPEARANCE, isDefaultAppearance, type Appearance } from '../lib/appearance';
import { shuffleAppearance } from '../lib/appearance-options';
import AppearanceAction from './AppearanceAction';
import { useCopyStylesheet } from './use-copy-stylesheet';

interface AppearanceActionsProps {
  appearance: Appearance;
  onReplace: (appearance: Appearance) => void;
}

const COPY_LABELS = {
  idle: 'Copy as CSS',
  copied: 'CSS copied',
  refused: 'The browser refused the clipboard',
};

/** Shuffle, copy as CSS and reset; the copy outcome is also announced. */
export default function AppearanceActions({ appearance, onReplace }: AppearanceActionsProps) {
  const { copy, outcome } = useCopyStylesheet(appearance);

  const atDefault = isDefaultAppearance(appearance);

  return (
    <DrawerActions>
      <AppearanceAction
        label="Shuffle"
        onClick={() => {
          onReplace(shuffleAppearance());
        }}
      >
        <Dices strokeWidth={1.75} />
      </AppearanceAction>
      <AppearanceAction label={COPY_LABELS[outcome]} disabled={atDefault} onClick={copy}>
        {outcome === 'copied' ? <Check strokeWidth={2} /> : <Copy strokeWidth={1.75} />}
      </AppearanceAction>
      <AppearanceAction
        label="Reset all"
        disabled={atDefault}
        onClick={() => {
          onReplace(DEFAULT_APPEARANCE);
        }}
      >
        <RotateCcw strokeWidth={1.75} />
      </AppearanceAction>
      <span className="docs-appearance-live" role="status">
        {outcome === 'idle' ? '' : COPY_LABELS[outcome]}
      </span>
    </DrawerActions>
  );
}
