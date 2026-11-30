import type { ReactNode } from 'react';

import type { Appearance } from '../lib/appearance';
import { isSectionDefault, sectionDefaults, type SectionKey } from '../lib/appearance-options';

interface AppearanceSectionProps {
  title: string;
  section: SectionKey;
  appearance: Appearance;
  children: ReactNode;
  onChange: (next: Partial<Appearance>) => void;
}

/** One group of axes under its title; its reset shows once a field leaves the default. */
export default function AppearanceSection({
  title,
  section,
  appearance,
  children,
  onChange,
}: AppearanceSectionProps) {
  const changed = !isSectionDefault(appearance, section);

  return (
    <section className="docs-appearance-section" aria-label={title}>
      <header className="docs-appearance-section-head">
        <h3>{title}</h3>
        {changed && (
          <button
            type="button"
            className="docs-appearance-reset"
            aria-label={`Reset ${title.toLowerCase()}`}
            onClick={() => {
              onChange(sectionDefaults(section));
            }}
          >
            Reset
          </button>
        )}
      </header>
      {children}
    </section>
  );
}
