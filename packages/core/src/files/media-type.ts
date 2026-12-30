/** What a type that names two is read as: no list of types holds it. */
const AMBIGUOUS = 'unknown/unknown';

/**
 * The media type without the parameters it may carry, folded to lower case. A
 * browser reads `application/pdf;,text/html` as its last type, and a page that
 * read the first would run the document: a type with a comma is no type here.
 */
export function mediaType(type: string): string {
  if (type.includes(',')) return AMBIGUOUS;

  return (type.split(';')[0] ?? '').trim().toLowerCase();
}
