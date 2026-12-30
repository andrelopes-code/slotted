import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

import { foundationMarkdown } from '../../lib/foundation-markdown';

/** Each foundation page as Markdown, beside its HTML page. */
export const getStaticPaths = (async () => {
  const entries = await getCollection('foundations');

  return entries.map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ entry: CollectionEntry<'foundations'> }> = ({ props }) =>
  new Response(foundationMarkdown(props.entry), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
