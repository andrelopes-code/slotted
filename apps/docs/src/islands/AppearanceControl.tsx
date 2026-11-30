import { Paintbrush } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { Icon } from '@slotted/react/icon';

import AppearancePanel from './AppearancePanel';
import '../styles/customize-button.css';

const BUBBLES = [1, 2, 3, 4, 5, 6, 7];

/** The header's door to the appearance inspector, docked beside the page. */
export default function AppearanceControl() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', close);

    return () => {
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="docs-customize"
        aria-expanded={open}
        aria-controls="docs-appearance"
        onClick={() => {
          setOpen(!open);
        }}
      >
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
      {open &&
        createPortal(
          <AppearancePanel
            onClose={() => {
              setOpen(false);
            }}
          />,
          document.body,
        )}
    </>
  );
}
