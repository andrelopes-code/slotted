/**
 * Waits until the animations that run now have ended, by their state. Chromium
 * leaves the `finished` promise of a scroll-driven one pending when its range
 * changes in the frame it ends in, as the dim of a sheet does while the sheet
 * measures its panel: on a loaded machine a test that awaited it never ended.
 * An animation that repeats forever is not waited for.
 */
export async function animationsEnd(): Promise<void> {
  const ending = document
    .getAnimations()
    .filter((animation) => animation.effect?.getTiming().iterations !== Infinity);

  while (ending.some((animation) => animation.playState === 'running')) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
