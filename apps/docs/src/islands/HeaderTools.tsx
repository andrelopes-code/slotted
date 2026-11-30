import { Menu as MenuGlyph, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

import { IconButton } from '@slotted/react/button';
import { CommandPalette, CommandPaletteTrigger } from '@slotted/react/command-palette';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerHeader,
  DrawerPanel,
  DrawerTitle,
  DrawerTrigger,
} from '@slotted/react/drawer';
import { Icon } from '@slotted/react/icon';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

import AppearanceControl from './AppearanceControl';
import SchemeSwitch from './SchemeSwitch';

export interface SearchEntry {
  id: string;
  label: string;
  group: string;
  href: string;
  description?: string;
}

interface Props {
  /** The page's framework; `undefined` on a page written for every framework. */
  framework: 'react' | 'angular' | undefined;
  /** Where each framework's version of this page lives; `null` when it does not exist yet. */
  frameworkHrefs: { react: string | null; angular: string | null };
  search: SearchEntry[];
  /** The documentation navigation, shown in a drawer below the wide layout. */
  nav: { heading: string; links: { label: string; href: string }[] }[];
  path: string;
}

export default function HeaderTools({ framework, frameworkHrefs, search, nav, path }: Props) {
  const [mod, setMod] = useState('Ctrl');

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.userAgent)) setMod('⌘');
  }, []);

  return (
    <>
      <CommandPalette
        items={search}
        groups={[...new Set(search.map((entry) => entry.group))].map((group) => ({
          id: group,
          label: group,
        }))}
        messages={{ placeholder: 'Search components and guides' }}
      >
        <CommandPaletteTrigger
          render={(props) => (
            <button {...props} type="button" className="docs-search" aria-label="Search">
              <Search size={15} strokeWidth={2} aria-hidden="true" />
              <span className="docs-search-label" aria-hidden="true">
                Search
              </span>
              <kbd className="docs-search-keys" aria-hidden="true">
                {mod} K
              </kbd>
            </button>
          )}
        />
      </CommandPalette>

      {framework && (
        <SegmentedControl
          aria-label="Framework"
          size="sm"
          value={framework}
          onValueChange={(value) => {
            const href = value === 'react' || value === 'angular' ? frameworkHrefs[value] : null;
            if (href) window.location.assign(href);
          }}
        >
          <Segment value="react">React</Segment>
          <Segment value="angular" disabled={frameworkHrefs.angular === null}>
            Angular
          </Segment>
        </SegmentedControl>
      )}

      <SchemeSwitch />
      <AppearanceControl />

      <div className="docs-nav-toggle">
        <Drawer side="start" size="sm">
          <DrawerTrigger
            render={(props) => (
              <IconButton {...props} aria-label="Open navigation" size="sm">
                <Icon size="sm">
                  <MenuGlyph strokeWidth={1.75} />
                </Icon>
              </IconButton>
            )}
          />
          <DrawerPanel render={(props) => <nav {...props} aria-label="Documentation" />}>
            <DrawerHeader>
              <DrawerTitle>Documentation</DrawerTitle>
              <DrawerClose />
            </DrawerHeader>
            <DrawerBody>
              {nav.map((group) => (
                <section key={group.heading} className="docs-nav-group">
                  <h2 className="docs-nav-heading">{group.heading}</h2>
                  <ul className="docs-nav-list">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} aria-current={path === link.href ? 'page' : undefined}>
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </DrawerBody>
          </DrawerPanel>
        </Drawer>
      </div>
    </>
  );
}
