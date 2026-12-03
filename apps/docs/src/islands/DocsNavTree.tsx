import { Tree, TreeNode } from '@slotted/react/tree';

import type { NavGroup } from '../lib/nav';

interface DocsNavTreeProps {
  nav: NavGroup[];
  path: string;
}

/**
 * The documentation navigation: one branch per group, one leaf per page. Only
 * the group of the page being shown starts open.
 */
export default function DocsNavTree({ nav, path }: DocsNavTreeProps) {
  const current = nav.find((group) => group.links.some((link) => link.href === path));
  const openKeys = current === undefined ? [] : [current.heading];

  /* The leaf's link takes the pointer, with its middle click and its modifiers;
     the keyboard's Enter lands here. */
  function handleActivate(key: string, reason: 'pointer' | 'keyboard') {
    if (reason === 'keyboard' && key.startsWith('/')) location.assign(key);
  }

  return (
    <Tree
      className="docs-nav-tree"
      aria-label="Documentation"
      variant="plain"
      selectionMode="none"
      defaultActiveKey={path}
      defaultExpandedKeys={openKeys}
      onNodeActivate={handleActivate}
    >
      {nav.map((group) => (
        <TreeNode key={group.heading} value={group.heading} label={group.heading}>
          {group.links.map((link) => (
            <TreeNode
              key={link.href}
              value={link.href}
              textValue={link.label}
              label={
                <a
                  href={link.href}
                  tabIndex={-1}
                  aria-current={link.href === path ? 'page' : undefined}
                >
                  {link.label}
                </a>
              }
            />
          ))}
        </TreeNode>
      ))}
    </Tree>
  );
}
