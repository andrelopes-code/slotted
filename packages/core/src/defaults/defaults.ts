/**
 * The defaults in force under a provider: those of the provider above it, or
 * the family's fallback at the top, with every value the provider states laid
 * over them. A value left `undefined` inherits, so a provider around one
 * section changes only the axes it names.
 */
export function inheritDefaults<T extends object>(
  inherited: T | null,
  fallback: T,
  own: Partial<T>,
): T {
  const merged = { ...(inherited ?? fallback) };

  for (const [key, value] of Object.entries(own)) {
    if (value !== undefined) (merged as Record<string, unknown>)[key] = value;
  }

  return merged;
}
