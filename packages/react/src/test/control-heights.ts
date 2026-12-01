const STEPS = { sm: '30px', md: '34px', lg: '38px' } as const;

/**
 * The control heights of `@slotted/themes/default.css` at its comfortable
 * density, in the shape the theme renders them: each fine height beside its
 * height, and the heights raised to the comfortable target under a coarse
 * pointer. This package does not load the themes. Returns the removal.
 */
export function installControlHeights(): () => void {
  const sizes = Object.entries(STEPS);
  const style = document.createElement('style');
  style.textContent = [
    ':root {',
    '  --slotted-target-comfortable: 44px;',
    ...sizes.map(([size, step]) => `  --slotted-control-height-${size}: ${step};`),
    ...sizes.map(([size, step]) => `  --slotted-control-fine-height-${size}: ${step};`),
    '}',
    '@media (pointer: coarse) {',
    '  :root {',
    ...sizes.map(
      ([size, step]) =>
        `    --slotted-control-height-${size}: max(${step}, var(--slotted-target-comfortable));`,
    ),
    '  }',
    '}',
  ].join('\n');
  document.head.append(style);

  return () => style.remove();
}
