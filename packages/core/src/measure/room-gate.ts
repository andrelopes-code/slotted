/**
 * A region standing beside the content, and the question whether the content
 * keeps the width it needs beside it.
 *
 * A shell answered the question for its secondary pane with one width for the
 * whole frame: above 600 pixels the pane stood beside the content whatever
 * that left, and a 670-pixel shell with a 240-pixel navigation and a
 * 280-pixel pane left the content 130. The question is the content's room,
 * not the frame's width: the pane stands beside the content while the room the
 * two share holds the pane and the content's minimum.
 *
 * The room is measured, so every margin, gutter and mode of the frame around
 * the two counts as it is drawn: the content's width now, plus the pane's when
 * it stands beside it. With the pane over the content instead, the content
 * holds the room the pane took, so the answer does not swing back and forth.
 */

export interface RoomGateOptions {
  /** The region whose room is asked about. */
  content: () => Element | null;
  /** The region beside it, when it stands beside it and is shown; otherwise none. */
  beside: () => Element | null;
  /** The width, in CSS pixels, the two need together: the region's and the content's minimum. */
  need: () => number;
  /** The elements whose size changes the answer. */
  watch: readonly Element[];
  /** Called with the new answer, and only when the answer changes. */
  onChange: (cramped: boolean) => void;
}

export interface RoomGateHandle {
  /** Releases the observer. The last answer stands. */
  destroy: () => void;
  /** Measures again, after a change no size reports: the region opened or closed. */
  refresh: () => void;
  /** Whether the content is currently short of room. */
  cramped: () => boolean;
}

/**
 * Watches the elements and reports whether the content and the region beside
 * it, together, are narrower than `need`. The first answer is reported
 * synchronously. A content that measures nought has not been laid out, and is
 * not short of room.
 */
export function createRoomGate(options: RoomGateOptions): RoomGateHandle {
  let cramped = false;

  function measure() {
    const content = options.content()?.getBoundingClientRect?.().width ?? 0;
    if (content <= 0) return false;
    const beside = options.beside()?.getBoundingClientRect?.().width ?? 0;

    return content + beside < options.need();
  }

  function refresh() {
    const next = measure();
    if (next === cramped) return;
    cramped = next;
    options.onChange(cramped);
  }

  const sizes = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(refresh);
  for (const element of options.watch) sizes?.observe(element);
  refresh();

  return {
    destroy: () => sizes?.disconnect(),
    refresh,
    cramped: () => cramped,
  };
}
