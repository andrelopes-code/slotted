import type { ReactNode, Ref } from 'react';

import { Button } from '../button';
import { Glyph, Icon } from '../icon';

export interface CascaderSheetBack {
  /** The name a reader hears: "Back to" the level above. */
  readonly label: string;
  readonly onBack: (source: Event) => void;
}

export interface CascaderSheetPanelProps {
  /** The way up one level, or `null` at the root. */
  readonly back: CascaderSheetBack | null;
  /** The breadcrumb and the tree, one level of it on screen. */
  readonly body: ReactNode;
  /** The words of the Done button, or `null` for a single cascader, which closes on a choice. */
  readonly done: string | null;
  /** The label of the control, as a reader hears it. */
  readonly heading: string;
  readonly headingId: string;
  readonly onDone: (source: MouseEvent) => void;
  readonly panelRef: Ref<HTMLDivElement>;
  /** The search row, or `null` without `search`. */
  readonly search: ReactNode;
}

/**
 * The panel of a cascader's bottom sheet: the grip, a header holding the way
 * back, the label and the search field, then one level of the tree under its
 * breadcrumb, and for a multiple cascader a footer whose Done leaves the sheet
 * with the choices as they were made.
 */
export function CascaderSheetPanel({
  back,
  body,
  done,
  heading,
  headingId,
  onDone,
  panelRef,
  search,
}: CascaderSheetPanelProps) {
  return (
    <div
      aria-labelledby={headingId}
      aria-modal="true"
      data-part="content"
      data-part-content=""
      data-sheet-panel=""
      ref={panelRef}
      role="dialog"
    >
      <span aria-hidden="true" data-part="grip" data-part-grip="" />
      <div data-part="header" data-part-header="">
        <div data-part="bar" data-part-bar="">
          {back !== null && (
            <button
              aria-label={back.label}
              data-part="back"
              data-part-back=""
              onClick={(event) => back.onBack(event.nativeEvent)}
              type="button"
            >
              <Icon directional>
                <Glyph name="chevron-left" />
              </Icon>
            </button>
          )}
          <div data-part="title" data-part-title="" id={headingId}>
            {heading}
          </div>
        </div>
        {search}
      </div>

      {body}

      {done !== null && (
        <footer data-part="footer" data-part-footer="">
          <Button
            fullWidth
            onClick={(event) => onDone(event.nativeEvent)}
            tone="secondary"
            variant="outline"
          >
            {done}
          </Button>
        </footer>
      )}
    </div>
  );
}
