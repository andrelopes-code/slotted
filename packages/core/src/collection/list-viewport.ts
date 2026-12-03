/** The rows of a list in sight, in the list's own coordinates. */
export interface ListViewport {
  readonly offset: number;
  readonly size: number;
}

/**
 * The part of `list` in sight. An anchored list scrolls on its own, and its
 * scroll is the answer. A sheet's list scrolls with its layer, `scroller`,
 * under the header that sticks over it and above the footer that sticks
 * under it: what is in sight is the layer's box less those two, measured
 * against the list's own top. The panel's own translation is left out: a sheet
 * read while it rises is answered for where it is going, so its list is not
 * drawn as the one row in sight at the foot of the screen.
 */
export function listViewport(list: HTMLElement, scroller: HTMLElement | null): ListViewport {
  if (scroller === null) return { offset: list.scrollTop, size: list.clientHeight };

  const view = scroller.getBoundingClientRect();
  const panel = list.parentElement;
  const header = panel?.querySelector(":scope > [data-part='header']") ?? null;
  const footer = panel?.querySelector(":scope > [data-part='footer']") ?? null;
  /* Where the panel will stand: a sheet still rising draws its panel lower than its scroll put it. */
  const lift = panel === null ? 0 : travelOf(panel);
  const top = list.getBoundingClientRect().top - lift;
  const headerBottom = header === null ? view.top : header.getBoundingClientRect().bottom - lift;
  const footerTop = footer === null ? view.bottom : footer.getBoundingClientRect().top - lift;
  const from = Math.max(view.top, headerBottom);
  const to = Math.min(view.bottom, footerTop);
  const offset = Math.max(0, from - top);

  return { offset, size: Math.max(0, to - top - offset) };
}

/** The vertical translation a panel is drawn at, from its computed `matrix` or `matrix3d`. */
function travelOf(panel: Element): number {
  const view = panel.ownerDocument.defaultView;
  const transform = view === null ? 'none' : view.getComputedStyle(panel).transform;
  const matrix = /^matrix(3d)?\((.*)\)$/.exec(transform);
  if (matrix === null) return 0;

  const values = matrix[2]!.split(',').map(Number);
  const translation = matrix[1] === undefined ? values[5] : values[13];

  return Number.isFinite(translation) ? translation! : 0;
}
