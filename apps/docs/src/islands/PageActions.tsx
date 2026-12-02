import { Check, Copy } from 'lucide-react';

import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';

import { useCopyPage } from './use-copy-page';

const LABELS = {
  idle: 'Copy page',
  copying: 'Copy page',
  copied: 'Copied',
  refused: 'Copy failed',
} as const;

interface PageActionsProps {
  markdownHref: string;
}

export default function PageActions({ markdownHref }: PageActionsProps) {
  const { copy, outcome } = useCopyPage(markdownHref);

  const glyph =
    outcome === 'copied' ? <Check size={14} strokeWidth={2} /> : <Copy size={14} strokeWidth={2} />;

  return (
    <SplitButton variant="outline" size="sm" loading={outcome === 'copying'}>
      <SplitButtonPrimary start={glyph} onClick={copy}>
        {LABELS[outcome]}
      </SplitButtonPrimary>
      <SplitButtonMenu>
        <SplitButtonMenuTrigger aria-label="More copy page options" />
        <MenuContent>
          <MenuItem render={(props) => <a {...props} href={markdownHref} />}>
            View as Markdown
          </MenuItem>
        </MenuContent>
      </SplitButtonMenu>
    </SplitButton>
  );
}
