import { Maximize2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { IconButton } from '@slotted/react/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@slotted/react/dialog';
import { Icon } from '@slotted/react/icon';

interface PreviewDialogProps {
  /** The id of the stage the preview runs in. */
  stageId: string;
  title: string;
}

/** Where the preview stood in its stage, so it goes back to the same place. */
interface Origin {
  readonly preview: Element;
  readonly parent: Element;
  readonly next: Node | null;
}

/**
 * The running example in a layer the size of the screen, for an example that
 * needs more room than the column gives it — a shell, a page, a dashboard.
 * The preview element itself moves into the layer and back: the example keeps
 * its state, and nothing is mounted twice. The stage's axes (theme, density,
 * direction) and the frame's mode (`page`, `wide`) go with it.
 */
export default function PreviewDialog({ stageId, title }: PreviewDialogProps) {
  const [open, setOpen] = useState(false);
  const [holder, setHolder] = useState<HTMLDivElement | null>(null);
  const origin = useRef<Origin | null>(null);

  useEffect(() => {
    if (!open || holder === null || origin.current !== null) return;
    origin.current = moveIn(stageId, holder);
  }, [holder, open, stageId]);

  useEffect(() => () => moveBack(origin), []);

  /* Back before the layer unmounts: a node still inside it would leave with it. */
  function handleOpenChange(next: boolean) {
    if (!next) moveBack(origin);
    setOpen(next);
  }

  return (
    /* The page's layer, not the shared portal root: a shell example registers
       its own layer as the document's root, and the preview moved into a layer
       inside the shell it is part of. */
    <Dialog container={pageLayer()} defaultFullscreen open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={(props) => (
          <IconButton {...props} aria-label="Expand preview" size="sm" variant="ghost">
            <Icon size="sm">
              <Maximize2 strokeWidth={1.75} />
            </Icon>
          </IconButton>
        )}
      />
      <DialogContent className="docs-preview-dialog">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogClose />
        </DialogHeader>
        <DialogBody>
          <div className="docs-preview-expanded" ref={setHolder} />
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
}

/** Moves the stage's preview into `holder`, with the stage's axes and the frame's mode. */
function moveIn(stageId: string, holder: HTMLElement): Origin | null {
  const stage = document.getElementById(stageId);
  const preview = stage?.querySelector('[data-example]');
  if (!stage || !preview?.parentElement) return null;

  for (const { name, value } of stage.attributes) {
    if (name.startsWith('data-slotted') || name === 'dir' || name === 'lang') {
      holder.setAttribute(name, value);
    }
  }
  const figure = stage.closest('.docs-example');
  for (const mode of ['data-page', 'data-wide']) {
    holder.toggleAttribute(mode, figure?.hasAttribute(mode) === true);
  }
  const moved = { preview, parent: preview.parentElement, next: preview.nextSibling };
  holder.append(preview);

  return moved;
}

function moveBack(origin: { current: Origin | null }) {
  const moved = origin.current;
  if (moved === null) return;
  origin.current = null;
  moved.parent.insertBefore(moved.preview, moved.next);
}

/** The document's body once there is a document; the server renders the layer closed. */
export function pageLayer(): Element | undefined {
  return typeof document === 'undefined' ? undefined : document.body;
}
