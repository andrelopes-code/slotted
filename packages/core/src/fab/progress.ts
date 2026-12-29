/** How long a button says that its work is done, in milliseconds. */
export const COMPLETE_DURATION = 1800;
/** What is announced on the way: a reader who hears every percent hears nothing else. */
const QUARTER = 25;

export interface FabProgressOptions {
  /** The progress reached its end. */
  onComplete: () => void;
  /** A quarter was passed: 25, 50 or 75. */
  onQuarter: (percent: number) => void;
  /** The button has said it is done, and is the button it was. */
  onSettle: () => void;
}

export interface FabProgressHandle {
  /** Takes the progress as it is now, from 0 to 100, or `null` when there is none. */
  update: (value: number | null) => void;
  destroy: () => void;
}

/** Turns the values of a progress into the three moments a floating button has to tell. */
export function createFabProgress(options: FabProgressOptions): FabProgressHandle {
  let quarter = 0;
  let complete = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  function update(value: number | null) {
    if (value === null || value < 100) {
      /* Work that begins again takes the place of the end that was being told. */
      if (value !== null && timer !== undefined) settle();
      const passed = value === null ? 0 : Math.floor(value / QUARTER);
      if (passed > quarter) options.onQuarter(passed * QUARTER);
      quarter = passed;
      complete = false;

      return;
    }
    if (complete) return;

    complete = true;
    clearTimeout(timer);
    timer = setTimeout(settle, COMPLETE_DURATION);
    options.onComplete();
  }

  function settle() {
    clearTimeout(timer);
    timer = undefined;
    options.onSettle();
  }

  return { update, destroy: () => clearTimeout(timer) };
}
