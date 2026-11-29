import { Contrast, Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';

import { applySchemeChoice, readSchemeChoice, type SchemeChoice } from '../lib/scheme';

const SCHEMES: { value: SchemeChoice; label: string; Glyph: typeof Sun }[] = [
  { value: 'system', label: 'System', Glyph: Monitor },
  { value: 'light', label: 'Light', Glyph: Sun },
  { value: 'dark', label: 'Dark', Glyph: Moon },
  { value: 'high-contrast', label: 'High contrast', Glyph: Contrast },
];

/** The reader's color scheme: four choices in one row, a disc resting on the current one. */
export default function SchemeSwitch() {
  const [scheme, setScheme] = useState<SchemeChoice>('system');

  useEffect(() => {
    setScheme(readSchemeChoice());

    const media = matchMedia('(prefers-color-scheme: dark)');
    const follow = () => {
      if (readSchemeChoice() === 'system') applySchemeChoice('system');
    };

    media.addEventListener('change', follow);

    return () => {
      media.removeEventListener('change', follow);
    };
  }, []);

  const index = SCHEMES.findIndex((item) => item.value === scheme);

  function choose(choice: SchemeChoice) {
    setScheme(choice);
    applySchemeChoice(choice);
  }

  return (
    <div
      className="docs-scheme"
      role="radiogroup"
      aria-label="Color scheme"
      style={{ '--docs-scheme-index': index } as CSSProperties}
    >
      {SCHEMES.map(({ value, label, Glyph }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={scheme === value}
          aria-label={label}
          title={label}
          onClick={() => {
            choose(value);
          }}
        >
          <Glyph size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
