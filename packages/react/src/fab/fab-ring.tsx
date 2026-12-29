export interface FabRingProps {
  /** Whether somebody waits for what it draws: the line then goes around as it grows. */
  readonly live?: boolean;
}

/** The outline of a button, drawn as far as the work or the reading goes. */
export function FabRing({ live = false }: FabRingProps) {
  return (
    <svg aria-hidden="true" data-part="ring" data-part-ring="" focusable="false">
      <rect />
      <rect data-line={live ? 'live' : ''} pathLength={100} />
    </svg>
  );
}
