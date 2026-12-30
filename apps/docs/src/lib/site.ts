/** The product name is provisional (PRODUCT.md): it is written here and nowhere else. */
export const SITE_NAME = 'Slotted';

/** The address of a site path: Astro prefixes its assets with `base`, and no written link. */
export const sitePath = (path: string): string =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export const GITHUB_URL = 'https://github.com/andrelopes-code/slotted';

export const NPM_URL = 'https://www.npmjs.com/package/@slotted/react';

/** A public application built with `@slotted/react`, deployed apart from the site. */
export const DEMO_URL = 'https://equori.andrelops.com.br/';
