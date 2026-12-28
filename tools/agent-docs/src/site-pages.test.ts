import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { loadSitePage, parseSitePage } from './site-pages.ts';

const root = resolve(import.meta.dirname, '../../..');

const PAGE = `---
title: List Item
description: One row of a list.
---

<Example name="basic" />

<Installation />

## Parts of a row

A row is an \`li\` that holds a box.

Every part is optional.

## Tones

\`tone\` sets the ink
of the row.

<Example name="tone" wide />

## Icons

An icon stands before the label.

<Example name="icons" />

Alone, it needs a name.

<Example name="icon-only" />

The name is read aloud.
`;

describe('parseSitePage', () => {
  it('reads the description of the page', () => {
    expect(parseSitePage(PAGE).description).toBe('One row of a list.');
  });

  it('reads a quoted description without its quotes', () => {
    const quoted = PAGE.replace('One row of a list.', "'One row: a list.'");

    expect(parseSitePage(quoted).description).toBe('One row: a list.');
  });

  it('gives an example under a subheading the subheading', () => {
    const nested = `${PAGE}\n### A save that fails\n\nThe row stays.\n\n<Example name="fails" />\n`;

    expect(parseSitePage(nested).examples.get('fails')).toEqual({
      title: 'A save that fails',
      note: 'The row stays.',
    });
  });

  it('gives an example the heading and the text of the section that shows it', () => {
    expect(parseSitePage(PAGE).examples.get('tone')).toEqual({
      title: 'Tones',
      note: '`tone` sets the ink of the row.',
    });
  });

  it('gives the example above every section the description of the page', () => {
    expect(parseSitePage(PAGE).examples.get('basic')).toEqual({
      title: 'Basic',
      note: 'One row of a list.',
    });
  });

  it('tells two examples of one section apart, each with the text beside it', () => {
    const { examples } = parseSitePage(PAGE);

    expect(examples.get('icons')).toEqual({
      title: 'Icons',
      note: 'An icon stands before the label.',
    });
    expect(examples.get('icon-only')).toEqual({
      title: 'Icons: icon only',
      note: 'Alone, it needs a name. The name is read aloud.',
    });
  });

  it('keeps a section with no example as text', () => {
    expect(parseSitePage(PAGE).sections).toEqual([
      {
        title: 'Parts of a row',
        text: 'A row is an `li` that holds a box. Every part is optional.',
      },
    ]);
  });
});

/** An example outside the page reaches an agent as a file name: nothing says what it shows. */
describe.each(['react', 'angular'])('every %s example of the site', (binding) => {
  const families = readdirSync(join(root, 'apps/docs/examples', binding));

  it.each(families)('%s is shown in a section of its page', (family) => {
    const page = loadSitePage(root, family);
    const ids = readdirSync(join(root, 'apps/docs/examples', binding, family))
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => file.replace(/\.tsx?$/, ''));

    expect(ids.filter((id) => !page?.examples.has(id))).toEqual([]);
  });
});
